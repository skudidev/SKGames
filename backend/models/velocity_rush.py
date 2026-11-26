"""Pydantic models and strict validation constants for Velocity Rush 3D."""

from __future__ import annotations

import re
from typing import Literal
from pydantic import BaseModel, Field, field_validator

VELOCITY_RUSH_SCHEMA_VERSION = 1

VALID_CAR_IDS: tuple[str, ...] = (
    "falcon-gt",
    "thunder-x",
    "velocity-r",
    "aero-sprint",
    "phantom-v12",
    "storm-racer",
    "lightning-zx",
    "eclipse-gt",
    "mountain-beast",
    "desert-runner",
    "electro-pulse",
    "neon-bolt",
)

VALID_TRACK_IDS: tuple[str, ...] = (
    "neon-city",
    "alpine-mountain",
    "crystal-lake",
    "golden-desert",
    "tropical-island",
    "snow-valley",
)

VALID_LAP_COUNTS: set[int] = {1, 2, 3, 5, 7, 10}
VALID_COMPETITOR_COUNTS: set[int] = {2, 4, 6, 8, 10}

CarClass = Literal["sports", "supercar", "offroad", "electric"]
DifficultyLevel = Literal["easy", "normal", "hard"]
StartPositionMode = Literal["random", "front", "middle", "back"]
TimeOfDay = Literal["morning", "afternoon", "sunset", "night"]
WeatherType = Literal["clear", "cloudy", "rain", "snow"]
GraphicsProfile = Literal["low", "medium", "high"]
PaintFinish = Literal["gloss", "metallic", "matte", "pearl"]
StripeStyle = Literal["none", "twin", "center", "side-flash", "chevron"]
RimStyle = Literal["5-spoke", "turbine", "mesh", "rally", "aero-disc"]
DecalStyle = Literal["none", "bolt", "star", "crest", "wave", "peak"]
SpoilerStyle = Literal["stock", "sport", "gt-wing", "ducktail"]

_HEX_COLOR_RE = re.compile(r"^#[0-9a-fA-F]{6}$")
_SAFE_ID_RE = re.compile(r"^[a-zA-Z0-9_-]{3,64}$")


def validate_hex_color(value: str) -> str:
    if not _HEX_COLOR_RE.match(value):
        raise ValueError("Color must be a 6-digit hex code like #ff3b30")
    return value.lower()


class CarPerformanceStats(BaseModel):
    max_speed: int = Field(..., ge=1, le=10)
    acceleration: int = Field(..., ge=1, le=10)
    steering: int = Field(..., ge=1, le=10)
    braking: int = Field(..., ge=1, le=10)
    grip: int = Field(..., ge=1, le=10)
    drift: int = Field(..., ge=1, le=10)
    weight: int = Field(..., ge=1, le=10)


class CarSpec(BaseModel):
    id: str
    name: str
    vehicle_class: CarClass
    tagline: str
    description: str
    default_color: str
    recommended_environments: list[str]
    stats: CarPerformanceStats


class TrackSpec(BaseModel):
    id: str
    name: str
    environment: str
    description: str
    surface: str
    difficulty: str
    length_meters: int
    checkpoints_count: int
    recommended_cars: list[str]
    allowed_weather: list[WeatherType]
    default_time: TimeOfDay


class CarCustomization(BaseModel):
    paint_color: str = "#ef4444"
    finish: PaintFinish = "metallic"
    stripe_style: StripeStyle = "twin"
    stripe_color: str = "#ffffff"
    rim_style: RimStyle = "5-spoke"
    rim_color: str = "#cbd5e1"
    decal: DecalStyle = "none"
    spoiler: SpoilerStyle = "stock"

    @field_validator("paint_color", "stripe_color", "rim_color")
    @classmethod
    def check_colors(cls, v: str) -> str:
        return validate_hex_color(v)


class VelocityRushAudioSettings(BaseModel):
    muted: bool = False
    master_volume: float = Field(default=0.75, ge=0.0, le=1.0)
    engine_volume: float = Field(default=0.7, ge=0.0, le=1.0)
    music_volume: float = Field(default=0.55, ge=0.0, le=1.0)
    ambient_volume: float = Field(default=0.6, ge=0.0, le=1.0)
    sfx_volume: float = Field(default=0.8, ge=0.0, le=1.0)


class VelocityRushGameplaySettings(BaseModel):
    graphics_quality: GraphicsProfile = "medium"
    show_fps: bool = False
    camera_distance: float = Field(default=1.0, ge=0.7, le=1.5)
    steering_assist: bool = True
    audio: VelocityRushAudioSettings = Field(default_factory=VelocityRushAudioSettings)


class VelocityRushProfile(BaseModel):
    schema_version: int = VELOCITY_RUSH_SCHEMA_VERSION
    revision: int = Field(default=1, ge=1)
    selected_car_id: str = "falcon-gt"
    points: int = Field(default=0, ge=0)
    races_completed: int = Field(default=0, ge=0)
    wins: int = Field(default=0, ge=0)
    podiums: int = Field(default=0, ge=0)
    tracks_completed: list[str] = Field(default_factory=list)
    cars_driven: list[str] = Field(default_factory=list)
    unlocked_cosmetics: list[str] = Field(default_factory=list)
    best_laps: dict[str, float] = Field(default_factory=dict)  # track_id -> seconds
    settings: VelocityRushGameplaySettings = Field(default_factory=VelocityRushGameplaySettings)
    updated_at: str

    @field_validator("selected_car_id")
    @classmethod
    def check_car(cls, v: str) -> str:
        if v not in VALID_CAR_IDS:
            raise ValueError(f"Invalid car_id: {v}")
        return v


class GarageData(BaseModel):
    schema_version: int = VELOCITY_RUSH_SCHEMA_VERSION
    revision: int = Field(default=1, ge=1)
    customizations: dict[str, CarCustomization] = Field(default_factory=dict)
    updated_at: str

    @field_validator("customizations")
    @classmethod
    def check_custom_keys(cls, v: dict[str, CarCustomization]) -> dict[str, CarCustomization]:
        for cid in v:
            if cid not in VALID_CAR_IDS:
                raise ValueError(f"Invalid car_id in garage: {cid}")
        return v


class ProfilePatchRequest(BaseModel):
    expected_revision: int = Field(..., ge=1)
    selected_car_id: str | None = None
    settings: VelocityRushGameplaySettings | None = None
    customizations: dict[str, CarCustomization] | None = None

    @field_validator("selected_car_id")
    @classmethod
    def check_optional_car(cls, v: str | None) -> str | None:
        if v is not None and v not in VALID_CAR_IDS:
            raise ValueError(f"Invalid car_id: {v}")
        return v

    @field_validator("customizations")
    @classmethod
    def check_optional_customs(
        cls, v: dict[str, CarCustomization] | None
    ) -> dict[str, CarCustomization] | None:
        if v is not None:
            for cid in v:
                if cid not in VALID_CAR_IDS:
                    raise ValueError(f"Invalid car_id in customization: {cid}")
        return v


class ProfileBundleResponse(BaseModel):
    profile: VelocityRushProfile
    garage: GarageData
    shared_notice: str = (
        "Progression and customizations are saved locally on this server and shared across devices on your home network."
    )


class RaceCompetitorResult(BaseModel):
    name: str = Field(..., min_length=1, max_length=40)
    car_id: str
    is_player: bool = False
    position: int = Field(..., ge=1, le=10)
    total_time_ms: int = Field(..., ge=1000, le=3_600_000)
    best_lap_ms: int = Field(..., ge=500, le=1_200_000)

    @field_validator("car_id")
    @classmethod
    def check_car(cls, v: str) -> str:
        if v not in VALID_CAR_IDS:
            raise ValueError(f"Invalid car_id: {v}")
        return v


