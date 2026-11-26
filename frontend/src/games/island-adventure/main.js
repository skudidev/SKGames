/**
 * Island Adventure — sail coves, collect shells, find map pieces.
 */
import {
  createGameRoot,
  createHud,
  setTopBar,
  updateScorePill,
  showOverlay,
  closeOverlay,
  showToast,
} from "../shared/gameShell.js";
import { loadGameScores, saveGameScores } from "../../services/userScores.js";

const TILE = {
  WATER: 0,
  SAND: 1,
  GRASS: 2,
  TREE: 3,
  ROCK: 4,
  DOCK: 5,
};

function makeIsland(seed = 1) {
  const w = 28;
  const h = 20;
  const map = [];
  const rng = mulberry(seed);
  for (let y = 0; y < h; y++) {
    const row = [];
    for (let x = 0; x < w; x++) {
      const cx = x - w / 2;
      const cy = y - h / 2;
      const d = Math.sqrt(cx * cx * 0.7 + cy * cy) + (rng() - 0.5) * 1.8;
      if (d > 9.5) row.push(TILE.WATER);
      else if (d > 8) row.push(TILE.SAND);
      else if (rng() > 0.88) row.push(TILE.TREE);
      else if (rng() > 0.95) row.push(TILE.ROCK);
      else row.push(TILE.GRASS);
    }
    map.push(row);
  }
  // dock
  map[h - 4][Math.floor(w / 2)] = TILE.DOCK;
  map[h - 3][Math.floor(w / 2)] = TILE.DOCK;
  map[h - 2][Math.floor(w / 2)] = TILE.SAND;
  return { w, h, map };
}

