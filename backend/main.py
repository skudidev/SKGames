"""FastAPI application entry point for Blockwood Game Center."""

from __future__ import annotations

from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, Request, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

from backend.api import auth, games, health, user_scores, velocity_rush, worlds
from backend.config import AppConfig, load_config
from backend.services.auth_service import AuthService
from backend.services.game_registry import build_default_registry
from backend.services.save_service import SaveService
from backend.services.storage_service import (
    CorruptedDataError,
    InvalidIdentifierError,
    StorageService,
    WorldNotFoundError,
)
from backend.services.user_scores_service import UserScoresService
from backend.services.velocity_rush_service import VelocityRushService
from backend.services.world_service import WorldService
from scripts.get_lan_ip import detect_lan_ips


def print_startup_banner(config: AppConfig) -> None:
    lan_ips = detect_lan_ips()
    primary_ip = lan_ips[0] if lan_ips else None
    lan_line = (
        f"http://{primary_ip}:{config.port}"
        if primary_ip
        else "Could not auto-detect. Run 'ipconfig' (Windows) or 'ifconfig' (Mac/Linux)."
    )

    banner = f"""
========================================
       BLOCKWOOD GAME CENTER
========================================

Server started successfully!

Local access:
http://localhost:{config.port}

Network access:
{lan_line}

World storage:
{config.worlds_dir}

Press CTRL+C to stop the server.
========================================
"""
    print(banner, flush=True)


def create_app(config: AppConfig | None = None) -> FastAPI:
    cfg = config or load_config()

    @asynccontextmanager
    async def lifespan(_app: FastAPI):
        print_startup_banner(cfg)
        yield

    app = FastAPI(
        title="Blockwood Game Center",
        version="1.0.0",
        docs_url="/api/docs",
        redoc_url=None,
        lifespan=lifespan,
    )

    storage_service = StorageService(cfg.worlds_dir)
    world_service = WorldService(storage_service)
    save_service = SaveService(storage_service, world_service)
    velocity_rush_service = VelocityRushService(cfg.velocity_rush_dir)
    auth_service = AuthService(cfg.users_file)
    user_scores_service = UserScoresService(cfg.user_scores_file)
    game_registry = build_default_registry()

    app.state.config = cfg
    app.state.storage_service = storage_service
    app.state.world_service = world_service
    app.state.save_service = save_service
    app.state.velocity_rush_service = velocity_rush_service
    app.state.auth_service = auth_service
    app.state.user_scores_service = user_scores_service
    app.state.game_registry = game_registry

    @app.middleware("http")
    async def enforce_payload_limit(request: Request, call_next):
        limit = (
            cfg.max_import_bytes
            if request.url.path == "/api/v1/worlds/import"
            else cfg.max_payload_bytes
        )
        content_length = request.headers.get("content-length")
        if content_length is not None:
            try:
                if int(content_length) > limit:
                    return JSONResponse(
                        status_code=status.HTTP_413_CONTENT_TOO_LARGE,
                        content={"error": "payload_too_large", "detail": "Request payload exceeds limit."},
                    )
            except ValueError:
                pass
        body = await request.body()
        if len(body) > limit:
            return JSONResponse(
                status_code=status.HTTP_413_CONTENT_TOO_LARGE,
                content={"error": "payload_too_large", "detail": "Request payload exceeds limit."},
            )
        return await call_next(request)

    @app.exception_handler(InvalidIdentifierError)
    async def handle_invalid_id(_request: Request, exc: InvalidIdentifierError):
        return JSONResponse(
            status_code=status.HTTP_400_BAD_REQUEST,
            content={"error": "invalid_identifier", "detail": str(exc)},
        )

    @app.exception_handler(WorldNotFoundError)
    async def handle_not_found(_request: Request, exc: WorldNotFoundError):
        return JSONResponse(
            status_code=status.HTTP_404_NOT_FOUND,
            content={"error": "world_not_found", "detail": str(exc)},
        )

    @app.exception_handler(CorruptedDataError)
    async def handle_corrupted(_request: Request, _exc: CorruptedDataError):
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content={"error": "corrupted_world_data", "detail": "Saved world data could not be read safely."},
        )

    @app.exception_handler(RequestValidationError)
    async def handle_validation(_request: Request, exc: RequestValidationError):
        detail = "Invalid request payload."
        for err in exc.errors():
            loc = err.get("loc") or ()
            if "password" in loc:
                detail = "Password must be 1–8 characters."
                break
            if "username" in loc:
                detail = "Please enter a valid username."
                break
            if "name" in loc:
                detail = "Please enter a valid name."
                break
        return JSONResponse(
            status_code=status.HTTP_400_BAD_REQUEST,
            content={"error": "validation_error", "detail": detail},
        )

    @app.exception_handler(Exception)
    async def handle_unexpected(_request: Request, _exc: Exception):
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content={"error": "internal_server_error", "detail": "An unexpected server error occurred."},
        )

    app.include_router(health.router)
    app.include_router(auth.router)
    app.include_router(user_scores.router)
    app.include_router(games.router)
    app.include_router(worlds.router)
    app.include_router(velocity_rush.router)

    static_dir: Path = cfg.static_dir
    assets_dir = static_dir / "assets"
    if assets_dir.exists():
        app.mount("/assets", StaticFiles(directory=str(assets_dir)), name="assets")

    @app.get("/{full_path:path}", include_in_schema=False)
    def serve_spa(full_path: str):
        if full_path.startswith("api/"):
            return JSONResponse(
                status_code=status.HTTP_404_NOT_FOUND,
                content={"error": "not_found", "detail": "API endpoint not found."},
            )
        if full_path:
            candidate = (static_dir / full_path).resolve()
            if candidate.is_relative_to(static_dir) and candidate.is_file():
                return FileResponse(candidate)
        index_file = static_dir / "index.html"
        if index_file.exists():
            return FileResponse(index_file)
        return JSONResponse(
            status_code=status.HTTP_200_OK,
            content={
                "message": "Blockwood Game Center backend is running. Build frontend assets to serve the UI."
            },
        )

    return app


app = create_app()
