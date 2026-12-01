"""Schema migration utilities for forward-compatible Blockwood saves."""

from __future__ import annotations

from typing import Any

from backend.models.save import CHUNK_SCHEMA_VERSION
from backend.models.world import WORLD_SCHEMA_VERSION


def migrate_world_dict(data: dict[str, Any]) -> dict[str, Any]:
    """Upgrade world metadata dictionaries from older schema versions if needed."""
    version = int(data.get("schema_version", 1))
    migrated = dict(data)

    # Future schema migrations go sequentially here (e.g. if version < 2: ...)
    if version < 1:
        migrated["schema_version"] = 1

    migrated.setdefault("tutorial_completed", False)
    migrated.setdefault("lives", 5)
    if migrated.get("game_mode") == "adventure":
        migrated["game_mode"] = "survival"
    migrated.setdefault("achievements", {"unlocked": [], "stats": {}})
    migrated.setdefault("missions", {"completed": [], "progress": {}})
    migrated.setdefault("day_night", {"time_of_day": 0.28, "cycle_enabled": True})
    migrated["schema_version"] = WORLD_SCHEMA_VERSION
    return migrated


def migrate_chunk_dict(data: dict[str, Any]) -> dict[str, Any]:
    """Upgrade chunk delta dictionaries from older schema versions if needed."""
    version = int(data.get("schema_version", 1))
    migrated = dict(data)
    if version < 1:
        migrated["schema_version"] = 1
    migrated.setdefault("changes", {})
    migrated.setdefault("depth_edits", {})
    migrated["schema_version"] = CHUNK_SCHEMA_VERSION
    return migrated
