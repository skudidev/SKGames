# Blockwood Game Center

A locally hosted, kid-friendly (ages 8–12) 3D gaming platform built with **Python (FastAPI + Uvicorn)** and **Vanilla JS + Three.js**. Designed to run privately on a home Wi-Fi/LAN with simple local login (`data/users.json`), per-user game scores (`data/user_scores.json`), zero external databases, zero ads, and zero external internet dependencies once installed.

---

## Features

- **Extensible Game Hub**: Displays all playable games with original local SVG artwork.
  - **Playable**: *Blockwood*, *Velocity Rush 3D*, *Puzzle Workshop*, *Sky Rally*, *Logic Lab*, *Island Adventure*, *Mini Sports Arena*, *Palace Runner*, *Neon Bay*
- **Blockwood — Build & Explore (3D Voxel Sandbox)**:
  - **Creative & Adventure Modes**: Unlimited building in Creative Mode, or gather blocks and craft recipes in Adventure Mode.
  - **Seeded Procedural Worlds**: Deterministic terrain with rolling hills, mountains, meadows, forests, deserts, snowy regions, lakes, rivers, trees, wildflowers, mushrooms, and rocks.
  - **Smooth Chunk Engine**: `16 × 80 × 16` chunk streaming, face-culled `BufferGeometry` meshes, per-vertex ambient occlusion, and 3D DDA voxel raycasting.
  - **25 Original Blocks + Crafting Workshop**: Grass, dirt, stone, sand, snow, water, oak & pine wood/leaves, planks, glass, bricks, cobblestone, clay, flowers, mushrooms, amber lanterns, stone bricks, craft tables, garden planters, timber pillars, roof tiles, and starlight blocks.
  - **Peaceful Environment**: Gradual day/night cycle (sun, moon, stars, or permanent daytime), hopping rabbits, fluttering butterflies, birds, turtles, and procedural Web Audio sound effects & gentle nature audio.
  - **Missions & Interactive Tutorial**: Optional creative missions with achievement badges and a 7-step beginner tutorial (with Skip and Replay).
- **Velocity Rush 3D (Original Local Arcade Racing Game)**:
  - **12 Original Procedural Vehicles** across 4 classes (Sports, Supercar, Off-Road, Electric) with distinct silhouettes and performance specs (`1–10`) that drive real arcade physics.
  - **3D Car Garage**: 360° orbit turntable showroom, paint swatches, metallic/gloss/pearl/matte finishes, racing stripes, decals, custom rims, and rear spoilers saved to the server.
  - **6 Original Closed-Loop Circuits**: *Neon City Circuit*, *Crystal Lake Circuit*, *Alpine Mountain Run*, *Golden Desert Rally*, *Tropical Island Speedway*, and *Snow Valley Challenge* with time-of-day and weather options.
  - **Intelligent AI Racers**: 1–9 AI opponents across 5 racing personalities and Easy/Normal/Hard difficulty with spline navigation, corner braking, overtaking, and ordered checkpoint/lap detection.
  - **Velocity Cup Championship & Progression**: 5-race championship tour, race history, achievements, and cosmetic rewards earned via racing points (zero real money or external assets).
  - **Original Synthesized Web Audio**: Speed/RPM-responsive engine audio, tire drift screech, environmental ambience, and original algorithmic arcade music.
  - **Full Ownership & Provenance**: Documented in `ASSET_PROVENANCE.md`, `THIRD_PARTY_NOTICES.md`, and `DEPENDENCY_SBOM.json`.
- **Reliable Local Server Persistence**:
  - Worlds saved on the host computer in `data/worlds/<world-id>/` (`world.json`, `chunks/<cx>_<cz>.json`, `backups/world.json.bak`).
  - Atomic writes, schema versioning, revision conflict protection (`409 Conflict`), 25-second autosave with offline retry queue, and JSON world export/import.

---

## Installation & Build

### Prerequisites
- **Python 3.11+**
- **Node.js 18+** (for building the Vite + Three.js frontend)

### 1. Install Python dependencies
```bash
pip install -r requirements.txt
```

### 2. Build the frontend bundle
```bash
cd frontend
npm install
npm run build
cd ..
```
This compiles the frontend directly into `backend/static/` so FastAPI serves everything from a single origin with zero CDN requests.

