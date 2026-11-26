/**
 * Puzzle Workshop — spatial sliding & bridge-gear puzzles for ages 8–12.
 * Original procedural art; local-only; no network.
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

const LEVELS = [
  {
    id: 1,
    name: "Workshop Starter",
    type: "slide",
    size: 3,
    // 0 = empty; tiles 1..8 form a picture path
    goal: [1, 2, 3, 4, 5, 6, 7, 8, 0],
    start: [1, 2, 3, 4, 0, 6, 7, 5, 8],
  },
  {
    id: 2,
    name: "Gear Shuffle",
    type: "slide",
    size: 3,
    goal: [1, 2, 3, 4, 5, 6, 7, 8, 0],
    start: [2, 8, 3, 1, 0, 4, 7, 6, 5],
  },
  {
    id: 3,
    name: "Bridge Bits",
    type: "bridge",
    cols: 6,
    rows: 4,
    // Place planks to connect start→goal; cells: . empty, S start, G goal, # wall, P pre-plank
    map: [
      "S.....",
      ".##.#.",
      "....#.",
      "..P..G",
    ],
    plankBudget: 6,
  },
  {
    id: 4,
    name: "Big Bench",
    type: "slide",
    size: 4,
    goal: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0],
    start: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 0, 11, 13, 14, 15, 12],
  },
  {
    id: 5,
    name: "Canyon Crossing",
    type: "bridge",
    cols: 7,
    rows: 5,
    map: [
      "S......",
      ".###.#.",
      "...#...",
      ".#...#.",
      "..P...G",
    ],
    plankBudget: 8,
  },
  {
    id: 6,
    name: "Master Inventor",
    type: "slide",
    size: 4,
    goal: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0],
    start: [5, 1, 2, 4, 9, 6, 3, 8, 13, 10, 7, 11, 14, 15, 12, 0],
  },
];

const TILE_COLORS = [
  "#f59e0b", "#fbbf24", "#f97316", "#ea580c",
  "#d97706", "#b45309", "#fcd34d", "#fb923c",
  "#fdba74", "#fde68a", "#c2410c", "#92400e",
  "#78350f", "#a16207", "#ca8a04",
];

export async function mountPuzzleWorkshopGame({ container, onExitToHome }) {
  const root = createGameRoot(container, "pw-root");
  root.style.background = "linear-gradient(160deg, #fff7ed 0%, #fed7aa 40%, #fdba74 100%)";

  const canvas = document.createElement("canvas");
  canvas.className = "skg-canvas";
  root.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  const hud = createHud(root);
  let levelIndex = 0;
  let board = [];
  let bridgePlaced = new Set();
  let planksLeft = 0;
  let moves = 0;
  let stars = 0;
  let running = true;
  let won = false;
  let pointer = null;

  const level = () => LEVELS[levelIndex];

  function syncHud() {
    setTopBar(hud, {
      title: `🧩 ${level().name}`,
      scoreText: `Moves ${moves} · Stars ${stars}`,
      onHome: () => {
        cleanup();
        onExitToHome();
      },
      onMenu: openMenu,
    });
    updateScorePill(hud, `Moves ${moves} · Stars ${stars}`);
  }

  function loadLevel(i) {
    levelIndex = Math.max(0, Math.min(LEVELS.length - 1, i));
    const L = level();
    moves = 0;
    won = false;
    bridgePlaced = new Set();
    if (L.type === "slide") {
      board = [...L.start];
    } else {
      planksLeft = L.plankBudget;
      for (let r = 0; r < L.rows; r++) {
        for (let c = 0; c < L.cols; c++) {
          if (L.map[r][c] === "P") bridgePlaced.add(`${c},${r}`);
        }
      }
    }
    closeOverlay(root);
    syncHud();
  }

  function openMenu() {
    const cards = LEVELS.map(
      (L, i) =>
        `<button class="skg-level-card ${i === levelIndex ? "active" : ""}" data-lv="${i}">
          ${L.id}. ${L.name}
        </button>`
    ).join("");
    showOverlay(root, {
      title: "Puzzle Workshop",
      bodyHtml: `
        <p>Slide wooden tiles into place, or lay bright planks to bridge the workshop floor. Ages 8–12 friendly!</p>
        <div class="skg-level-grid">${cards}</div>
      `,
      buttons: [
        { label: "Continue", className: "skg-btn-amber", onClick: () => {} },
        {
          label: "Reset Level",
          className: "skg-btn-ghost",
          onClick: () => loadLevel(levelIndex),
        },
        {
          label: "Back to Game Center",
          className: "skg-btn-ghost",
          onClick: () => {
            cleanup();
            onExitToHome();
          },
        },
      ],
    });
    root.querySelectorAll("[data-lv]").forEach((btn) => {
      btn.addEventListener("click", () => loadLevel(Number(btn.dataset.lv)));
    });
  }

  function slideEmpty() {
    return board.indexOf(0);
  }

  function trySlide(fromIdx) {
    const L = level();
    if (L.type !== "slide" || won) return;
    const empty = slideEmpty();
    const size = L.size;
    const fr = Math.floor(fromIdx / size);
    const fc = fromIdx % size;
    const er = Math.floor(empty / size);
    const ec = empty % size;
    if (Math.abs(fr - er) + Math.abs(fc - ec) !== 1) return;
    board[empty] = board[fromIdx];
    board[fromIdx] = 0;
    moves++;
    syncHud();
    if (board.every((v, i) => v === L.goal[i])) onWin();
  }

  function cellAt(x, y) {
    const L = level();
    const pad = 24;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (L.type === "slide") {
      const size = L.size;
      const side = Math.min(w, h) * 0.72;
      const ox = (w - side) / 2;
      const oy = (h - side) / 2 + 20;
      const cell = side / size;
      const c = Math.floor((x - ox) / cell);
      const r = Math.floor((y - oy) / cell);
      if (c < 0 || r < 0 || c >= size || r >= size) return null;
      return r * size + c;
    }
    const cellW = Math.min((w - pad * 2) / L.cols, (h - 120) / L.rows);
    const ox = (w - cellW * L.cols) / 2;
    const oy = (h - cellW * L.rows) / 2 + 10;
    const c = Math.floor((x - ox) / cellW);
    const r = Math.floor((y - oy) / cellW);
    if (c < 0 || r < 0 || c >= L.cols || r >= L.rows) return null;
    return { c, r };
  }

  function togglePlank(c, r) {
    const L = level();
    if (L.type !== "bridge" || won) return;
    const ch = L.map[r][c];
    if (ch === "#" || ch === "S" || ch === "G" || ch === "P") return;
    const key = `${c},${r}`;
    if (bridgePlaced.has(key)) {
      bridgePlaced.delete(key);
      planksLeft++;
      moves++;
    } else if (planksLeft > 0) {
      bridgePlaced.add(key);
      planksLeft--;
      moves++;
    } else {
      showToast(root, "No planks left — remove one first!");
      return;
    }
    syncHud();
    if (bridgeConnected()) onWin();
  }

  function bridgeConnected() {
    const L = level();
    let start = null;
    const walkable = (c, r) => {
      if (c < 0 || r < 0 || c >= L.cols || r >= L.rows) return false;
      const ch = L.map[r][c];
      if (ch === "#") return false;
      if (ch === "S" || ch === "G" || ch === "P") return true;
      return bridgePlaced.has(`${c},${r}`);
    };
    for (let r = 0; r < L.rows; r++) {
      for (let c = 0; c < L.cols; c++) {
        if (L.map[r][c] === "S") start = [c, r];
      }
    }
    const q = [start];
    const seen = new Set([`${start[0]},${start[1]}`]);
    while (q.length) {
      const [c, r] = q.shift();
      if (L.map[r][c] === "G") return true;
      for (const [dc, dr] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const nc = c + dc;
        const nr = r + dr;
        const k = `${nc},${nr}`;
        if (!seen.has(k) && walkable(nc, nr)) {
          seen.add(k);
          q.push([nc, nr]);
        }
      }
    }
    return false;
  }

  function onWin() {
    won = true;
    const earned = Math.max(1, 3 - Math.floor(moves / 12));
    stars += earned;
    saveGameScores("puzzle-workshop", { stars });
    syncHud();
    showOverlay(root, {
      title: "Puzzle Solved!",
      bodyHtml: `<p>You fixed the contraption in <strong>${moves}</strong> moves and earned <strong>${earned}</strong> star${earned > 1 ? "s" : ""}.</p>`,
      buttons: [
        {
          label: levelIndex < LEVELS.length - 1 ? "Next Puzzle" : "Play Again",
          className: "skg-btn-amber",
          onClick: () =>
            loadLevel(levelIndex < LEVELS.length - 1 ? levelIndex + 1 : 0),
        },
        { label: "Level Select", className: "skg-btn-ghost", onClick: openMenu },
      ],
    });
  }

  function drawWoodPanel(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.strokeStyle = "rgba(120,53,15,0.35)";
    ctx.lineWidth = 3;
    roundRect(x, y, w, h, 10);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.25)";
    ctx.beginPath();
    ctx.moveTo(x + 8, y + h * 0.3);
    ctx.lineTo(x + w - 8, y + h * 0.3);
    ctx.stroke();
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function draw() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // workshop floor pattern
    ctx.fillStyle = "rgba(180,83,9,0.08)";
    for (let i = 0; i < 20; i++) {
      ctx.fillRect((i * 97) % w, (i * 63) % h, 40, 8);
    }

    const L = level();
    if (L.type === "slide") {
      const size = L.size;
      const side = Math.min(w, h) * 0.72;
      const ox = (w - side) / 2;
      const oy = (h - side) / 2 + 20;
      const cell = side / size;
      ctx.fillStyle = "rgba(120,53,15,0.25)";
      roundRect(ox - 8, oy - 8, side + 16, side + 16, 16);
      ctx.fill();
      for (let i = 0; i < board.length; i++) {
        const v = board[i];
        if (!v) continue;
        const r = Math.floor(i / size);
        const c = i % size;
        const x = ox + c * cell + 4;
        const y = oy + r * cell + 4;
        drawWoodPanel(x, y, cell - 8, cell - 8, TILE_COLORS[(v - 1) % TILE_COLORS.length]);
        ctx.fillStyle = "#fff";
        ctx.font = `900 ${Math.floor(cell * 0.35)}px Nunito,Segoe UI,sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(v), x + (cell - 8) / 2, y + (cell - 8) / 2);
      }
      ctx.fillStyle = "#78350f";
      ctx.font = "800 16px Nunito,sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Tap a tile next to the empty slot", w / 2, oy + side + 36);
    } else {
      const cellW = Math.min((w - 48) / L.cols, (h - 140) / L.rows);
      const ox = (w - cellW * L.cols) / 2;
      const oy = (h - cellW * L.rows) / 2 + 10;
      ctx.fillStyle = "#78350f";
      ctx.font = "800 16px Nunito,sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`Planks left: ${planksLeft}`, w / 2, oy - 18);
      for (let r = 0; r < L.rows; r++) {
        for (let c = 0; c < L.cols; c++) {
          const x = ox + c * cellW;
          const y = oy + r * cellW;
          const ch = L.map[r][c];
          const key = `${c},${r}`;
          if (ch === "#") {
            ctx.fillStyle = "#44403c";
            roundRect(x + 2, y + 2, cellW - 4, cellW - 4, 8);
            ctx.fill();
          } else {
            ctx.fillStyle = "rgba(255,255,255,0.35)";
            roundRect(x + 2, y + 2, cellW - 4, cellW - 4, 8);
            ctx.fill();
          }
          if (bridgePlaced.has(key) || ch === "P") {
            drawWoodPanel(x + 6, y + 6, cellW - 12, cellW - 12, "#d97706");
          }
          if (ch === "S") {
            ctx.fillStyle = "#16a34a";
            ctx.beginPath();
            ctx.arc(x + cellW / 2, y + cellW / 2, cellW * 0.22, 0, Math.PI * 2);
            ctx.fill();
          }
          if (ch === "G") {
            ctx.fillStyle = "#2563eb";
            ctx.beginPath();
            ctx.arc(x + cellW / 2, y + cellW / 2, cellW * 0.22, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
    if (running) requestAnimationFrame(draw);
  }

  function clientXY(e) {
    if (e.touches && e.touches[0]) {
      return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
    return { x: e.clientX, y: e.clientY };
  }

  function onPointer(e) {
    if (root.querySelector(".skg-overlay")) return;
    e.preventDefault();
    const { x, y } = clientXY(e);
    const hit = cellAt(x, y);
    if (hit == null) return;
    if (level().type === "slide") trySlide(hit);
    else togglePlank(hit.c, hit.r);
  }

  canvas.addEventListener("pointerdown", onPointer);
  window.addEventListener("keydown", onKey);

  function onKey(e) {
    if (level().type !== "slide" || won) return;
    const size = level().size;
    const empty = slideEmpty();
    const r = Math.floor(empty / size);
    const c = empty % size;
    let from = null;
    if (e.key === "ArrowUp" && r < size - 1) from = empty + size;
    if (e.key === "ArrowDown" && r > 0) from = empty - size;
    if (e.key === "ArrowLeft" && c < size - 1) from = empty + 1;
    if (e.key === "ArrowRight" && c > 0) from = empty - 1;
    if (from != null) trySlide(from);
  }

  function cleanup() {
    running = false;
    canvas.removeEventListener("pointerdown", onPointer);
    window.removeEventListener("keydown", onKey);
    root.remove();
  }

  const saved = await loadGameScores("puzzle-workshop");
  stars = Number(saved.stars || 0);
  loadLevel(0);
  openMenu();
  requestAnimationFrame(draw);
  return cleanup;
}
