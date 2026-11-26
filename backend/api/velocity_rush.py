"""FastAPI endpoints for Velocity Rush 3D (/api/v1/velocity-rush/*)."""

from __future__ import annotations

from fastapi import APIRouter, Request, status
from fastapi.responses import JSONResponse

from backend.models.velocity_rush import (
    AchievementItem,
    CarSpec,
    ChampionshipCreateRequest,
    ChampionshipRecord,
    ChampionshipUpdateRequest,
    ProfileBundleResponse,
    ProfilePatchRequest,
    RaceCreateRequest,
    RaceRecord,
    RewardClaimRequest,
    TrackSpec,
)
from backend.services.save_service import RevisionConflictError
from backend.services.velocity_rush_catalog import (
    CAR_SPECS,
    CHAMPIONSHIP_CUPS,
    COSMETIC_REWARDS,
    PAINT_SWATCHES,
    TRACK_SPECS,
)
from backend.services.velocity_rush_service import VelocityRushValidationError

router = APIRouter(prefix="/api/v1/velocity-rush", tags=["velocity-rush"])


@router.get("/cars", response_model=list[CarSpec])
def list_cars() -> list[CarSpec]:
    return CAR_SPECS


@router.get("/tracks", response_model=list[TrackSpec])
def list_tracks() -> list[TrackSpec]:
    return TRACK_SPECS


@router.get("/config")
def get_config() -> dict[str, object]:
    return {
        "game_id": "velocity-rush",
        "name": "Velocity Rush 3D",
        "laps_options": [1, 2, 3, 5, 7, 10],
        "default_laps": 3,
        "competitor_options": [2, 4, 6, 8, 10],
        "default_competitors": 6,
        "difficulty_options": ["easy", "normal", "hard"],
        "default_difficulty": "normal",
        "paint_swatches": PAINT_SWATCHES,
        "cosmetic_rewards": list(COSMETIC_REWARDS.values()),
        "championship_cups": list(CHAMPIONSHIP_CUPS.values()),
    }


@router.get("/profile", response_model=ProfileBundleResponse)
def get_profile(request: Request) -> ProfileBundleResponse:
    svc = request.app.state.velocity_rush_service
    return svc.get_profile_bundle()


@router.patch("/profile", response_model=ProfileBundleResponse)
def patch_profile(
    payload: ProfilePatchRequest, request: Request
) -> ProfileBundleResponse | JSONResponse:
    svc = request.app.state.velocity_rush_service
    try:
        return svc.update_profile_bundle(payload)
    except RevisionConflictError as exc:
        return JSONResponse(
            status_code=status.HTTP_409_CONFLICT,
            content={
                "error": "revision_conflict",
                "detail": "Profile was updated from another device on your home network. Reload latest profile.",
                "expected_revision": exc.expected_revision,
                "current_revision": exc.current_revision,
            },
        )


@router.post("/races", response_model=RaceRecord, status_code=status.HTTP_201_CREATED)
def create_race_record(
    payload: RaceCreateRequest, request: Request
) -> RaceRecord | JSONResponse:
    svc = request.app.state.velocity_rush_service
    try:
        return svc.record_race(payload)
    except VelocityRushValidationError as exc:
        return JSONResponse(
            status_code=status.HTTP_400_BAD_REQUEST,
            content={"error": "invalid_race_record", "detail": str(exc)},
        )


@router.get("/races/{race_id}", response_model=RaceRecord)
def get_race_record(race_id: str, request: Request) -> RaceRecord:
    svc = request.app.state.velocity_rush_service
    return svc.get_race(race_id)


@router.get("/history", response_model=list[RaceRecord])
def get_race_history(request: Request) -> list[RaceRecord]:
    svc = request.app.state.velocity_rush_service
    return svc.list_history()


@router.get("/leaderboard")
def get_leaderboard(request: Request) -> dict[str, object]:
    svc = request.app.state.velocity_rush_service
    return {"tracks": svc.get_leaderboard()}


@router.get("/achievements", response_model=list[AchievementItem])
def get_achievements(request: Request) -> list[AchievementItem]:
    svc = request.app.state.velocity_rush_service
    return svc.list_achievements()


@router.post("/rewards/claim", response_model=ProfileBundleResponse)
def claim_reward(
    payload: RewardClaimRequest, request: Request
) -> ProfileBundleResponse | JSONResponse:
    svc = request.app.state.velocity_rush_service
    try:
        return svc.claim_reward(payload)
    except RevisionConflictError as exc:
        return JSONResponse(
            status_code=status.HTTP_409_CONFLICT,
            content={
                "error": "revision_conflict",
                "detail": "Profile was updated elsewhere. Reload before claiming reward.",
                "expected_revision": exc.expected_revision,
                "current_revision": exc.current_revision,
            },
        )
    except VelocityRushValidationError as exc:
        return JSONResponse(
            status_code=status.HTTP_400_BAD_REQUEST,
            content={"error": "invalid_reward_claim", "detail": str(exc)},
        )


@router.get("/championships", response_model=list[ChampionshipRecord])
def list_championships(request: Request) -> list[ChampionshipRecord]:
    svc = request.app.state.velocity_rush_service
    return svc.list_championships()


@router.post(
    "/championships",
    response_model=ChampionshipRecord,
    status_code=status.HTTP_201_CREATED,
)
def create_championship(
    payload: ChampionshipCreateRequest, request: Request
) -> ChampionshipRecord | JSONResponse:
    svc = request.app.state.velocity_rush_service
    try:
        return svc.create_championship(payload)
    except VelocityRushValidationError as exc:
        return JSONResponse(
            status_code=status.HTTP_400_BAD_REQUEST,
            content={"error": "invalid_championship", "detail": str(exc)},
        )


@router.get("/championships/{championship_id}", response_model=ChampionshipRecord)
def get_championship(championship_id: str, request: Request) -> ChampionshipRecord:
    svc = request.app.state.velocity_rush_service
    return svc.get_championship(championship_id)


@router.patch("/championships/{championship_id}", response_model=ChampionshipRecord)
def update_championship(
    championship_id: str, payload: ChampionshipUpdateRequest, request: Request
) -> ChampionshipRecord | JSONResponse:
    svc = request.app.state.velocity_rush_service
    try:
        return svc.advance_championship(championship_id, payload)
    except RevisionConflictError as exc:
        return JSONResponse(
            status_code=status.HTTP_409_CONFLICT,
            content={
                "error": "revision_conflict",
                "detail": "Championship was updated elsewhere. Reload championship state.",
                "expected_revision": exc.expected_revision,
                "current_revision": exc.current_revision,
            },
        )
    except VelocityRushValidationError as exc:
        return JSONResponse(
            status_code=status.HTTP_400_BAD_REQUEST,
            content={"error": "invalid_championship_update", "detail": str(exc)},
        )