class RaceCreateRequest(BaseModel):
    track_id: str
    car_id: str
    laps: int = 3
    competitors: int = 6
    difficulty: DifficultyLevel = "normal"
    time_of_day: TimeOfDay = "afternoon"
    weather: WeatherType = "clear"
    player_position: int = Field(..., ge=1, le=10)
    total_time_ms: int = Field(..., ge=2000, le=3_600_000)
    best_lap_ms: int = Field(..., ge=1000, le=1_200_000)
    average_lap_ms: int = Field(..., ge=1000, le=1_200_000)
    standings: list[RaceCompetitorResult] = Field(..., min_length=2, max_length=10)
    championship_id: str | None = None

    @field_validator("track_id")
    @classmethod
    def check_track(cls, v: str) -> str:
        if v not in VALID_TRACK_IDS:
            raise ValueError(f"Invalid track_id: {v}")
        return v

    @field_validator("car_id")
    @classmethod
    def check_car(cls, v: str) -> str:
        if v not in VALID_CAR_IDS:
            raise ValueError(f"Invalid car_id: {v}")
        return v

    @field_validator("laps")
    @classmethod
    def check_laps(cls, v: int) -> int:
        if v not in VALID_LAP_COUNTS:
            raise ValueError("Unsupported lap count")
        return v

    @field_validator("competitors")
    @classmethod
    def check_competitors(cls, v: int) -> int:
        if v not in VALID_COMPETITOR_COUNTS:
            raise ValueError("Unsupported competitor count")
        return v

    @field_validator("championship_id")
    @classmethod
    def check_champ_id(cls, v: str | None) -> str | None:
        if v is not None and not _SAFE_ID_RE.match(v):
            raise ValueError("Invalid championship_id")
        return v


class RaceRecord(BaseModel):
    race_id: str
    schema_version: int = VELOCITY_RUSH_SCHEMA_VERSION
    track_id: str
    car_id: str
    laps: int
    competitors: int
    difficulty: DifficultyLevel
    time_of_day: TimeOfDay
    weather: WeatherType
    player_position: int
    total_time_ms: int
    best_lap_ms: int
    average_lap_ms: int
    points_earned: int
    newly_unlocked_achievements: list[str] = Field(default_factory=list)
    standings: list[RaceCompetitorResult]
    completed_at: str


class AchievementItem(BaseModel):
    id: str
    title: str
    description: str
    points_bonus: int
    unlocked: bool = False
    unlocked_at: str | None = None


class AchievementsData(BaseModel):
    schema_version: int = VELOCITY_RUSH_SCHEMA_VERSION
    unlocked: dict[str, str] = Field(default_factory=dict)  # achievement_id -> ISO timestamp


class ChampionshipCreateRequest(BaseModel):
    cup_id: str = "velocity-cup"
    car_id: str
    difficulty: DifficultyLevel = "normal"
    competitors: int = 6
    laps_per_race: int = 3

    @field_validator("car_id")
    @classmethod
    def check_car(cls, v: str) -> str:
        if v not in VALID_CAR_IDS:
            raise ValueError(f"Invalid car_id: {v}")
        return v

    @field_validator("competitors")
    @classmethod
    def check_competitors(cls, v: int) -> int:
        if v not in VALID_COMPETITOR_COUNTS:
            raise ValueError("Unsupported competitor count")
        return v

    @field_validator("laps_per_race")
    @classmethod
    def check_laps(cls, v: int) -> int:
        if v not in VALID_LAP_COUNTS:
            raise ValueError("Unsupported lap count")
        return v


class ChampionshipRaceEntry(BaseModel):
    race_index: int = Field(..., ge=0, le=10)
    track_id: str
    player_position: int = Field(..., ge=1, le=10)
    points_awarded: int = Field(..., ge=0, le=25)
    total_time_ms: int = Field(..., ge=2000, le=3_600_000)
    standings: list[RaceCompetitorResult]


class ChampionshipUpdateRequest(BaseModel):
    expected_revision: int = Field(..., ge=1)
    race_entry: ChampionshipRaceEntry


class ChampionshipRecord(BaseModel):
    championship_id: str
    schema_version: int = VELOCITY_RUSH_SCHEMA_VERSION
    revision: int = 1
    cup_id: str
    cup_name: str
    car_id: str
    difficulty: DifficultyLevel
    competitors: int
    laps_per_race: int
    track_sequence: list[str]
    current_race_index: int = 0
    completed: bool = False
    standings_points: dict[str, int] = Field(default_factory=dict)
    race_results: list[ChampionshipRaceEntry] = Field(default_factory=list)
    created_at: str
    updated_at: str


class RewardClaimRequest(BaseModel):
    reward_id: str = Field(..., min_length=2, max_length=64)
    expected_revision: int = Field(..., ge=1)