function mulberry(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export async function mountIslandAdventureGame({ container, onExitToHome }) {
  const root = createGameRoot(container, "ia-root");
  root.style.background = "#0e7490";

  const canvas = document.createElement("canvas");
  canvas.className = "skg-canvas";
  root.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const hud = createHud(root);

  let world = makeIsland(7);
  let player = { x: world.w / 2, y: world.h - 3.5, facing: 0 };
  let shells = [];
  let maps = [];
  let collected = { shells: 0, maps: 0 };
  let score = 0;
  let keys = Object.create(null);
  let running = true;
  let raftBuilt = false;
  let camera = { x: 0, y: 0 };
  let message = "Explore the island! Collect 8 shells & 3 map pieces.";

  function scatterCollectibles() {
    shells = [];
    maps = [];
    const rng = mulberry(42);
    while (shells.length < 10) {
      const x = 2 + Math.floor(rng() * (world.w - 4));
      const y = 2 + Math.floor(rng() * (world.h - 5));
      const t = world.map[y][x];
      if (t === TILE.SAND || t === TILE.GRASS) shells.push({ x: x + 0.5, y: y + 0.5, got: false });
    }
    while (maps.length < 3) {
      const x = 3 + Math.floor(rng() * (world.w - 6));
      const y = 2 + Math.floor(rng() * (world.h - 6));
      if (world.map[y][x] === TILE.GRASS) maps.push({ x: x + 0.5, y: y + 0.5, got: false });
    }
  }

  function syncHud() {
    setTopBar(hud, {
      title: "🏝️ Island Adventure",
      scoreText: `🐚 ${collected.shells}/8 · 🗺️ ${collected.maps}/3 · ${score}`,
      onHome: () => {
        cleanup();
        onExitToHome();
      },
      onMenu: openMenu,
    });
    updateScorePill(hud, `🐚 ${collected.shells} · 🗺️ ${collected.maps} · Score ${score}`);
  }

  function openMenu() {
    showOverlay(root, {
      title: "Island Adventure",
      bodyHtml: `<p>${message}</p><p>Move with WASD / arrows or on-screen stick. Gather seashells and map pieces, then build a raft at the dock.</p>`,
      buttons: [
        { label: "Sail On", className: "skg-btn-primary", onClick: () => {} },
        {
          label: "Restart Island",
          className: "skg-btn-ghost",
          onClick: () => restart(),
        },
        {
          label: "Game Center",
          className: "skg-btn-ghost",
          onClick: () => {
            cleanup();
            onExitToHome();
          },
        },
      ],
    });
  }

  function restart() {
    world = makeIsland(7 + Math.floor(Math.random() * 20));
    player = { x: world.w / 2, y: world.h - 3.5, facing: 0 };
    collected = { shells: 0, maps: 0 };
    raftBuilt = false;
    message = "Explore the island! Collect 8 shells & 3 map pieces.";
    scatterCollectibles();
    closeOverlay(root);
    syncHud();
  }

  function walkable(x, y) {
    const tx = Math.floor(x);
    const ty = Math.floor(y);
    if (tx < 0 || ty < 0 || tx >= world.w || ty >= world.h) return false;
    const t = world.map[ty][tx];
    if (t === TILE.WATER) return raftBuilt;
    return t !== TILE.TREE && t !== TILE.ROCK;
  }

  function tryBuildRaft() {
    const tx = Math.floor(player.x);
    const ty = Math.floor(player.y);
    if (world.map[ty]?.[tx] !== TILE.DOCK) {
      showToast(root, "Visit the wooden dock to build your raft.");
      return;
    }
    if (collected.shells < 8 || collected.maps < 3) {
      showToast(root, "Need 8 shells and 3 map pieces first!");
      return;
    }
    raftBuilt = true;
    score += 100;
    saveGameScores("island-adventure", { score });
    message = "Raft ready! Sail the shallow waters around the cove.";
    showOverlay(root, {
      title: "Raft Built!",
      bodyHtml: `<p>You crafted a driftwood raft. Explore the shoreline waters and enjoy your island!</p>`,
      buttons: [
        { label: "Keep Exploring", className: "skg-btn-primary", onClick: () => {} },
        {
          label: "New Island",
          className: "skg-btn-ghost",
          onClick: () => restart(),
        },
      ],
    });
    syncHud();
  }

  // touch stick
  const stick = document.createElement("div");
  stick.style.cssText =
    "position:fixed;left:24px;bottom:24px;width:110px;height:110px;border-radius:50%;background:rgba(255,255,255,0.2);border:2px solid rgba(255,255,255,0.35);z-index:30;touch-action:none;";
  const knob = document.createElement("div");
  knob.style.cssText =
    "position:absolute;left:35px;top:35px;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,0.7);";
  stick.appendChild(knob);
  root.appendChild(stick);
  let stickVec = { x: 0, y: 0 };

  const craftBtn = document.createElement("button");
  craftBtn.className = "skg-btn skg-btn-amber";
  craftBtn.textContent = "Build Raft";
  craftBtn.style.cssText = "position:fixed;right:18px;bottom:24px;z-index:30;";
  craftBtn.onclick = tryBuildRaft;
  root.appendChild(craftBtn);

  function onStick(e) {
    const rect = stick.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const px = (e.touches ? e.touches[0].clientX : e.clientX) - cx;
    const py = (e.touches ? e.touches[0].clientY : e.clientY) - cy;
    const len = Math.hypot(px, py) || 1;
    const max = 32;
    const nx = (px / len) * Math.min(len, max);
    const ny = (py / len) * Math.min(len, max);
    stickVec = { x: nx / max, y: ny / max };
    knob.style.left = `${35 + nx}px`;
    knob.style.top = `${35 + ny}px`;
  }
  stick.addEventListener("pointerdown", (e) => {
    stick.setPointerCapture(e.pointerId);
    onStick(e);
  });
  stick.addEventListener("pointermove", (e) => {
    if (e.buttons || e.pressure) onStick(e);
  });
  stick.addEventListener("pointerup", () => {
    stickVec = { x: 0, y: 0 };
    knob.style.left = "35px";
    knob.style.top = "35px";
  });

  function update(dt) {
    let mx = 0;
    let my = 0;
    if (keys["ArrowLeft"] || keys["a"] || keys["A"]) mx -= 1;
    if (keys["ArrowRight"] || keys["d"] || keys["D"]) mx += 1;
    if (keys["ArrowUp"] || keys["w"] || keys["W"]) my -= 1;
    if (keys["ArrowDown"] || keys["s"] || keys["S"]) my += 1;
    mx += stickVec.x;
    my += stickVec.y;
    const len = Math.hypot(mx, my);
    if (len > 1) {
      mx /= len;
      my /= len;
    }
    const speed = 3.2 * dt;
    const nx = player.x + mx * speed;
    const ny = player.y + my * speed;
    if (walkable(nx, player.y)) player.x = nx;
    if (walkable(player.x, ny)) player.y = ny;
    if (mx || my) player.facing = Math.atan2(my, mx);

    for (const s of shells) {
      if (!s.got && Math.hypot(player.x - s.x, player.y - s.y) < 0.55) {
        s.got = true;
        collected.shells++;
        score += 10;
        saveGameScores("island-adventure", { score });
        showToast(root, "Seashell!");
        syncHud();
      }
    }
    for (const m of maps) {
      if (!m.got && Math.hypot(player.x - m.x, player.y - m.y) < 0.55) {
        m.got = true;
        collected.maps++;
        score += 30;
        saveGameScores("island-adventure", { score });
        showToast(root, "Map piece found!");
        syncHud();
      }
    }

    camera.x += (player.x - camera.x) * 0.12;
    camera.y += (player.y - camera.y) * 0.12;
  }

  let last = performance.now();
  function draw(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!root.querySelector(".skg-overlay")) update(dt);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth;
    const H = window.innerHeight;
    if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#0284c7";
    ctx.fillRect(0, 0, W, H);

    const ts = Math.min(W, H) / 12;
    const ox = W / 2 - camera.x * ts;
    const oy = H / 2 - camera.y * ts;

    for (let y = 0; y < world.h; y++) {
      for (let x = 0; x < world.w; x++) {
        const t = world.map[y][x];
        const px = ox + x * ts;
        const py = oy + y * ts;
        if (t === TILE.WATER) ctx.fillStyle = raftBuilt ? "#38bdf8" : "#0369a1";
        else if (t === TILE.SAND) ctx.fillStyle = "#fde68a";
        else if (t === TILE.GRASS) ctx.fillStyle = "#4ade80";
        else if (t === TILE.TREE) ctx.fillStyle = "#15803d";
        else if (t === TILE.ROCK) ctx.fillStyle = "#78716c";
        else if (t === TILE.DOCK) ctx.fillStyle = "#a16207";
        ctx.fillRect(px, py, ts + 1, ts + 1);
        if (t === TILE.TREE) {
          ctx.fillStyle = "#166534";
          ctx.beginPath();
          ctx.arc(px + ts / 2, py + ts / 2, ts * 0.28, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    for (const s of shells) {
      if (s.got) continue;
      ctx.fillStyle = "#fb7185";
      ctx.beginPath();
      ctx.arc(ox + s.x * ts, oy + s.y * ts, ts * 0.18, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const m of maps) {
      if (m.got) continue;
      ctx.fillStyle = "#fef3c7";
      ctx.fillRect(ox + m.x * ts - ts * 0.15, oy + m.y * ts - ts * 0.2, ts * 0.3, ts * 0.4);
      ctx.strokeStyle = "#b45309";
      ctx.strokeRect(ox + m.x * ts - ts * 0.15, oy + m.y * ts - ts * 0.2, ts * 0.3, ts * 0.4);
    }

    // player
    const ppx = ox + player.x * ts;
    const ppy = oy + player.y * ts;
    ctx.fillStyle = "#0f766e";
    ctx.beginPath();
    ctx.arc(ppx, ppy, ts * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(
      ppx + Math.cos(player.facing) * ts * 0.12,
      ppy + Math.sin(player.facing) * ts * 0.12,
      ts * 0.08,
      0,
      Math.PI * 2
    );
    ctx.fill();

    ctx.fillStyle = "rgba(15,23,42,0.65)";
    ctx.fillRect(W / 2 - 180, 64, 360, 36);
    ctx.fillStyle = "#fff";
    ctx.font = "700 13px Nunito,sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(message, W / 2, 88);

    if (running) requestAnimationFrame(draw);
  }

  function onKeyDown(e) {
    keys[e.key] = true;
    if (e.key === "e" || e.key === "E") tryBuildRaft();
  }
  function onKeyUp(e) {
    keys[e.key] = false;
  }
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);

  function cleanup() {
    running = false;
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("keyup", onKeyUp);
    root.remove();
  }

  const saved = await loadGameScores("island-adventure");
  score = Number(saved.score || 0);
  scatterCollectibles();
  syncHud();
  openMenu();
  requestAnimationFrame(draw);
  return cleanup;
}
