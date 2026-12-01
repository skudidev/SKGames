"""Safe atomic filesystem storage service with path traversal protection."""

from __future__ import annotations

import json
import os
import re
import shutil
import tempfile
from pathlib import Path
from typing import Any

from backend.models.world import MAX_CHUNK_COORD

_WORLD_ID_RE = re.compile(r"^[a-zA-Z0-9_-]{4,64}$")


class StorageError(Exception):
    """Base error for filesystem storage failures."""


class InvalidIdentifierError(StorageError):
    """Raised when a world ID or chunk coordinate fails validation."""


class WorldNotFoundError(StorageError):
    """Raised when a requested world does not exist."""


class CorruptedDataError(StorageError):
    """Raised when a save file is corrupted beyond automatic backup recovery."""


class StorageService:
    """Manages directories and atomic JSON file operations inside data/worlds."""

    def __init__(self, worlds_dir: Path) -> None:
        self.worlds_dir = worlds_dir.resolve()
        self.worlds_dir.mkdir(parents=True, exist_ok=True)

    def validate_world_id(self, world_id: str) -> str:
        if not isinstance(world_id, str) or not _WORLD_ID_RE.match(world_id):
            raise InvalidIdentifierError("Invalid world ID format")
        return world_id

    def validate_chunk_coords(self, chunk_x: int, chunk_z: int) -> tuple[int, int]:
        if not (-MAX_CHUNK_COORD <= chunk_x <= MAX_CHUNK_COORD and -MAX_CHUNK_COORD <= chunk_z <= MAX_CHUNK_COORD):
            raise InvalidIdentifierError("Chunk coordinates out of supported range")
        return chunk_x, chunk_z

    def get_world_dir(self, world_id: str) -> Path:
        safe_id = self.validate_world_id(world_id)
        candidate = (self.worlds_dir / safe_id).resolve()
        if not candidate.is_relative_to(self.worlds_dir) or candidate == self.worlds_dir:
            raise InvalidIdentifierError("Invalid world path")
        return candidate

    def get_world_file(self, world_id: str) -> Path:
        return self.get_world_dir(world_id) / "world.json"

    def get_world_backup_file(self, world_id: str) -> Path:
        return self.get_world_dir(world_id) / "backups" / "world.json.bak"

    def get_chunks_dir(self, world_id: str) -> Path:
        return self.get_world_dir(world_id) / "chunks"

    def get_chunk_file(self, world_id: str, chunk_x: int, chunk_z: int) -> Path:
        cx, cz = self.validate_chunk_coords(chunk_x, chunk_z)
        chunks_dir = self.get_chunks_dir(world_id)
        candidate = (chunks_dir / f"{cx}_{cz}.json").resolve()
        if not candidate.is_relative_to(chunks_dir):
            raise InvalidIdentifierError("Invalid chunk path")
        return candidate

    def ensure_world_dirs(self, world_id: str) -> Path:
        world_dir = self.get_world_dir(world_id)
        (world_dir / "chunks").mkdir(parents=True, exist_ok=True)
        (world_dir / "backups").mkdir(parents=True, exist_ok=True)
        return world_dir

    def atomic_write_json(self, target_path: Path, payload: dict[str, Any]) -> None:
        target_path.parent.mkdir(parents=True, exist_ok=True)
        serialized = json.dumps(payload, indent=2, ensure_ascii=False)
        fd, tmp_name = tempfile.mkstemp(
            prefix=".tmp_",
            suffix=".json",
            dir=str(target_path.parent),
        )
        tmp_path = Path(tmp_name)
        try:
            with os.fdopen(fd, "w", encoding="utf-8") as fh:
                fh.write(serialized)
                fh.flush()
                os.fsync(fh.fileno())
            os.replace(tmp_path, target_path)
        except Exception:
            if tmp_path.exists():
                try:
                    tmp_path.unlink()
                except OSError:
                    pass
            raise

    def backup_world_metadata(self, world_id: str) -> None:
        world_file = self.get_world_file(world_id)
        if world_file.exists():
            backup_file = self.get_world_backup_file(world_id)
            backup_file.parent.mkdir(parents=True, exist_ok=True)
            fd, tmp_name = tempfile.mkstemp(
                prefix=".tmp_bak_",
                suffix=".json",
                dir=str(backup_file.parent),
            )
            tmp_path = Path(tmp_name)
            try:
                content = world_file.read_bytes()
                with os.fdopen(fd, "wb") as fh:
                    fh.write(content)
                    fh.flush()
                    os.fsync(fh.fileno())
                os.replace(tmp_path, backup_file)
            except Exception:
                if tmp_path.exists():
                    try:
                        tmp_path.unlink()
                    except OSError:
                        pass
                raise

    def read_json_with_backup(self, primary: Path, backup: Path | None = None) -> dict[str, Any]:
        if not primary.exists():
            if backup is not None and backup.exists():
                return self._parse_json_file(backup)
            raise WorldNotFoundError("Requested file does not exist")

        try:
            return self._parse_json_file(primary)
        except CorruptedDataError:
            if backup is not None and backup.exists():
                return self._parse_json_file(backup)
            raise

    def _parse_json_file(self, path: Path) -> dict[str, Any]:
        try:
            raw = path.read_text(encoding="utf-8")
            parsed = json.loads(raw)
        except (OSError, UnicodeDecodeError, json.JSONDecodeError) as exc:
            raise CorruptedDataError("Save file is corrupted") from exc
        if not isinstance(parsed, dict):
            raise CorruptedDataError("Save file root must be a JSON object")
        return parsed

    def list_world_ids(self) -> list[str]:
        if not self.worlds_dir.exists():
            return []
        ids: list[str] = []
        for entry in self.worlds_dir.iterdir():
            if entry.is_dir() and _WORLD_ID_RE.match(entry.name):
                if (entry / "world.json").exists() or (entry / "backups" / "world.json.bak").exists():
                    ids.append(entry.name)
        return ids

    def delete_world_dir(self, world_id: str) -> None:
        world_dir = self.get_world_dir(world_id)
        if not world_dir.exists():
            raise WorldNotFoundError("World not found")
        shutil.rmtree(world_dir)
