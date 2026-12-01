"""World save, optimistic concurrency conflict checking, export, and import."""

from __future__ import annotations

import uuid
from pydantic import ValidationError

from backend.models.save import (
    CHUNK_SCHEMA_VERSION,
    ChunkData,
    WorldExportBundle,
    WorldImportRequest,
    WorldSaveRequest,
    WorldSaveResponse,
)
from backend.models.world import WORLD_SCHEMA_VERSION, WorldData
from backend.services.migration_service import migrate_chunk_dict
from backend.services.storage_service import CorruptedDataError, StorageService
from backend.services.world_service import WorldService, utc_now_iso


class RevisionConflictError(Exception):
    """Raised when incoming save revision does not match stored revision."""

    def __init__(self, expected_revision: int, current_revision: int) -> None:
        super().__init__("World has been modified elsewhere")
        self.expected_revision = expected_revision
        self.current_revision = current_revision


class SaveService:
    """Handles atomic world + chunk persistence, export, and import."""

    def __init__(self, storage: StorageService, world_service: WorldService) -> None:
        self.storage = storage
        self.world_service = world_service

    def save_world(self, world_id: str, payload: WorldSaveRequest) -> WorldSaveResponse:
        current = self.world_service.load_world(world_id)

        if payload.expected_revision != current.revision:
            raise RevisionConflictError(
                expected_revision=payload.expected_revision,
                current_revision=current.revision,
            )

        # Persist chunk deltas first (merged with existing chunk delta files)
        saved_chunks = 0
        for chunk_delta in payload.chunks:
            chunk_file = self.storage.get_chunk_file(
                world_id, chunk_delta.chunk_x, chunk_delta.chunk_z
            )
            existing_changes: dict[str, int] = {}
            existing_depth: dict[str, dict[str, int]] = {}
            if chunk_file.exists():
                raw = self.storage.read_json_with_backup(chunk_file)
                migrated = migrate_chunk_dict(raw)
                try:
                    existing_chunk = ChunkData.model_validate(migrated)
                    existing_changes = dict(existing_chunk.changes)
                    existing_depth = {key: dict(layer) for key, layer in existing_chunk.depth_edits.items()}
                except ValidationError as exc:
                    raise CorruptedDataError("Existing chunk file is corrupted") from exc

            existing_changes.update(chunk_delta.changes)
            for section_key, edits in chunk_delta.depth_edits.items():
                layer = dict(existing_depth.get(section_key, {}))
                layer.update(edits)
                existing_depth[section_key] = layer
            merged_chunk = ChunkData(
                chunk_x=chunk_delta.chunk_x,
                chunk_z=chunk_delta.chunk_z,
                schema_version=CHUNK_SCHEMA_VERSION,
                changes=existing_changes,
                depth_edits=existing_depth,
            )
            self.storage.atomic_write_json(chunk_file, merged_chunk.model_dump())
            saved_chunks += 1

        # Backup and write world metadata with incremented revision
        self.storage.backup_world_metadata(world_id)
        now = utc_now_iso()
        new_revision = current.revision + 1

        updates: dict[str, object] = {
            "updated_at": now,
            "revision": new_revision,
            "schema_version": WORLD_SCHEMA_VERSION,
        }
        if payload.player is not None:
            updates["player"] = payload.player
        if payload.inventory is not None:
            updates["inventory"] = payload.inventory
        if payload.settings is not None:
            updates["settings"] = payload.settings
        if payload.day_night is not None:
            updates["day_night"] = payload.day_night
        if payload.achievements is not None:
            updates["achievements"] = payload.achievements
        if payload.missions is not None:
            updates["missions"] = payload.missions
        if payload.tutorial_completed is not None:
            updates["tutorial_completed"] = payload.tutorial_completed
        if payload.lives is not None:
            updates["lives"] = payload.lives

        updated_world = current.model_copy(update=updates)
        self.storage.atomic_write_json(
            self.storage.get_world_file(world_id),
            updated_world.model_dump(),
        )

        return WorldSaveResponse(
            world_id=world_id,
            revision=new_revision,
            updated_at=now,
            saved_chunks=saved_chunks,
        )

    def export_world(self, world_id: str) -> WorldExportBundle:
        world = self.world_service.load_world(world_id)
        chunks_dir = self.storage.get_chunks_dir(world_id)
        chunks: list[ChunkData] = []
        if chunks_dir.exists():
            for file_path in sorted(chunks_dir.glob("*.json")):
                raw = self.storage.read_json_with_backup(file_path)
                migrated = migrate_chunk_dict(raw)
                chunk = ChunkData.model_validate(migrated)
                if chunk.changes or chunk.depth_edits:
                    chunks.append(chunk)
        return WorldExportBundle(
            exported_at=utc_now_iso(),
            world=world,
            chunks=chunks,
        )

    def import_world(self, bundle: WorldImportRequest) -> WorldData:
        new_world_id = f"bw_{uuid.uuid4().hex[:12]}"
        now = utc_now_iso()
        imported_name = bundle.new_name or f"{bundle.world.name} (Imported)"
        imported_name = " ".join(imported_name.strip().split())[:60] or "Imported World"

        new_world = bundle.world.model_copy(
            update={
                "world_id": new_world_id,
                "name": imported_name,
                "created_at": now,
                "updated_at": now,
                "revision": 1,
                "schema_version": WORLD_SCHEMA_VERSION,
            }
        )

        self.storage.ensure_world_dirs(new_world_id)
        for chunk in bundle.chunks:
            if chunk.changes or chunk.depth_edits:
                chunk_file = self.storage.get_chunk_file(
                    new_world_id, chunk.chunk_x, chunk.chunk_z
                )
                self.storage.atomic_write_json(chunk_file, chunk.model_dump())

        self.storage.atomic_write_json(
            self.storage.get_world_file(new_world_id),
            new_world.model_dump(),
        )
        return new_world
