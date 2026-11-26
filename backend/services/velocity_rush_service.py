"""Atomic filesystem persistence and validation service for Velocity Rush 3D."""

from __future__ import annotations

import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from pydantic import ValidationError

from backend.models.velocity_rush import (
    VELOCITY_RUSH_SCHEMA_VERSION,
    AchievementItem,
    AchievementsData,
    ChampionshipCreateRequest,
    ChampionshipRecord,
    ChampionshipUpdateRequest,
    GarageData,
    ProfileBundleResponse,
    ProfilePatchRequest,
    RaceCreateRequest,
    RaceRecord,
    RewardClaimRequest,
    VelocityRushProfile,
)
from backend.services.save_service import RevisionConflictError
from backend.services.storage_service import (
    CorruptedDataError,
    InvalidIdentifierError,
    StorageService,
    WorldNotFoundError,
)
from backend.services.velocity_rush_catalog import (
    ACHIEVEMENT_DEFS,
    CHAMPIONSHIP_CUPS,
    CHAMPIONSHIP_POINTS_TABLE,
    COSMETIC_REWARDS,
    default_garage_customizations,
)


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


class VelocityRushValidationError(Exception):
    """Raised when a Velocity Rush progression/reward request is invalid."""


class VelocityRushService:
    """Manages server-authoritative Velocity Rush progression under data/velocity-rush/."""

    def __init__(self, base_dir: Path) -> None:
        self.base_dir = base_dir.resolve()
        self.base_dir.mkdir(parents=True, exist_ok=True)
        self.race_dir = self.base_dir / "race-history"
        self.champ_dir = self.base_dir / "championships"
        self.backups_dir = self.base_dir / "backups"
        self.race_dir.mkdir(parents=True, exist_ok=True)
        self.champ_dir.mkdir(parents=True, exist_ok=True)
        self.backups_dir.mkdir(parents=True, exist_ok=True)
        # Reuse StorageService atomic JSON + backup helpers
        self._io = StorageService(self.base_dir)

    def _safe_child(self, parent: Path, filename: str) -> Path:
        candidate = (parent / filename).resolve()
        if not candidate.is_relative_to(parent):
            raise InvalidIdentifierError("Invalid record identifier")
        return candidate

    def _backup_file(self, src: Path, name: str) -> None:
        if not src.exists():
            return
        bak = self._safe_child(self.backups_dir, f"{name}.bak")
        data = self._io.read_json_with_backup(src)
        self._io.atomic_write_json(bak, data)

    def _read_or_init_profile(self) -> VelocityRushProfile:
        primary = self.base_dir / "profile.json"
        backup = self.backups_dir / "profile.json.bak"
        if not primary.exists() and not backup.exists():
            profile = VelocityRushProfile(updated_at=utc_now_iso())
            self._io.atomic_write_json(primary, profile.model_dump())
            return profile
        raw = self._io.read_json_with_backup(primary, backup)
        raw.setdefault("schema_version", VELOCITY_RUSH_SCHEMA_VERSION)
        try:
            return VelocityRushProfile.model_validate(raw)
        except ValidationError as exc:
            raise CorruptedDataError("Velocity Rush profile is corrupted") from exc

    def _read_or_init_garage(self) -> GarageData:
        primary = self.base_dir / "garage.json"
        backup = self.backups_dir / "garage.json.bak"
        if not primary.exists() and not backup.exists():
            garage = GarageData(
                customizations=default_garage_customizations(),
                updated_at=utc_now_iso(),
            )
            self._io.atomic_write_json(primary, garage.model_dump())
            return garage
        raw = self._io.read_json_with_backup(primary, backup)
        raw.setdefault("schema_version", VELOCITY_RUSH_SCHEMA_VERSION)
        try:
            garage = GarageData.model_validate(raw)
            defaults = default_garage_customizations()
            for cid, cust in defaults.items():
                garage.customizations.setdefault(cid, cust)
            return garage
        except ValidationError as exc:
            raise CorruptedDataError("Velocity Rush garage data is corrupted") from exc

    def _read_or_init_achievements(self) -> AchievementsData:
        primary = self.base_dir / "achievements.json"
        backup = self.backups_dir / "achievements.json.bak"
        if not primary.exists() and not backup.exists():
            ach = AchievementsData()
            self._io.atomic_write_json(primary, ach.model_dump())
            return ach
        raw = self._io.read_json_with_backup(primary, backup)
        try:
            return AchievementsData.model_validate(raw)
        except ValidationError as exc:
            raise CorruptedDataError("Velocity Rush achievements data is corrupted") from exc

    def get_profile_bundle(self) -> ProfileBundleResponse:
        return ProfileBundleResponse(
            profile=self._read_or_init_profile(),
            garage=self._read_or_init_garage(),
        )

    def update_profile_bundle(self, patch: ProfilePatchRequest) -> ProfileBundleResponse:
        profile = self._read_or_init_profile()
        garage = self._read_or_init_garage()

        if patch.expected_revision != profile.revision:
            raise RevisionConflictError(patch.expected_revision, profile.revision)

        now = utc_now_iso()
        new_rev = profile.revision + 1
        p_updates: dict[str, Any] = {"revision": new_rev, "updated_at": now}
        if patch.selected_car_id is not None:
            p_updates["selected_car_id"] = patch.selected_car_id
        if patch.settings is not None:
            p_updates["settings"] = patch.settings

        next_profile = profile.model_copy(update=p_updates)
        next_garage = garage
        if patch.customizations is not None:
            merged = dict(garage.customizations)
            merged.update(patch.customizations)
            next_garage = garage.model_copy(
                update={"customizations": merged, "revision": new_rev, "updated_at": now}
            )
            self._backup_file(self.base_dir / "garage.json", "garage.json")
            self._io.atomic_write_json(self.base_dir / "garage.json", next_garage.model_dump())

        self._backup_file(self.base_dir / "profile.json", "profile.json")
        self._io.atomic_write_json(self.base_dir / "profile.json", next_profile.model_dump())

        return ProfileBundleResponse(profile=next_profile, garage=next_garage)

    def list_achievements(self) -> list[AchievementItem]:
        ach_data = self._read_or_init_achievements()
        out: list[AchievementItem] = []
        for item in ACHIEVEMENT_DEFS:
            unlocked_at = ach_data.unlocked.get(item.id)
            out.append(
                item.model_copy(
                    update={"unlocked": unlocked_at is not None, "unlocked_at": unlocked_at}
                )
            )
        return out

    def record_race(self, req: RaceCreateRequest) -> RaceRecord:
        profile = self._read_or_init_profile()
        ach_data = self._read_or_init_achievements()
        now = utc_now_iso()

        # Validate player standing consistency
        if req.player_position > req.competitors:
            raise VelocityRushValidationError("Player position cannot exceed total competitors")

        # Calculate fair server-side reward points
        base_points = CHAMPIONSHIP_POINTS_TABLE.get(req.player_position, 5) * 4
        if req.difficulty == "hard":
            base_points += 15
        elif req.difficulty == "normal":
            base_points += 5

        best_lap_sec = round(req.best_lap_ms / 1000.0, 3)
        prev_best = profile.best_laps.get(req.track_id)
        beat_personal_best = prev_best is not None and best_lap_sec < prev_best

        next_best_laps = dict(profile.best_laps)
        if prev_best is None or best_lap_sec < prev_best:
            next_best_laps[req.track_id] = best_lap_sec

        tracks_completed = list(profile.tracks_completed)
        if req.track_id not in tracks_completed:
            tracks_completed.append(req.track_id)

        cars_driven = list(profile.cars_driven)
        if req.car_id not in cars_driven:
            cars_driven.append(req.car_id)

        next_wins = profile.wins + (1 if req.player_position == 1 else 0)
        next_podiums = profile.podiums + (1 if req.player_position <= 3 else 0)
        next_races = profile.races_completed + 1

        # Evaluate achievements server-side
        newly_unlocked: list[str] = []
        unlocked_map = dict(ach_data.unlocked)

        def maybe_unlock(ach_id: str) -> None:
            if ach_id not in unlocked_map:
                unlocked_map[ach_id] = now
                newly_unlocked.append(ach_id)

        maybe_unlock("first_race")
        if req.player_position == 1:
            maybe_unlock("first_victory")
        if req.track_id == "alpine-mountain":
            maybe_unlock("mountain_explorer")
        if req.track_id == "golden-desert":
            maybe_unlock("desert_explorer")
        if req.track_id == "crystal-lake":
            maybe_unlock("lake_racer")
        if req.track_id == "tropical-island" and req.player_position <= 3:
            maybe_unlock("island_champion")
        if req.track_id == "snow-valley":
            maybe_unlock("snow_explorer")
        if next_wins >= 3:
            maybe_unlock("three_wins")
        if len(tracks_completed) >= 5:
            maybe_unlock("five_tracks_completed")
        if beat_personal_best:
            maybe_unlock("best_lap_achieved")

        ach_bonus = sum(
            a.points_bonus for a in ACHIEVEMENT_DEFS if a.id in newly_unlocked
        )
        total_points_earned = base_points + ach_bonus

        race_id = f"race_{uuid.uuid4().hex[:12]}"
        record = RaceRecord(
            race_id=race_id,
            track_id=req.track_id,
            car_id=req.car_id,
            laps=req.laps,
            competitors=req.competitors,
            difficulty=req.difficulty,
            time_of_day=req.time_of_day,
            weather=req.weather,
            player_position=req.player_position,
            total_time_ms=req.total_time_ms,
            best_lap_ms=req.best_lap_ms,
            average_lap_ms=req.average_lap_ms,
            points_earned=total_points_earned,
            newly_unlocked_achievements=newly_unlocked,
            standings=req.standings,
            completed_at=now,
        )

        race_file = self._safe_child(self.race_dir, f"{race_id}.json")
        self._io.atomic_write_json(race_file, record.model_dump())

        if newly_unlocked:
            self._backup_file(self.base_dir / "achievements.json", "achievements.json")
            self._io.atomic_write_json(
                self.base_dir / "achievements.json",
                AchievementsData(unlocked=unlocked_map).model_dump(),
            )

        next_profile = profile.model_copy(
            update={
                "revision": profile.revision + 1,
                "points": profile.points + total_points_earned,
                "races_completed": next_races,
                "wins": next_wins,
                "podiums": next_podiums,
                "tracks_completed": tracks_completed,
                "cars_driven": cars_driven,
                "best_laps": next_best_laps,
                "updated_at": now,
            }
        )
        self._backup_file(self.base_dir / "profile.json", "profile.json")
        self._io.atomic_write_json(self.base_dir / "profile.json", next_profile.model_dump())

        return record

    def get_race(self, race_id: str) -> RaceRecord:
        self._io.validate_world_id(race_id)
        race_file = self._safe_child(self.race_dir, f"{race_id}.json")
        if not race_file.exists():
            raise WorldNotFoundError("Race record not found")
        raw = self._io.read_json_with_backup(race_file)
        try:
            return RaceRecord.model_validate(raw)
        except ValidationError as exc:
            raise CorruptedDataError("Race record is corrupted") from exc

    def list_history(self, limit: int = 30) -> list[RaceRecord]:
        records: list[RaceRecord] = []
        for path in self.race_dir.glob("race_*.json"):
            try:
                raw = self._io.read_json_with_backup(path)
                records.append(RaceRecord.model_validate(raw))
            except (CorruptedDataError, ValidationError):
                continue
        records.sort(key=lambda r: r.completed_at, reverse=True)
        return records[:limit]

    def get_leaderboard(self) -> dict[str, list[dict[str, Any]]]:
        by_track: dict[str, list[dict[str, Any]]] = {}
        for rec in self.list_history(limit=200):
            bucket = by_track.setdefault(rec.track_id, [])
            bucket.append(
                {
                    "race_id": rec.race_id,
                    "car_id": rec.car_id,
                    "best_lap_ms": rec.best_lap_ms,
                    "total_time_ms": rec.total_time_ms,
                    "player_position": rec.player_position,
                    "difficulty": rec.difficulty,
                    "completed_at": rec.completed_at,
                }
            )
        for tid in by_track:
            by_track[tid].sort(key=lambda r: r["best_lap_ms"])
            by_track[tid] = by_track[tid][:10]
        return by_track

    def claim_reward(self, req: RewardClaimRequest) -> ProfileBundleResponse:
        reward = COSMETIC_REWARDS.get(req.reward_id)
        if reward is None:
            raise VelocityRushValidationError("Unknown cosmetic reward ID")

        profile = self._read_or_init_profile()
        if req.expected_revision != profile.revision:
            raise RevisionConflictError(req.expected_revision, profile.revision)

        if req.reward_id in profile.unlocked_cosmetics:
            return ProfileBundleResponse(profile=profile, garage=self._read_or_init_garage())

        cost = int(reward["cost"])
        if profile.points < cost:
            raise VelocityRushValidationError("Not enough racing points to unlock this reward yet")

        next_unlocked = [*profile.unlocked_cosmetics, req.reward_id]
        next_profile = profile.model_copy(
            update={
                "revision": profile.revision + 1,
                "points": profile.points - cost,
                "unlocked_cosmetics": next_unlocked,
                "updated_at": utc_now_iso(),
            }
        )
        self._backup_file(self.base_dir / "profile.json", "profile.json")
        self._io.atomic_write_json(self.base_dir / "profile.json", next_profile.model_dump())
        return ProfileBundleResponse(profile=next_profile, garage=self._read_or_init_garage())

    def create_championship(self, req: ChampionshipCreateRequest) -> ChampionshipRecord:
        cup = CHAMPIONSHIP_CUPS.get(req.cup_id)
        if cup is None:
            raise VelocityRushValidationError("Unknown championship cup")

        champ_id = f"champ_{uuid.uuid4().hex[:12]}"
        now = utc_now_iso()
        record = ChampionshipRecord(
            championship_id=champ_id,
            cup_id=req.cup_id,
            cup_name=str(cup["name"]),
            car_id=req.car_id,
            difficulty=req.difficulty,
            competitors=req.competitors,
            laps_per_race=req.laps_per_race,
            track_sequence=list(cup["tracks"]),
            current_race_index=0,
            completed=False,
            standings_points={"Player": 0},
            race_results=[],
            created_at=now,
            updated_at=now,
        )
        champ_file = self._safe_child(self.champ_dir, f"{champ_id}.json")
        self._io.atomic_write_json(champ_file, record.model_dump())
        return record

    def get_championship(self, championship_id: str) -> ChampionshipRecord:
        self._io.validate_world_id(championship_id)
        champ_file = self._safe_child(self.champ_dir, f"{championship_id}.json")
        if not champ_file.exists():
            raise WorldNotFoundError("Championship not found")
        raw = self._io.read_json_with_backup(champ_file)
        try:
            return ChampionshipRecord.model_validate(raw)
        except ValidationError as exc:
            raise CorruptedDataError("Championship data is corrupted") from exc

    def list_championships(self) -> list[ChampionshipRecord]:
        items: list[ChampionshipRecord] = []
        for path in self.champ_dir.glob("champ_*.json"):
            try:
                raw = self._io.read_json_with_backup(path)
                items.append(ChampionshipRecord.model_validate(raw))
            except (CorruptedDataError, ValidationError):
                continue
        items.sort(key=lambda c: c.updated_at, reverse=True)
        return items

    def advance_championship(
        self, championship_id: str, req: ChampionshipUpdateRequest
    ) -> ChampionshipRecord:
        current = self.get_championship(championship_id)
        if req.expected_revision != current.revision:
            raise RevisionConflictError(req.expected_revision, current.revision)
        if current.completed:
            raise VelocityRushValidationError("Championship is already completed")

        entry = req.race_entry
        if entry.race_index != current.current_race_index:
            raise VelocityRushValidationError("Unexpected championship race index")
        expected_track = current.track_sequence[current.current_race_index]
        if entry.track_id != expected_track:
            raise VelocityRushValidationError("Track does not match championship schedule")

        # Authoritatively compute points from standings
        next_points = dict(current.standings_points)
        for s in entry.standings:
            racer_key = "Player" if s.is_player else s.name
            pts = CHAMPIONSHIP_POINTS_TABLE.get(s.position, 0)
            next_points[racer_key] = next_points.get(racer_key, 0) + pts

        player_pts = CHAMPIONSHIP_POINTS_TABLE.get(entry.player_position, 0)
        normalized_entry = entry.model_copy(update={"points_awarded": player_pts})
        next_results = [*current.race_results, normalized_entry]
        next_index = current.current_race_index + 1
        is_completed = next_index >= len(current.track_sequence)

        updated = current.model_copy(
            update={
                "revision": current.revision + 1,
                "current_race_index": next_index,
                "completed": is_completed,
                "standings_points": next_points,
                "race_results": next_results,
                "updated_at": utc_now_iso(),
            }
        )
        champ_file = self._safe_child(self.champ_dir, f"{championship_id}.json")
        self._backup_file(champ_file, f"{championship_id}.json")
        self._io.atomic_write_json(champ_file, updated.model_dump())
        return updated
