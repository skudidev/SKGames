"""Models for per-user game scores."""

from __future__ import annotations

from typing import Any

from pydantic import BaseModel, Field


class UserScoresResponse(BaseModel):
    username: str
    games: dict[str, dict[str, float | int]]


class GameScoresResponse(BaseModel):
    username: str
    game_id: str
    scores: dict[str, float | int]


class GameScorePatch(BaseModel):
    scores: dict[str, Any] = Field(default_factory=dict)
