/**
 * Palace Runner — classic side-view palace adventure (original assets).
 */
import "./styles/game.css";
import { Engine, LEVELS } from "./core/Engine.js";
import { loadGameScores, saveGameScores } from "../../services/userScores.js";

export async function mountPalaceRunnerGame({ container, onExitToHome }) {
  const root = document.createElement("div");
  root.className = "pr-root";
  container.appendChild(root);

  const canvas = document.createElement("canvas");
  canvas.className = "pr-canvas";
  canvas.tabIndex = 0;
  canvas.setAttribute("aria-label", "Palace Runner game");
  root.appendChild(canvas);

  const hud = document.createElement("div");
  hud.className = "pr-hud";
  root.appendChild(hud);

  const touch = document.createElement("div");
  touch.className = "pr-touch";
  touch.innerHTML = `
    <div class="pr-dpad">
      <button class="pr-pad-btn" data-dir="up" type="button">▲</button>
      <button class="pr-pad-btn" data-dir="down" type="button">▼</button>
      <button class="pr-pad-btn" data-dir="left" type="button">◀</button>
      <button class="pr-pad-btn" data-dir="right" type="button">▶</button>
    </div>
    <div class="pr-action-btns">
      <button class="pr-pad-btn" data-act="sword" type="button">⚔</button>
      <button class="pr-pad-btn" data-act="jump" type="button">⬆</button>
    </div>
  `;
  root.appendChild(touch);

  let best = 0;
  let levelsBest = 0;
  const saved = await loadGameScores("palace-runner");
  best = Number(saved.best || 0);
  levelsBest = Number(saved.levels || 0);

  const engine = new Engine({
    canvas,
    onEvent: (ev) => handleEvent(ev),
  });
  engine.input.bindTouch(touch);
  engine.best = best;

  function heartsHtml(hp, max) {
    let s = '<span class="pr-health">';
    for (let i = 0; i < max; i++) {
      s += `<span class="pr-heart ${i < hp ? "" : "empty"}"></span>`;
    }
    return s + "</span>";
  }

  function syncHud() {
    if (engine.mode !== "play") return;
    const level = LEVELS[engine.levelIndex];
    const levelNo = level.id;
    const levelTotal = LEVELS.length;
    const hint = engine.roomHint || "Explore the palace — find the golden EXIT.";
    hud.innerHTML = `
      <div class="pr-top">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="pr-btn pr-btn-ghost" data-act="home" type="button">← Home</button>
          <button class="pr-btn pr-btn-ghost" data-act="menu" type="button">Menu</button>
        </div>
        <div class="pr-pill pr-pill-level">Level ${levelNo}/${levelTotal} · ${level.name}</div>
        <div class="pr-pill">Room ${engine.roomNum}/${engine.roomTotal}</div>
        <div class="pr-pill">${heartsHtml(engine.prince.hp, engine.prince.maxHp)}
          · ⏱ ${engine.formatTime(engine.timeLeft)}
          · Best ${best ? engine.formatTime(best) : "—"}
        </div>
      </div>
      <div class="pr-objective" role="status">${hint}</div>
    `;
    hud.querySelector('[data-act="home"]').onclick = () => {
      cleanup();
      onExitToHome();
    };
    hud.querySelector('[data-act="menu"]').onclick = () => showMenu();
  }

  function closeOverlay() {
    root.querySelectorAll(".pr-overlay").forEach((el) => el.remove());
  }

  function showOverlay({ title, body, buttons }) {
    closeOverlay();
    const ov = document.createElement("div");
    ov.className = "pr-overlay";
    ov.innerHTML = `
      <div class="pr-panel">
        <h2>${title}</h2>
        <div>${body}</div>
        <div class="pr-stack" style="margin-top:16px;" data-actions></div>
      </div>
    `;
    const actions = ov.querySelector("[data-actions]");
    for (const b of buttons) {
      const btn = document.createElement("button");
      btn.className = `pr-btn ${b.ghost ? "pr-btn-ghost" : ""}`;
      btn.textContent = b.label;
      btn.onclick = () => {
        if (b.close !== false) closeOverlay();
        b.onClick?.();
      };
      actions.appendChild(btn);
    }
    root.appendChild(ov);
  }

  function showMenu() {
    engine.mode = engine.mode === "play" ? "paused" : engine.mode;
    const levelCards = LEVELS.map((L, i) => {
      const locked = i > levelsBest;
      return `<button class="pr-lvl-btn ${locked ? "locked" : ""}" data-lv="${i}" type="button" ${
        locked ? "disabled" : ""
      } title="${L.name}">${locked ? "🔒" : L.id}</button>`;
    }).join("");
    showOverlay({
      title: "Palace Runner",
      body: `
        <p>Escape the moonlit sandstone palace across <strong>${LEVELS.length} levels</strong>. Follow the yellow arrow — plates open gates, then find the golden EXIT.</p>
        <p><strong>Controls:</strong> Arrows/WASD move · Space/Up jump · Down/X fight</p>
        <p>Best escape: <strong>${best ? engine.formatTime(best) : "—"}</strong> · Levels cleared: <strong>${levelsBest}</strong> / ${LEVELS.length}</p>
        <p class="pr-level-pick-label">Pick a level</p>
        <div class="pr-level-grid">${levelCards}</div>
      `,
      buttons: [
        {
          label: "Continue Escape",
          onClick: () => {
            if (engine.mode === "paused") {
              engine.mode = "play";
              syncHud();
              canvas.focus({ preventScroll: true });
            } else {
              startRun(Math.min(levelsBest, LEVELS.length - 1));
            }
          },
        },
        {
          label: "Restart Level 1",
          ghost: true,
          onClick: () => startRun(0),
        },
        {
          label: "Back to Game Center",
          ghost: true,
          onClick: () => {
            cleanup();
            onExitToHome();
          },
        },
      ],
    });
    root.querySelectorAll("[data-lv]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.dataset.lv);
        if (i > levelsBest) return;
        closeOverlay();
        startRun(i);
      });
    });
  }

  function startRun(levelIndex) {
    engine.sfx.unlock();
    engine.elapsed = levelIndex === 0 ? 0 : engine.elapsed;
    if (levelIndex === 0) engine.elapsed = 0;
    engine.levelsCleared = Math.max(engine.levelsCleared, levelsBest);
    engine.loadLevel(levelIndex);
    syncHud();
    canvas.focus({ preventScroll: true });
  }

  async function handleEvent(ev) {
    if (ev.type === "hud") syncHud();
    if (ev.type === "dead") {
      showOverlay({
        title: "Fallen!",
        body: `<p>${
          ev.reason === "spikes"
            ? "The spikes caught you."
            : ev.reason === "guard"
              ? "A palace guard bested you."
              : "A hard fall ended your run."
        } Restart the room with your remaining courage.</p>`,
        buttons: [
          {
            label: "Retry Room",
            onClick: () => {
              engine.prince.hp = engine.prince.maxHp;
              engine.prince.dead = false;
              engine.prince.respawn();
              engine.mode = "play";
              syncHud();
              canvas.focus({ preventScroll: true });
            },
          },
          { label: "Menu", ghost: true, onClick: () => showMenu() },
        ],
      });
    }
    if (ev.type === "timeup") {
      showOverlay({
        title: "Time Has Run Out",
        body: `<p>The palace doors seal shut. Try a faster escape!</p>`,
        buttons: [
          { label: "Try Again", onClick: () => startRun(0) },
          { label: "Menu", ghost: true, onClick: () => showMenu() },
        ],
      });
    }
    if (ev.type === "levelClear") {
      levelsBest = Math.max(levelsBest, ev.level);
      await saveGameScores("palace-runner", { levels: levelsBest, best });
      showOverlay({
        title: `Level ${ev.clearedId} Clear!`,
        body: `<p>Nice escape. Next up: <strong>Level ${ev.nextId}/${ev.total}</strong> — ${ev.nextName}.</p>`,
        buttons: [
          {
            label: `Play Level ${ev.nextId}`,
            onClick: () => {
              engine.advanceToNextLevel();
              syncHud();
              canvas.focus({ preventScroll: true });
            },
          },
          { label: "Menu", ghost: true, onClick: () => showMenu() },
        ],
      });
    }
    if (ev.type === "win") {
      levelsBest = Math.max(levelsBest, ev.levels);
      if (!best || ev.clearTime < best) best = ev.clearTime;
      await saveGameScores("palace-runner", { best, levels: levelsBest });
      showOverlay({
        title: "You Escaped!",
        body: `<p>You cleared all <strong>${LEVELS.length}</strong> palace levels! Time <strong>${engine.formatTime(
          ev.clearTime
        )}</strong>.</p>`,
        buttons: [
          { label: "Play Again", onClick: () => startRun(0) },
          { label: "Menu", ghost: true, onClick: () => showMenu() },
          {
            label: "Game Center",
            ghost: true,
            onClick: () => {
              cleanup();
              onExitToHome();
            },
          },
        ],
      });
    }
  }

  function cleanup() {
    engine.stop();
    root.remove();
  }

  const unlock = () => engine.sfx.unlock();
  root.addEventListener("pointerdown", unlock, { once: true });
  window.addEventListener("keydown", unlock, { once: true });

  engine.start();
  showMenu();
  return cleanup;
}
