"""World lifecycle service: create, list, load, rename, delete, chunk reads."""

from __future__ import annotations

import secrets
import uuid
from datetime import datetime, timezone
from typing import Any

from pydantic import ValidationError

from backend.models.save import CHUNK_SCHEMA_VERSION, ChunkData
from backend.models.world import (
    WORLD_SCHEMA_VERSION,
    InventorySlot,
    InventoryState,
    PlayerRotation,
    PlayerState,
    Vector3,
    WorldCreateRequest,
    WorldData,
    WorldGenConfig,
    WorldSettings,
    WorldSummary,
    WorldUpdateRequest,
)
from backend.services.migration_service import migrate_chunk_dict, migrate_world_dict
from backend.services.storage_service import (
    CorruptedDataError,
    StorageService,
    WorldNotFoundError,
)


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def default_inventory(game_mode: str) -> InventoryState:
    if game_mode == "creative":
        # Pre-populate hotbar with fun building blocks for immediate play
        starter_ids = [1, 2, 3, 11, 13, 12, 7, 8, 19]
        hotbar = [InventorySlot(block_id=bid, count=99) for bid in starter_ids]
    else:
        # Adventure starts with a couple starter torches/planks/flowers and empty slots to gather
        hotbar = [
            InventorySlot(block_id=11, count=12),
            InventorySlot(block_id=19, count=4),
            InventorySlot(block_id=16, count=4),
        ] + [InventorySlot() for _ in range(6)]
    return InventoryState(
        selected_slot=0,
        hotbar=hotbar,
        backpack=[InventorySlot() for _ in range(27)],
    )


class WorldService:
    """High-level operations for managing Blockwood worlds."""

    def __init__(self, storage: StorageService) -> None:
        self.storage = storage

    def _generate_world_id(self) -> str:
        # Server-generated safe ID
        return f"bw_{uuid.uuid4().hex[:12]}"

    def create_world(self, req: WorldCreateRequest) -> WorldData:
        world_id = self._generate_world_id()
        seed = req.seed if req.seed is not None else secrets.randbelow(2_147_483_646) + 1
        now = utc_now_iso()

        world = WorldData(
            world_id=world_id,
            name=req.name,
            seed=seed,
            game_mode=req.game_mode,
            created_at=now,
            updated_at=now,
            schema_version=WORLD_SCHEMA_VERSION,
            revision=1,
            player=PlayerState(
                position=Vector3(x=8.5, y=42.0, z=8.5),
                rotation=PlayerRotation(yaw=0.0, pitch=-0.15),
            ),
            inventory=default_inventory(req.game_mode),
            settings=WorldSettings(render_distance=req.render_distance),
            world_gen=WorldGenConfig(
                biome_preference=req.biome_preference,
                world_size=req.world_size,
                chunk_size=16,
            ),
        )

        self.storage.ensure_world_dirs(world_id)
        self.storage.atomic_write_json(
            self.storage.get_world_file(world_id),
            world.model_dump(),
        )
        return world

    def load_world(self, world_id: str) -> WorldData:
        world_file = self.storage.get_world_file(world_id)
        backup_file = self.storage.get_world_backup_file(world_id)
        if not world_file.exists() and not backup_file.exists():
            raise WorldNotFoundError("World not found")

        raw_dict = self.storage.read_json_with_backup(world_file, backup_file)
        migrated = migrate_world_dict(raw_dict)
        try:
            return WorldData.model_validate(migrated)
        except ValidationError as exc:
            raise CorruptedDataError("World metadata failed schema validation") from exc

    def list_worlds(self) -> list[WorldSummary]:
        summaries: list[WorldSummary] = []
        for world_id in self.storage.list_world_ids():
            try:
                world = self.load_world(world_id)
                summaries.append(
                    WorldSummary(
                        world_id=world.world_id,
                        name=world.name,
                        seed=world.seed,
                        game_mode=world.game_mode,
                        biome_preference=world.world_gen.biome_preference,
                        world_size=world.world_gen.world_size,
                        created_at=world.created_at,
                        updated_at=world.updated_at,
                        revision=world.revision,
                        schema_version=world.schema_version,
                    )
                )
            except CorruptedDataError:
                # Skip corrupted world directories from listing rather than crashing homepage
                continue
        summaries.sort(key=lambda w: w.updated_at, reverse=True)
        return summaries

    def rename_world(self, world_id: str, req: WorldUpdateRequest) -> WorldData:
        world = self.load_world(world_id)
        self.storage.backup_world_metadata(world_id)
        updated = world.model_copy(
            update={
                "name": req.name,
                "updated_at": utc_now_iso(),
                "revision": world.revision + 1,
            }
        )
        self.storage.atomic_write_json(
            self.storage.get_world_file(world_id),
            updated.model_dump(),
        )
        return updated

    def delete_world(self, world_id: str) -> None:
        self.storage.delete_world_dir(world_id)

    def get_chunk(self, world_id: str, chunk_x: int, chunk_z: int) -> ChunkData:
        # Ensure world exists first
        self.load_world(world_id)
        chunk_file = self.storage.get_chunk_file(world_id, chunk_x, chunk_z)
        if not chunk_file.exists():
            return ChunkData(
                chunk_x=chunk_x,
                chunk_z=chunk_z,
                schema_version=CHUNK_SCHEMA_VERSION,
                changes={},
            )
        raw_dict: dict[str, Any] = self.storage.read_json_with_backup(chunk_file)
        migrated = migrate_chunk_dict(raw_dict)
        try:
            return ChunkData.model_validate(migrated)
        except ValidationError as exc:
            raise CorruptedDataError("Chunk file failed schema validation") from exc
