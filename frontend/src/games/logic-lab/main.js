/**
 * Logic Lab — pattern mazes & coding-tile robot paths for ages 8–12.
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

const CMDS = ["↑", "→", "↓", "←"];
const DIR = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
];

const LEVELS = [
  {
    id: 1,
    name: "Straight Shot",
    cols: 5,
    rows: 5,
    map: ["S....", ".....", ".....", ".....", "....G"],
    maxCmds: 8,
  },
  {
    id: 2,
    name: "Corner Turn",
    cols: 5,
    rows: 5,
    map: ["S....", ".###.", ".....", ".###.", "....G"],
    maxCmds: 10,
  },
  {
    id: 3,
    name: "Star Collect",
    cols: 6,
    rows: 5,
    map: ["S.*...", ".#.#.#", "..*...", ".#.#.#", "....*G"],
    maxCmds: 16,
    needStars: 3,
  },
  {
    id: 4,
    name: "Zigzag Bot",
    cols: 6,
    rows: 6,
    map: ["S.....", ".####.", "....#.", ".#....", ".####.", "....*G"],
    maxCmds: 18,
    needStars: 1,
  },
  {
    id: 5,
    name: "Circuit Maze",
    cols: 7,
    rows: 6,
    map: [
      "S..#..*",
      "##.#.#.",
      "...#.#.",
      ".###.#.",
      ".*.....",
      "#####.G",
    ],
    maxCmds: 22,
    needStars: 2,
  },
];

export async function mountLogicLabGame({ container, onExitToHome }) {
  const root = createGameRoot(container, "ll-root");
  root.style.background = "linear-gradient(165deg,#fdf2f8,#fce7f3 50%,#fbcfe8)";

  const canvas = document.createElement("canvas");
  canvas.className = "skg-canvas";
  root.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  const dock = document.createElement("div");
  dock.style.cssText =
    "position:fixed;bottom:max(12px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);z-index:25;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:96vw;pointer-events:auto;";
  root.appendChild(dock);

  const hud = createHud(root);
  let levelIndex = 0;
  let program = [];
  let running = true;
  let animating = false;
  let robot = { c: 0, r: 0, dir: 1 };
  let starsGot = 0;
  let starsTotal = 0;
  let score = 0;
  let starCells = new Set();

  const level = () => LEVELS[levelIndex];

  function findChar(ch) {
    const L = level();
    for (let r = 0; r < L.rows; r++) {
      for (let c = 0; c < L.cols; c++) {
        if (L.map[r][c] === ch) return { c, r };
      }
    }
    return { c: 0, r: 0 };
  }

  function resetRobot() {
    const s = findChar("S");
    robot = { c: s.c, r: s.r, dir: 1 };
    starsGot = 0;
    starCells = new Set();
    const L = level();
    for (let r = 0; r < L.rows; r++) {
      for (let c = 0; c < L.cols; c++) {
        if (L.map[r][c] === "*") starCells.add(`${c},${r}`);
      }
    }
    starsTotal = starCells.size;
  }

  function syncHud() {
    setTopBar(hud, {
      title: `🧪 ${level().name}`,
      scoreText: `Stars ${starsGot}/${level().needStars || 0} · Score ${score}`,
      onHome: () => {
        cleanup();
        onExitToHome();
      },
      onMenu: openMenu,
    });
    updateScorePill(
      hud,
      `Cmds ${program.length}/${level().maxCmds} · Score ${score}`
    );
  }

  function rebuildDock() {
    dock.innerHTML = "";
    for (let i = 0; i < 4; i++) {
      const b = document.createElement("button");
      b.className = "skg-btn skg-btn-primary";
      b.textContent = CMDS[i];
      b.style.minWidth = "52px";
      b.onclick = () => {
        if (animating) return;
        if (program.length >= level().maxCmds) {
          showToast(root, "Command tray full!");
          return;
        }
        program.push(i);
        syncHud();
      };
      dock.appendChild(b);
    }
    const undo = document.createElement("button");
    undo.className = "skg-btn skg-btn-ghost";
    undo.textContent = "Undo";
    undo.onclick = () => {
      if (animating) return;
      program.pop();
      resetRobot();
      syncHud();
    };
    const clear = document.createElement("button");
    clear.className = "skg-btn skg-btn-ghost";
    clear.textContent = "Clear";
    clear.onclick = () => {
      if (animating) return;
      program = [];
      resetRobot();
      syncHud();
    };
    const run = document.createElement("button");
    run.className = "skg-btn skg-btn-amber";
    run.textContent = "▶ Run";
    run.onclick = () => runProgram();
    dock.append(undo, clear, run);
  }

  function loadLevel(i) {
    levelIndex = Math.max(0, Math.min(LEVELS.length - 1, i));
    program = [];
    animating = false;
    resetRobot();
    closeOverlay(root);
    rebuildDock();
    syncHud();
  }

  function openMenu() {
    const cards = LEVELS.map(
      (L, i) =>
        `<button class="skg-level-card ${i === levelIndex ? "active" : ""}" data-lv="${i}">${L.id}. ${L.name}</button>`
    ).join("");
    showOverlay(root, {
      title: "Logic Lab",
      bodyHtml: `<p>Build a command path for your lab robot. Collect stars and reach the blue goal!</p><div class="skg-level-grid">${cards}</div>`,
      buttons: [
        { label: "Continue", className: "skg-btn-primary", onClick: () => {} },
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
    root.querySelectorAll("[data-lv]").forEach((btn) => {
      btn.addEventListener("click", () => loadLevel(Number(btn.dataset.lv)));
    });
  }

  function blocked(c, r) {
    const L = level();
    if (c < 0 || r < 0 || c >= L.cols || r >= L.rows) return true;
    return L.map[r][c] === "#";
  }

  async function runProgram() {
    if (animating || !program.length) return;
    animating = true;
    resetRobot();
    for (const cmd of program) {
      robot.dir = cmd;
      const [dc, dr] = DIR[cmd];
      const nc = robot.c + dc;
      const nr = robot.r + dr;
      if (!blocked(nc, nr)) {
        robot.c = nc;
        robot.r = nr;
        const key = `${nc},${nr}`;
        if (starCells.has(key)) {
          starCells.delete(key);
          starsGot++;
        }
      }
      syncHud();
      await sleep(280);
      if (!running) return;
    }
    animating = false;
    const L = level();
    const need = L.needStars || 0;
    const goal = findChar("G");
    if (robot.c === goal.c && robot.r === goal.r && starsGot >= need) {
      const earned = Math.max(5, 20 - program.length);
      score += earned;
      saveGameScores("logic-lab", { score });
      showOverlay(root, {
        title: "Circuit Complete!",
        bodyHtml: `<p>Robot arrived with ${starsGot} star(s). +${earned} points!</p>`,
        buttons: [
          {
            label: levelIndex < LEVELS.length - 1 ? "Next Lab" : "Replay",
            className: "skg-btn-primary",
            onClick: () =>
              loadLevel(levelIndex < LEVELS.length - 1 ? levelIndex + 1 : 0),
          },
          { label: "Levels", className: "skg-btn-ghost", onClick: openMenu },
        ],
      });
    } else {
      showToast(root, "Not quite — tweak the program and try again!");
      resetRobot();
      syncHud();
    }
  }

  function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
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

    const L = level();
    const cell = Math.min((w - 40) / L.cols, (h - 180) / L.rows);
    const ox = (w - cell * L.cols) / 2;
    const oy = (h - cell * L.rows) / 2 - 30;

    for (let r = 0; r < L.rows; r++) {
      for (let c = 0; c < L.cols; c++) {
        const x = ox + c * cell;
        const y = oy + r * cell;
        const ch = L.map[r][c];
        ctx.fillStyle = ch === "#" ? "#831843" : "rgba(255,255,255,0.7)";
        round(x + 3, y + 3, cell - 6, cell - 6, 10);
        ctx.fill();
        if (ch === "S") {
          ctx.fillStyle = "#16a34a";
          ctx.fillRect(x + cell * 0.3, y + cell * 0.3, cell * 0.4, cell * 0.4);
        }
        if (ch === "G") {
          ctx.fillStyle = "#2563eb";
          ctx.beginPath();
          ctx.arc(x + cell / 2, y + cell / 2, cell * 0.22, 0, Math.PI * 2);
          ctx.fill();
        }
        if (starCells.has(`${c},${r}`)) {
          ctx.fillStyle = "#fbbf24";
          drawStar(x + cell / 2, y + cell / 2, cell * 0.18);
        }
      }
    }

    // robot
    const rx = ox + robot.c * cell + cell / 2;
    const ry = oy + robot.r * cell + cell / 2;
    ctx.fillStyle = "#ec4899";
    ctx.beginPath();
    ctx.arc(rx, ry, cell * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff";
    const [dc, dr] = DIR[robot.dir];
    ctx.beginPath();
    ctx.arc(rx + dc * cell * 0.12, ry + dr * cell * 0.12, cell * 0.08, 0, Math.PI * 2);
    ctx.fill();

    // program strip
    ctx.fillStyle = "#9d174d";
    ctx.font = "800 15px Nunito,sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(
      program.length ? program.map((i) => CMDS[i]).join("  ") : "Add commands below",
      w / 2,
      oy + L.rows * cell + 28
    );

    if (running) requestAnimationFrame(draw);
  }

  function round(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawStar(cx, cy, r) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      const b = a + Math.PI / 5;
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      ctx.lineTo(cx + Math.cos(b) * r * 0.45, cy + Math.sin(b) * r * 0.45);
    }
    ctx.closePath();
    ctx.fill();
  }

  function cleanup() {
    running = false;
    root.remove();
  }

  const saved = await loadGameScores("logic-lab");
  score = Number(saved.score || 0);
  loadLevel(0);
  openMenu();
  requestAnimationFrame(draw);
  return cleanup;
}
