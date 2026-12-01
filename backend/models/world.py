"""Pydantic models for Blockwood world metadata and requests."""

from __future__ import annotations

from typing import Literal
from pydantic import BaseModel, Field, field_validator


WORLD_SCHEMA_VERSION = 1
CHUNK_WIDTH = 16
CHUNK_HEIGHT = 80
CHUNK_DEPTH = 16
# Far past any play session. Terrain keeps generating; these only guard save files.
MAX_CHUNK_COORD = 1_000_000
MAX_WORLD_COORD = 16_000_000.0

# Valid block IDs matching frontend/src/games/blockwood/blocks/blockRegistry.js
VALID_BLOCK_IDS: set[int] = set(range(0, 26))

GameMode = Literal["creative", "survival"]
BiomePreference = Literal["balanced", "meadow", "forest", "desert", "snowy", "islands"]
WorldSizePreset = Literal["cozy", "standard", "vast"]
GraphicsQuality = Literal["low", "medium", "high"]


def coerce_game_mode(value: str) -> str:
    if value == "adventure":
        return "survival"
    return value


class Vector3(BaseModel):
    x: float = Field(default=8.0, ge=-MAX_WORLD_COORD, le=MAX_WORLD_COORD)
    y: float = Field(default=38.0, ge=-MAX_WORLD_COORD, le=800.0)
    z: float = Field(default=8.0, ge=-MAX_WORLD_COORD, le=MAX_WORLD_COORD)


class PlayerRotation(BaseModel):
    yaw: float = Field(default=0.0, ge=-1000.0, le=1000.0)
    pitch: float = Field(default=-0.1, ge=-1.6, le=1.6)


class PlayerState(BaseModel):
    position: Vector3 = Field(default_factory=Vector3)
    rotation: PlayerRotation = Field(default_factory=PlayerRotation)


class InventorySlot(BaseModel):
    block_id: int = Field(default=0, ge=0, le=255)
    count: int = Field(default=0, ge=0, le=999)

    @field_validator("block_id")
    @classmethod
    def check_valid_block(cls, v: int) -> int:
        if v not in VALID_BLOCK_IDS:
            raise ValueError(f"Invalid block_id: {v}")
        return v


class InventoryState(BaseModel):
    selected_slot: int = Field(default=0, ge=0, le=8)
    hotbar: list[InventorySlot] = Field(default_factory=lambda: [InventorySlot() for _ in range(9)])
    backpack: list[InventorySlot] = Field(default_factory=lambda: [InventorySlot() for _ in range(27)])

    @field_validator("hotbar")
    @classmethod
    def check_hotbar_len(cls, v: list[InventorySlot]) -> list[InventorySlot]:
        if len(v) != 9:
            raise ValueError("Hotbar must contain exactly 9 slots")
        return v

    @field_validator("backpack")
    @classmethod
    def check_backpack_len(cls, v: list[InventorySlot]) -> list[InventorySlot]:
        if len(v) != 27:
            raise ValueError("Backpack must contain exactly 27 slots")
        return v


class WorldSettings(BaseModel):
    graphics_quality: GraphicsQuality = "medium"
    render_distance: int = Field(default=4, ge=2, le=8)
    mouse_sensitivity: float = Field(default=1.0, ge=0.2, le=3.0)
    sound_volume: float = Field(default=0.7, ge=0.0, le=1.0)
    ambient_sound: bool = True
    day_night_enabled: bool = True


class WorldGenConfig(BaseModel):
    biome_preference: BiomePreference = "balanced"
    world_size: WorldSizePreset = "standard"
    chunk_size: int = Field(default=16, ge=16, le=16)


class DayNightState(BaseModel):
    time_of_day: float = Field(default=0.28, ge=0.0, le=1.0)
    cycle_enabled: bool = True


class AchievementProgress(BaseModel):
    unlocked: list[str] = Field(default_factory=list, max_length=100)
    stats: dict[str, int] = Field(default_factory=dict)


class MissionState(BaseModel):
    completed: list[str] = Field(default_factory=list, max_length=100)
    progress: dict[str, int] = Field(default_factory=dict)


class WorldData(BaseModel):
    world_id: str = Field(..., min_length=4, max_length=64, pattern=r"^[a-zA-Z0-9_-]+$")
    name: str = Field(..., min_length=1, max_length=60)
    seed: int = Field(..., ge=1, le=2147483647)
    game_mode: GameMode = "creative"
    created_at: str
    updated_at: str
    schema_version: int = WORLD_SCHEMA_VERSION
    revision: int = Field(default=1, ge=1)
    player: PlayerState = Field(default_factory=PlayerState)
    inventory: InventoryState = Field(default_factory=InventoryState)
    settings: WorldSettings = Field(default_factory=WorldSettings)
    world_gen: WorldGenConfig = Field(default_factory=WorldGenConfig)
    day_night: DayNightState = Field(default_factory=DayNightState)
    achievements: AchievementProgress = Field(default_factory=AchievementProgress)
    missions: MissionState = Field(default_factory=MissionState)
    tutorial_completed: bool = False
    lives: int = Field(default=5, ge=0, le=20)

    @field_validator("game_mode", mode="before")
    @classmethod
    def normalize_mode(cls, value: str) -> str:
        return coerce_game_mode(value)


class WorldSummary(BaseModel):
    world_id: str
    name: str
    seed: int
    game_mode: GameMode
    biome_preference: BiomePreference
    world_size: WorldSizePreset
    created_at: str
    updated_at: str
    revision: int
    schema_version: int


class WorldCreateRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=60)
    seed: int | None = Field(default=None, ge=1, le=2147483647)
    game_mode: GameMode = "creative"
    biome_preference: BiomePreference = "balanced"
    world_size: WorldSizePreset = "standard"
    render_distance: int = Field(default=4, ge=2, le=8)

    @field_validator("game_mode", mode="before")
    @classmethod
    def normalize_mode(cls, value: str) -> str:
        return coerce_game_mode(value)

    @field_validator("name")
    @classmethod
    def sanitize_name(cls, v: str) -> str:
        cleaned = " ".join(v.strip().split())
        if not cleaned:
            raise ValueError("World name cannot be empty")
        return cleaned


class WorldUpdateRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=60)

    @field_validator("name")
    @classmethod
    def sanitize_name(cls, v: str) -> str:
        cleaned = " ".join(v.strip().split())
        if not cleaned:
            raise ValueError("World name cannot be empty")
        return cleaned
