"""Local username/password auth endpoints."""

from __future__ import annotations

from fastapi import APIRouter, HTTPException, Request, status

from backend.models.auth import AuthResponse, AuthUser, LoginRequest, RegisterRequest
from backend.services.auth_service import AuthError

router = APIRouter(prefix="/api/v1/auth", tags=["auth"])


def _token_from_request(request: Request) -> str | None:
    auth = request.headers.get("authorization") or ""
    if auth.lower().startswith("bearer "):
        return auth[7:].strip() or None
    return request.headers.get("x-session-token") or None


def _raise_auth_error(exc: AuthError, status_code: int) -> None:
    raise HTTPException(
        status_code=status_code,
        detail=exc.detail,
        headers={"X-Error-Code": exc.code},
    )


@router.post("/register", response_model=AuthResponse)
def register(payload: RegisterRequest, request: Request) -> AuthResponse:
    service = request.app.state.auth_service
    try:
        result = service.register(payload.name, payload.username, payload.password)
    except AuthError as exc:
        code = (
            status.HTTP_409_CONFLICT
            if exc.code == "username_taken"
            else status.HTTP_400_BAD_REQUEST
        )
        _raise_auth_error(exc, code)
    request.app.state.user_scores_service.ensure_player(result["username"])
    return AuthResponse(
        token=result["token"],
        user=AuthUser(name=result["name"], username=result["username"]),
    )


@router.post("/login", response_model=AuthResponse)
def login(payload: LoginRequest, request: Request) -> AuthResponse:
    service = request.app.state.auth_service
    try:
        result = service.login(payload.username, payload.password)
    except AuthError as exc:
        _raise_auth_error(exc, status.HTTP_401_UNAUTHORIZED)
    request.app.state.user_scores_service.ensure_player(result["username"])
    return AuthResponse(
        token=result["token"],
        user=AuthUser(name=result["name"], username=result["username"]),
    )


@router.get("/me", response_model=AuthUser)
def me(request: Request) -> AuthUser:
    service = request.app.state.auth_service
    user = service.get_user(_token_from_request(request))
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Please log in.",
        )
    return AuthUser(name=user["name"], username=user["username"])


@router.post("/logout")
def logout(request: Request) -> dict[str, bool]:
    service = request.app.state.auth_service
    service.logout(_token_from_request(request))
    return {"ok": True}
