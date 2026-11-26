"""API for per-user game scores stored in data/user_scores.json."""

from __future__ import annotations

from fastapi import APIRouter, HTTPException, Request, status

from backend.models.user_scores import GameScorePatch, GameScoresResponse, UserScoresResponse
from backend.services.user_scores_service import UserScoresError

router = APIRouter(prefix="/api/v1/scores", tags=["scores"])


def _current_username(request: Request) -> str:
    token = None
    auth = request.headers.get("authorization") or ""
    if auth.lower().startswith("bearer "):
        token = auth[7:].strip() or None
    if not token:
        token = request.headers.get("x-session-token") or None
    user = request.app.state.auth_service.get_user(token)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Please log in.")
    return user["username"]


def _raise(exc: UserScoresError, code: int = 400) -> None:
    raise HTTPException(status_code=code, detail=exc.detail)


@router.get("/me", response_model=UserScoresResponse)
def get_my_scores(request: Request) -> UserScoresResponse:
    username = _current_username(request)
    try:
        games = request.app.state.user_scores_service.get_scores(username)
    except UserScoresError as exc:
        _raise(exc, 500)
    return UserScoresResponse(username=username, games=games)


@router.get("/me/{game_id}", response_model=GameScoresResponse)
def get_my_game_scores(game_id: str, request: Request) -> GameScoresResponse:
    username = _current_username(request)
    try:
        scores = request.app.state.user_scores_service.get_game_scores(username, game_id)
    except UserScoresError as exc:
        code = 404 if exc.code == "unknown_game" else 400
        _raise(exc, code)
    return GameScoresResponse(username=username, game_id=game_id, scores=scores)


@router.patch("/me/{game_id}", response_model=GameScoresResponse)
def patch_my_game_scores(
    game_id: str, payload: GameScorePatch, request: Request
) -> GameScoresResponse:
    username = _current_username(request)
    try:
        scores = request.app.state.user_scores_service.update_game_scores(
            username, game_id, payload.scores
        )
    except UserScoresError as exc:
        code = 404 if exc.code == "unknown_game" else 400
        _raise(exc, code)
    return GameScoresResponse(username=username, game_id=game_id, scores=scores)
