"""Pydantic models for chunk persistence, saves, export, and import."""

from __future__ import annotations

import re
from pydantic import BaseModel, Field, field_validator

from backend.models.world import (
    CHUNK_DEPTH,
    CHUNK_HEIGHT,
    CHUNK_WIDTH,
    MAX_CHUNK_COORD,
    VALID_BLOCK_IDS,
    AchievementProgress,
    DayNightState,
    InventoryState,
    MissionState,
    PlayerState,
    WorldData,
    WorldSettings,
)

CHUNK_SCHEMA_VERSION = 1
DEEP_SECTION_HEIGHT = 32
_COORD_KEY_RE = re.compile(r"^(\d{1,2}),(\d{1,3}),(\d{1,2})$")
_SECTION_KEY_RE = re.compile(r"^-\d{1,7}$")


def validate_changes_dict(changes: dict[str, int]) -> dict[str, int]:
    if len(changes) > CHUNK_WIDTH * CHUNK_HEIGHT * CHUNK_DEPTH:
        raise ValueError("Too many block modifications in a single chunk")
    for key, block_id in changes.items():
        match = _COORD_KEY_RE.match(key)
        if not match:
            raise ValueError(f"Invalid local coordinate key: {key}")
        lx, ly, lz = int(match.group(1)), int(match.group(2)), int(match.group(3))
        if not (0 <= lx < CHUNK_WIDTH and 0 <= ly < CHUNK_HEIGHT and 0 <= lz < CHUNK_DEPTH):
            raise ValueError(f"Local block coordinate out of bounds: {key}")
        if block_id not in VALID_BLOCK_IDS:
            raise ValueError(f"Invalid block_id {block_id} at {key}")
    return changes


def validate_depth_edits(layers: dict[str, dict[str, int]]) -> dict[str, dict[str, int]]:
    if len(layers) > 64:
        raise ValueError("Too many deep sections in one chunk")
    for section_key, changes in layers.items():
        if not _SECTION_KEY_RE.match(str(section_key)):
            raise ValueError(f"Invalid deep section: {section_key}")
        if len(changes) > CHUNK_WIDTH * DEEP_SECTION_HEIGHT * CHUNK_DEPTH:
            raise ValueError("Too many deep block modifications in a single section")
        for key, block_id in changes.items():
            match = _COORD_KEY_RE.match(key)
            if not match:
                raise ValueError(f"Invalid deep coordinate key: {key}")
            lx, ly, lz = int(match.group(1)), int(match.group(2)), int(match.group(3))
            if not (0 <= lx < CHUNK_WIDTH and 0 <= ly < DEEP_SECTION_HEIGHT and 0 <= lz < CHUNK_DEPTH):
                raise ValueError(f"Deep block coordinate out of bounds: {key}")
            if block_id not in VALID_BLOCK_IDS:
                raise ValueError(f"Invalid block_id {block_id} at {key}")
    return layers


class ChunkData(BaseModel):
    chunk_x: int = Field(..., ge=-MAX_CHUNK_COORD, le=MAX_CHUNK_COORD)
    chunk_z: int = Field(..., ge=-MAX_CHUNK_COORD, le=MAX_CHUNK_COORD)
    schema_version: int = CHUNK_SCHEMA_VERSION
    changes: dict[str, int] = Field(default_factory=dict)
    depth_edits: dict[str, dict[str, int]] = Field(default_factory=dict)

    @field_validator("changes")
    @classmethod
    def check_changes(cls, v: dict[str, int]) -> dict[str, int]:
        return validate_changes_dict(v)

    @field_validator("depth_edits")
    @classmethod
    def check_depth(cls, v: dict[str, dict[str, int]]) -> dict[str, dict[str, int]]:
        return validate_depth_edits(v)


class ChunkDeltaPayload(BaseModel):
    chunk_x: int = Field(..., ge=-MAX_CHUNK_COORD, le=MAX_CHUNK_COORD)
    chunk_z: int = Field(..., ge=-MAX_CHUNK_COORD, le=MAX_CHUNK_COORD)
    changes: dict[str, int] = Field(default_factory=dict)
    depth_edits: dict[str, dict[str, int]] = Field(default_factory=dict)

    @field_validator("changes")
    @classmethod
    def check_changes(cls, v: dict[str, int]) -> dict[str, int]:
        return validate_changes_dict(v)

    @field_validator("depth_edits")
    @classmethod
    def check_depth(cls, v: dict[str, dict[str, int]]) -> dict[str, dict[str, int]]:
        return validate_depth_edits(v)


class WorldSaveRequest(BaseModel):
    expected_revision: int = Field(..., ge=1)
    player: PlayerState | None = None
    inventory: InventoryState | None = None
    settings: WorldSettings | None = None
    day_night: DayNightState | None = None
    achievements: AchievementProgress | None = None
    missions: MissionState | None = None
    tutorial_completed: bool | None = None
    lives: int | None = Field(default=None, ge=0, le=20)
    chunks: list[ChunkDeltaPayload] = Field(default_factory=list, max_length=256)


class WorldSaveResponse(BaseModel):
    world_id: str
    revision: int
    updated_at: str
    saved_chunks: int


class WorldExportBundle(BaseModel):
    export_format: str = "blockwood-world-v1"
    exported_at: str
    world: WorldData
    chunks: list[ChunkData] = Field(default_factory=list, max_length=4096)


class WorldImportRequest(BaseModel):
    export_format: str = Field(..., pattern=r"^blockwood-world-v1$")
    world: WorldData
    chunks: list[ChunkData] = Field(default_factory=list, max_length=4096)
    new_name: str | None = Field(default=None, min_length=1, max_length=60)