### 3. Start the server
```bash
python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000
```
Or use the convenience scripts:
- **Windows**: `scripts\start_windows.bat`
- **macOS / Linux**: `./scripts/start_mac_linux.sh`

At startup, the console prints your local URL (`http://localhost:8000`) and your home LAN URL (e.g. `http://192.168.1.201:8000`).

---

## Configuration

Copy `.env.example` to `.env` to customize settings:
- `BLOCKWOOD_HOST` (default `0.0.0.0`)
- `BLOCKWOOD_PORT` (default `8000`)
- `BLOCKWOOD_DATA_DIR` (default `./data/worlds`)
- `BLOCKWOOD_MAX_PAYLOAD_BYTES` (default `5242880`)
- `BLOCKWOOD_MAX_IMPORT_BYTES` (default `10485760`)

---

## Home Network (LAN) & Firewall Setup

### Finding your LAN IP manually
- **Windows**: Run `ipconfig` in Command Prompt and look for **IPv4 Address** under your Wi-Fi or Ethernet adapter.
- **macOS**: Open *System Settings → Network* or run `ipconfig getifaddr en0` in Terminal.
- **Linux**: Run `hostname -I` or `ip addr`.

### Allowing LAN access on Windows Firewall
1. When Windows prompts *"Allow Python to communicate on private networks?"*, choose **Private networks** (do **not** expose on Public networks).
2. Or manually open port `8000` for your Private profile only:
   - Open **Windows Defender Firewall with Advanced Security** → **Inbound Rules** → **New Rule…**
   - Select **Port** → **TCP** → Specific local ports: `8000`
   - Choose **Allow the connection** → check **Private** only → Name it `Blockwood Game Center`.

> **Privacy Note**: Login is intentionally disabled for kid-friendly family play. Anyone connected to your home Wi-Fi who opens the server URL can view and modify saved worlds. Keep this server strictly on your private home network (do not configure router port forwarding).

---

## Automated Tests

### Backend (`pytest`)
```bash
python -m pytest -v
```

### Frontend (`node:test`)
```bash
cd frontend
npm test
```

---

## Manual Browser Testing Checklist

1. **Game Center Homepage**: Open `http://localhost:8000` (and from another device using `http://<LAN-IP>:8000`). Verify all 9 game cards render as Playable, each Play button opens its route, and header server status shows online.
2. **World Creation & Management**: Click **Play Blockwood Now**, create a Creative world and an Adventure world, verify both appear in Saved Worlds and Recently Played. Test Rename, Export (`.json`), Import, and Delete.
3. **3D Gameplay**: Launch a world, click **Click to Start Playing**, verify mouse look, WASD movement, Shift sprint, Space jump, water swimming, block break (Left-Click), block place (Right-Click), hotbar keys `1–9`, Inventory (`E`), Crafting (`C`), Missions (`M`), Settings, and Tutorial Replay.
4. **Save Reliability**: Build a small structure, wait for Autosave (`Saved`) or click **Save World Now**, refresh the browser and restart the Python server—verify the structure, player position, and inventory remain intact.
5. **Conflict Detection**: Open the same world in two browser tabs, save in Tab 1, then save in Tab 2—verify Tab 2 shows the *World Updated Elsewhere* reload prompt rather than silently overwriting Tab 1.
6. **Velocity Rush 3D — Garage & Showroom**: Open **Velocity Rush 3D** from the homepage, enter **Car Garage**, rotate/zoom around multiple cars (e.g. *Falcon GT*, *Phantom V12*, *Mountain Beast*, *Electro Pulse*), customize paint/stripes/rims/spoiler, save, refresh the browser, and confirm customization persists.
7. **Velocity Rush 3D — Live Racing & AI**: Start a Quick Race on *Neon City Circuit* (3 laps default, 6 cars). Wait for `3, 2, 1, GO!`, drive with `W/A/S/D` or Arrow keys, drift with `Space`, cycle cameras with `C`, test track reset with `R`, test `Esc` pause + quit confirmation, and finish a 1-lap or 3-lap race to verify podium/results, race history, and Velocity Cup championship persistence across server restarts.
