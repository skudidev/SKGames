"""Game catalog API endpoints."""

from __future__ import annotations

from fastapi import APIRouter, HTTPException, Request

from backend.models.game import GameCatalogResponse, GameDefinition

router = APIRouter(prefix="/api/v1", tags=["games"])


@router.get("/games", response_model=GameCatalogResponse)
def list_games(request: Request) -> GameCatalogResponse:
    registry = request.app.state.game_registry
    return registry.list_games()


@router.get("/games/{game_id}", response_model=GameDefinition)
def get_game(game_id: str, request: Request) -> GameDefinition:
    registry = request.app.state.game_registry
    game = registry.get_game(game_id)
    if game is None:
        raise HTTPException(status_code=404, detail="Game not found")
    return game
