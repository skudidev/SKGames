"""World management, chunk loading, saving, export, and import endpoints."""

from __future__ import annotations

import json
from fastapi import APIRouter, Request, Response, status
from fastapi.responses import JSONResponse
from pydantic import ValidationError

from backend.models.save import (
    ChunkData,
    WorldExportBundle,
    WorldImportRequest,
    WorldSaveRequest,
    WorldSaveResponse,
)
from backend.models.world import (
    WorldCreateRequest,
    WorldData,
    WorldSummary,
    WorldUpdateRequest,
)
from backend.services.save_service import RevisionConflictError

router = APIRouter(prefix="/api/v1/worlds", tags=["worlds"])


@router.get("", response_model=list[WorldSummary])
def list_worlds(request: Request) -> list[WorldSummary]:
    world_service = request.app.state.world_service
    return world_service.list_worlds()


@router.post("", response_model=WorldData, status_code=status.HTTP_201_CREATED)
def create_world(payload: WorldCreateRequest, request: Request) -> WorldData:
    world_service = request.app.state.world_service
    return world_service.create_world(payload)


@router.post("/import", response_model=WorldData, status_code=status.HTTP_201_CREATED)
async def import_world(request: Request) -> WorldData:
    config = request.app.state.config
    raw_bytes = await request.body()
    if len(raw_bytes) > config.max_import_bytes:
        return JSONResponse(
            status_code=status.HTTP_413_CONTENT_TOO_LARGE,
            content={"error": "payload_too_large", "detail": "Imported world file exceeds size limit."},
        )
    try:
        parsed = json.loads(raw_bytes.decode("utf-8"))
        req = WorldImportRequest.model_validate(parsed)
    except (UnicodeDecodeError, json.JSONDecodeError, ValidationError):
        return JSONResponse(
            status_code=status.HTTP_400_BAD_REQUEST,
            content={"error": "invalid_import", "detail": "Invalid world export file."},
        )

    save_service = request.app.state.save_service
    return save_service.import_world(req)


@router.get("/{world_id}", response_model=WorldData)
def get_world(world_id: str, request: Request) -> WorldData:
    world_service = request.app.state.world_service
    return world_service.load_world(world_id)


@router.patch("/{world_id}", response_model=WorldData)
def rename_world(world_id: str, payload: WorldUpdateRequest, request: Request) -> WorldData:
    world_service = request.app.state.world_service
    return world_service.rename_world(world_id, payload)


@router.delete("/{world_id}", status_code=status.HTTP_200_OK)
def delete_world(world_id: str, request: Request) -> dict[str, str]:
    world_service = request.app.state.world_service
    world_service.delete_world(world_id)
    return {"status": "deleted", "world_id": world_id}


@router.get("/{world_id}/chunks/{chunk_x}/{chunk_z}", response_model=ChunkData)
def get_chunk(world_id: str, chunk_x: int, chunk_z: int, request: Request) -> ChunkData:
    world_service = request.app.state.world_service
    return world_service.get_chunk(world_id, chunk_x, chunk_z)


@router.post("/{world_id}/save", response_model=WorldSaveResponse)
def save_world(world_id: str, payload: WorldSaveRequest, request: Request) -> WorldSaveResponse | JSONResponse:
    save_service = request.app.state.save_service
    try:
        return save_service.save_world(world_id, payload)
    except RevisionConflictError as exc:
        return JSONResponse(
            status_code=status.HTTP_409_CONFLICT,
            content={
                "error": "revision_conflict",
                "detail": "This world was saved from another session. Reload the latest world before saving.",
                "expected_revision": exc.expected_revision,
                "current_revision": exc.current_revision,
            },
        )


@router.get("/{world_id}/export", response_model=WorldExportBundle)
def export_world(world_id: str, request: Request) -> Response:
    save_service = request.app.state.save_service
    bundle = save_service.export_world(world_id)
    filename = f"{bundle.world.world_id}_export.json"
    return Response(
        content=bundle.model_dump_json(indent=2),
        media_type="application/json",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )
