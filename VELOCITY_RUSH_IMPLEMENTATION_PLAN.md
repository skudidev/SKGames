# Velocity Rush 3D — Implementation Plan

## 1. Existing Blockwood Game Center Architecture Summary

After inspecting the existing repository:
- **Backend (`backend/`)**:
  - `backend/main.py`: FastAPI entry point (`create_app`) with payload size middleware, consistent JSON error handlers (`400`, `404`, `409`, `413`, `500`), static SPA serving from `backend/static/`, and LAN IP banner on `0.0.0.0:8000`.
  - `backend/config.py`: Centralized environment-driven `AppConfig`. Will be extended with `velocity_rush_dir` (`./data/velocity-rush`) derived cleanly alongside `data_dir` (`./data/worlds`).
  - `backend/services/game_registry.py`: Extensible `GameRegistry` listing all games on `/api/v1/games`. We will register `velocity-rush` (`status="playable"`, `route="/games/velocity-rush"`).
  - `backend/services/storage_service.py`: Reusable atomic JSON write (`tempfile.mkstemp` + `fsync` + `os.replace`), backup handling, safe JSON parsing with backup fallback, and path traversal protection. We will reuse this exact atomic persistence pattern for `data/velocity-rush/`.
- **Frontend (`frontend/`)**:
  - `frontend/src/main.js`: Lightweight SPA router handling `/` and `/games/blockwood*`. We will add `/games/velocity-rush` mounting `mountVelocityRushGame(...)` cleanly with full disposal on route exit.
  - `frontend/src/components/illustrations.js`: Original local SVG artwork generator; we will add a bespoke `velocity-rush` illustration.
  - `frontend/src/services/api.js`: Same-origin REST client; we will add `/api/v1/velocity-rush/*` methods.
  - Bundled with **Vite 6.4.6** + **Three.js 0.170.0** into `backend/static/` with zero external runtime URLs or CDNs.

---

## 2. Proprietary Asset & Technical Architecture

### Original Procedural 3D Vehicles (`frontend/src/games/velocity-rush/vehicles/`)
- **12 Distinct Fictional Vehicles** across 4 classes (`sports`, `supercar`, `offroad`, `electric`), each built by dedicated silhouette profiles in `VehicleModel.js` / `VehicleFactory.js` using `THREE.ExtrudeGeometry` side profiles, sculpted hoods, cabins, glass canopies, front/rear bumpers, recessed grilles, headlights/taillights, side mirrors, wheel arches, custom multi-spoke rims, tires, spoilers, and dual/quad/diffuser exhausts:
  - Sports: `falcon-gt`, `thunder-x`, `velocity-r`, `aero-sprint`
  - Supercar: `phantom-v12`, `storm-racer`, `lightning-zx`, `eclipse-gt`
  - Off-road: `mountain-beast`, `desert-runner`
  - Electric: `electro-pulse`, `neon-bolt`
- Physics specs (`1–10` scale for top speed, acceleration, steering, braking, grip, drift, weight) directly drive acceleration curves, top speed, turn rate, lateral grip, and drift slip factors.

### Reusable Closed-Loop Spline Track Engine (`frontend/src/games/velocity-rush/tracks/`)
- Uses `THREE.CatmullRomCurve3(..., true, "catmullrom", 0.5)` over curated control points with per-point elevation and banking/width support.
- `TrackValidator.js` programmatically verifies loop closure, non-zero length, minimum clearance/curvature, ordered checkpoints, and valid finish-line normal.
- `TrackBuilder.js` generates continuous ribbon road meshes, curbing/shoulders, procedural asphalt/dirt/snow canvas textures, lane & start-grid markings, checkered finish arch, guardrails, and checkpoint gates.
- `TrackCollision.js` computes fast closest-point-on-track queries via spatial/segment lookup for surface type detection (`asphalt`, `wet`, `sand`, `snow`, `offroad`), barrier bounce-back, and `R`-key track recovery.

### Six Distinct Procedural Environments (`frontend/src/games/velocity-rush/environments/`)
1. **Neon City Circuit**: Skyscrapers, glass towers, elevated bridges, streetlights, neon arches, urban skyline.
2. **Alpine Mountain Run**: Layered mountain peaks, pine forests (`InstancedMesh`), rock formations, mountain bridges, tunnel archways.
3. **Crystal Lake Circuit**: Shimmering lake water plane, waterfront roads, stone/timber bridges, lakeside cottages, green hills.
4. **Golden Desert Rally**: Rolling sand dunes, red canyon rock formations, desert cacti/scrub, warm sunset lighting.
5. **Tropical Island Speedway**: Turquoise ocean water, sandy beaches, swaying palm trees, island bridges, coastal straightaways.
6. **Snow Valley Challenge**: Snow-covered peaks, frozen lake surface, snow-dusted pines, winter village cabins, snowfall particles.

### Arcade Physics, AI & Racing System
- Fixed-step physics (`60 Hz` accumulator) with surface grip modifiers, easy-to-control Spacebar drifting with wheel smoke/dust particles, non-violent car-to-car elastic bumper response, and suspension pitch/roll body lean.
- AI racers (9 named personalities across 5 driving archetypes) follow spline look-ahead racing lines, brake smoothly before sharp curvature, overtake slower traffic via lateral lane offsets, and obey Easy / Normal / Hard fairness parameters.
- Ordered checkpoint + directional finish-line lap state machine prevents wrong-way or shortcut lap counts.

### Persistence (`data/velocity-rush/`)
- `profile.json` (shared local profile, revision number, selected car, settings, rewards/points, unlocked cosmetics, best laps)
- `garage.json` (per-car customizations: paint, finish, stripe, rim style/color, decal, spoiler)
- `achievements.json`
- `race-history/race-<id>.json`
- `championships/championship-<id>.json`
- `backups/` (`.bak` atomic snapshots)

---

## 3. Phased Execution Plan

1. **Docs & Dependency Audit**: `VELOCITY_RUSH_IMPLEMENTATION_PLAN.md`, `ASSET_PROVENANCE.md`, `THIRD_PARTY_NOTICES.md`, `DEPENDENCY_SBOM.json`.
2. **Phase 1 — Backend & Registry**: Register `velocity-rush`, models, storage/persistence services, `/api/v1/velocity-rush/*` API endpoints, backend unit tests.
3. **Phase 1–2 — Main Menu, 12 Procedural Cars & 3D Garage**: Route integration, animated 3D main menu backdrop, 12 distinct procedural vehicles, 360° orbit showroom, live customization & server save.
4. **Phase 3–4 — Track Engine, Neon City Circuit & Arcade Driving Physics**: Spline track builder, validation, Neon City scenery, fixed-step arcade physics, chase & hood cameras, keyboard controls.
5. **Phase 5–6 — AI Competition & Complete Racing Flow**: AI navigation/overtaking/personalities, Race Configuration (3 laps default, 2–10 cars, difficulty, weather/time), Countdown, HUD + Minimap, Pause menu, Results & Podium.
6. **Phase 7 — Remaining 5 Environments**: Alpine Mountain, Crystal Lake, Golden Desert, Tropical Island, Snow Valley, all validated as closed circuits.
7. **Phase 8 — Progression & Velocity Cup Championship**: Points, cosmetics unlocking, 10 achievements, race history, multi-race Velocity Cup persistence.
8. **Phase 9 — Audio, VFX, Weather & Optimization**: Web Audio engine RPM synthesis, environment ambience, original procedural music, particles, graphics profiles (Low/Med/High + FPS meter).
9. **Phase 10 — Testing & Verification**: Pytest suite, Node gameplay unit tests, Vite build, live browser gameplay verification, and documentation.
