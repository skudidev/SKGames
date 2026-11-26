"""Pydantic models for the extensible Game Registry."""

from __future__ import annotations

from typing import Literal
from pydantic import BaseModel, Field


class GameDefinition(BaseModel):
    id: str = Field(..., min_length=2, max_length=64)
    name: str = Field(..., min_length=2, max_length=100)
    tagline: str = Field(..., min_length=2, max_length=180)
    description: str = Field(..., min_length=2, max_length=400)
    category: str = Field(..., min_length=2, max_length=50)
    status: Literal["playable", "coming_soon"]
    route: str = Field(..., min_length=1, max_length=120)
    featured: bool = False
    accent_color: str = "#38b000"
    badge_text: str = ""
    illustration_key: str = ""
    age_range: str = "8-12"


class GameCatalogResponse(BaseModel):
    games: list[GameDefinition]
    total: int
    playable_count: int
