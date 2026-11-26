# Blockwood Game Center — Implementation Plan

## 1. Architecture Overview

Blockwood Game Center is a self-contained, local-network gaming platform designed for children aged 8–12.
It runs entirely on a single host machine on the home LAN using Python 3.11+ (FastAPI + Uvicorn) and serves a Vite-bundled Vanilla JavaScript + Three.js frontend from the same origin with zero external runtime dependencies.

### Key Architectural Decisions

1. **Zero-Database Filesystem Persistence**:
   - Worlds are stored in `data/worlds/<world-id>/` with `world.json`, `chunks/<cx>_<cz>.json`, and `backups/world.json.bak`.
   - All writes use atomic temporary-file + `fsync` + `os.replace`.
   - Optimistic concurrency via monotonic `revision` integers prevents silent overwrites across LAN devices.
   - Only modified voxel blocks (deltas against deterministic seeded terrain) are persisted in chunk files.

2. **Extensible Game Registry**:
   - `backend/services/game_registry.py` manages registered games via structured definitions.
   - Playable games launch into dedicated frontend routes; Coming Soon games present friendly preview cards without broken routes.

3. **High-Performance Voxel Engine (Three.js)**:
   - Deterministic 2D/3D noise driven by integer world seeds generates rolling hills, mountains, grasslands, forests, deserts, snow regions, lakes, rivers, trees, flowers, mushrooms, and rocks.
   - Chunks are `16 × 80 × 16` blocks, dynamically loaded/unloaded around the player.
   - Each chunk builds indexed, face-culled `BufferGeometry` meshes (solid + translucent passes) with per-vertex ambient occlusion and a locally generated canvas texture atlas—yielding 1–2 draw calls per chunk and smooth 60 FPS rendering.
   - Fast 3D DDA voxel raycasting provides exact block selection and face-normal placement.
   - Non-hostile procedural animals (rabbits, birds, butterflies, turtles) and Web Audio API procedural sound effects run locally without external assets.

4. **Frontend Serving & Build**:
   - Vite bundles `frontend/` directly into `backend/static/` so FastAPI serves both the API (`/api/v1/*`) and static assets from a single origin (`http://<LAN-IP>:8000`).

---

## 2. Implementation Phases

- **Phase 1 — Foundation**: Project layout, Python dependencies, FastAPI app, LAN IP detection banner, extensible game registry, Game Center homepage with all 8 games, Coming Soon previews.
- **Phase 2 — World Management & Persistence**: Atomic filesystem storage, world CRUD, schema versioning/migrations, revision conflict detection, chunk delta persistence, export/import, and comprehensive pytest suite.
- **Phase 3 — Playable Voxel Engine**: Procedural texture atlas, seeded biome/terrain generator, face-culled chunk mesher with AO, FPS camera & PointerLock, AABB collision & water physics, DDA raycasting, 9-slot hotbar & 27-slot inventory (Creative + Adventure modes).
- **Phase 4 — Gameplay Features**: Crafting station, 22+ original block types, day/night sky/sun/moon/stars cycle, peaceful animals & wind/water animations, Web Audio procedural SFX & ambient audio, missions/achievements, interactive tutorial, settings menu.
- **Phase 5 — Save Integration & Reliability**: 25s autosave, offline retry queue, manual save, save status HUD, 409 conflict reload workflow, server-restart durability verification.
- **Phase 6 — Quality, Testing & Polish**: Frontend unit tests for terrain/blocks/inventory/serialization, browser E2E verification, graphics quality tiers, README, Windows & macOS/Linux startup scripts, and manual QA checklist.
