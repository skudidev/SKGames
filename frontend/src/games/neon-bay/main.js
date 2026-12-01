/**
 * Neon Bay — GTA-inspired open-world city adventure (kid-friendly, original assets).
 * Walk, drive, clear escalating missions, feel the hype climb.
 */
import "./styles/game.css";
import { Engine } from "./core/Engine.js";
import { Input } from "./core/Input.js";
import { buildCity } from "./world/City.js";
import { Player } from "./entities/Player.js";
import { spawnFleet, nearestVehicle } from "./entities/Vehicles.js";
import { MissionSystem, MISSIONS } from "./missions/Missions.js";
import { FX, SmoothCamera } from "./effects/FX.js";
import { NeonAudio } from "./audio/Audio.js";
import { loadGameScores, saveGameScores } from "../../services/userScores.js";
import { prefersTouchControls } from "../../utils/device.js";

export async function mountNeonBayGame({ container, onExitToHome }) {
  const root = document.createElement("div");
  root.className = "nb-root";
  container.appendChild(root);

  const canvas = document.createElement("canvas");
  canvas.className = "nb-canvas";
  canvas.tabIndex = 0;
  canvas.setAttribute("aria-label", "Neon Bay open world");
  root.appendChild(canvas);

  const hud = document.createElement("div");
  hud.className = "nb-hud";
  root.appendChild(hud);

  const touch = document.createElement("div");
  touch.className = "nb-touch";
  touch.innerHTML = `
    <div class="nb-dpad">
      <button class="nb-pad" data-dir="up" type="button">▲</button>
      <button class="nb-pad" data-dir="left" type="button">◀</button>
      <button class="nb-pad" data-dir="down" type="button">▼</button>
      <button class="nb-pad" data-dir="right" type="button">▶</button>
    </div>
    <div class="nb-actions">
      <button class="nb-pad" data-act="enter" type="button">E</button>
      <button class="nb-pad" data-act="boost" type="button">⚡</button>
      <button class="nb-pad" data-act="jump" type="button">⬆</button>
    </div>
  `;
  root.appendChild(touch);
  if (prefersTouchControls()) touch.classList.add("show");

  const toast = document.createElement("div");
  toast.className = "nb-toast";
  root.appendChild(toast);

  let bestScore = 0;
  let missionsBest = 0;
  try {
    const saved = await loadGameScores("neon-bay");
    bestScore = Number(saved.score || 0);
    missionsBest = Number(saved.missions || 0);
  } catch {
    /* offline ok */
  }

  const engine = new Engine({ canvas, quality: "high" });
  const input = new Input();
  input.bind();
  input.bindTouch(touch);

  const city = buildCity(engine.scene, { quality: "high" });
  const player = new Player(engine.scene);
  player.group.position.set(city.spawn.x, 0, city.spawn.z);

  const vehicles = spawnFleet(engine.scene, city.roadCenters, 16);
  const missions = new MissionSystem(engine.scene);
  const fx = new FX(engine.scene);
  const cam = new SmoothCamera(engine.camera);
  const audio = new NeonAudio();

  let mode = "menu"; // menu | play | pause | win
  let score = 0;
  let hype = 0;
  let starsCollected = 0;
  let interactLock = false;
  let nearCar = null;
  let disposed = false;

  const minimap = document.createElement("canvas");
  minimap.width = 148;
  minimap.height = 148;
  const mmapCtx = minimap.getContext("2d");

  function showToast(msg, ms = 2000) {
    toast.textContent = msg;
    toast.style.display = "block";
    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
      toast.style.display = "none";
    }, ms);
  }

  function closeOverlay() {
    root.querySelectorAll(".nb-overlay").forEach((el) => el.remove());
  }

  function showMenu() {
    mode = "menu";
    closeOverlay();
    const ov = document.createElement("div");
    ov.className = "nb-overlay";
    ov.innerHTML = `
      <div class="nb-panel">
        <h1>NEON BAY</h1>
        <p>
          Open-world city nights. Sprint on foot, steal the spotlight in glowing rides,
          and clear wilder missions as the streets heat up. Best score: <strong>${bestScore}</strong>
        </p>
        <div class="nb-stack">
          <button class="nb-btn nb-btn-primary" data-act="start">▶ Enter the City</button>
          <button class="nb-btn nb-btn-ghost" data-act="home">← Game Center</button>
        </div>
        <p style="margin-top:16px;font-size:0.82rem;color:#94a3b8;">
          WASD / arrows move · E enter/exit car · Shift boost · Space jump
        </p>
      </div>
    `;
    ov.querySelector('[data-act="start"]').onclick = () => startGame();
    ov.querySelector('[data-act="home"]').onclick = () => {
      cleanup();
      onExitToHome?.();
    };
    root.appendChild(ov);
  }

  function showPause() {
    mode = "pause";
    const ov = document.createElement("div");
    ov.className = "nb-overlay";
    ov.innerHTML = `
      <div class="nb-panel">
        <h2>Paused</h2>
        <p>Neon Bay never sleeps — but you can catch a breath.</p>
        <div class="nb-stack">
          <button class="nb-btn nb-btn-primary" data-act="resume">Resume</button>
          <button class="nb-btn" data-act="restart">Restart Run</button>
          <button class="nb-btn nb-btn-ghost" data-act="home">← Home</button>
        </div>
      </div>
    `;
    ov.querySelector('[data-act="resume"]').onclick = () => {
      closeOverlay();
      mode = "play";
    };
    ov.querySelector('[data-act="restart"]').onclick = () => startGame();
    ov.querySelector('[data-act="home"]').onclick = () => {
      cleanup();
      onExitToHome?.();
    };
    root.appendChild(ov);
  }

  function showWin() {
    mode = "win";
    audio.fanfare();
    closeOverlay();
    const ov = document.createElement("div");
    ov.className = "nb-overlay";
    ov.innerHTML = `
      <div class="nb-panel">
        <h1>CITY LEGEND</h1>
        <p>
          You cleared every Neon Bay mission. Score <strong>${score}</strong> · Hype maxed.
          Keep free-roaming or run it back hotter.
        </p>
        <div class="nb-stack">
          <button class="nb-btn nb-btn-primary" data-act="roam">Free Roam</button>
          <button class="nb-btn" data-act="restart">Play Again</button>
          <button class="nb-btn nb-btn-ghost" data-act="home">← Home</button>
        </div>
      </div>
    `;
    ov.querySelector('[data-act="roam"]').onclick = () => {
      closeOverlay();
      mode = "play";
      hype = 1;
    };
    ov.querySelector('[data-act="restart"]').onclick = () => startGame();
    ov.querySelector('[data-act="home"]').onclick = () => {
      cleanup();
      onExitToHome?.();
    };
    root.appendChild(ov);
    persist();
  }

  async function persist() {
    if (score > bestScore) bestScore = score;
    const cleared = missions.index;
    if (cleared > missionsBest) missionsBest = cleared;
    await saveGameScores("neon-bay", { score: bestScore, missions: missionsBest });
  }

  function startGame() {
    closeOverlay();
    score = 0;
    hype = 0;
    starsCollected = 0;
    if (player.inVehicle) {
      player.inVehicle.occupied = false;
      player.inVehicle = null;
    }
    player.group.position.set(city.spawn.x, 0, city.spawn.z);
    player.yaw = 0;
    player.speed = 0;
    missions.start();
    mode = "play";
    audio.unlock();
    audio.blip();
    showToast("Welcome to Neon Bay — find a ride!");
    syncHud();
  }

  function tryInteract() {
    if (interactLock) return;
    interactLock = true;
    setTimeout(() => {
      interactLock = false;
    }, 350);

    if (player.inVehicle) {
      const v = player.inVehicle;
      v.occupied = false;
      v.speed = 0;
      player.group.position.set(v.position.x + 2.2, 0, v.position.z);
      player.inVehicle = null;
      showToast("On foot");
      audio.blip();
      return;
    }
    const car = nearestVehicle(vehicles, player.position, 4.8);
    if (car) {
      car.occupied = true;
      car.speed = 0;
      player.inVehicle = car;
      showToast("Let's roll!");
      audio.blip();
    }
  }

  function syncHud() {
    const speed = player.inVehicle ? Math.abs(player.inVehicle.speed) : player.speed;
    const mph = Math.round(speed * 2.8);
    const hypeStars = "★".repeat(Math.min(5, Math.floor(hype * 5))) + "☆".repeat(Math.max(0, 5 - Math.floor(hype * 5)));
    hud.innerHTML = `
      <div class="nb-top">
        <div class="nb-top-left">
          <button class="nb-btn nb-btn-ghost" data-act="home" type="button">← Home</button>
          <button class="nb-btn nb-btn-ghost" data-act="menu" type="button">Menu</button>
        </div>
        <div class="nb-top-right">
          <div class="nb-pill">Neon Bay</div>
          <div class="nb-pill">Score ${score}</div>
          <div class="nb-pill nb-pill-hype">HYPE ${hypeStars}</div>
        </div>
      </div>
      <div class="nb-objective">${missions.statusText()}</div>
      <div class="nb-prompt ${nearCar && !player.inVehicle ? "show" : ""}">Press E — Enter Vehicle</div>
      <div class="nb-minimap"></div>
      <div class="nb-speedo"><div style="text-align:center"><strong>${mph}</strong><br/><span>SPEED</span></div></div>
      <div class="nb-hype-bar"><div class="nb-hype-fill" style="width:${Math.round(hype * 100)}%"></div></div>
    `;
    hud.querySelector(".nb-minimap")?.appendChild(minimap);
    hud.querySelector('[data-act="home"]')?.addEventListener("click", () => {
      cleanup();
      onExitToHome?.();
    });
    hud.querySelector('[data-act="menu"]')?.addEventListener("click", () => {
      if (mode === "play") showPause();
    });
  }

  function drawMinimap() {
    const s = 148;
    mmapCtx.fillStyle = "#020617";
    mmapCtx.fillRect(0, 0, s, s);
    const scale = s / 240;
    const px = player.inVehicle ? player.inVehicle.position.x : player.position.x;
    const pz = player.inVehicle ? player.inVehicle.position.z : player.position.z;

    mmapCtx.fillStyle = "#1e293b";
    for (let x = -100; x <= 100; x += 38) {
      mmapCtx.fillRect(s / 2 + (x - px) * scale - 1, 0, 2, s);
      mmapCtx.fillRect(0, s / 2 + (x - pz) * scale - 1, s, 2);
    }

    mmapCtx.fillStyle = "#38bdf8";
    mmapCtx.beginPath();
    mmapCtx.arc(s / 2 + (0 - px) * scale, s / 2 + (CITY_PIER_Z - pz) * scale, 4, 0, Math.PI * 2);
    mmapCtx.fill();

    for (const m of missions.markers) {
      if (m.done) continue;
      mmapCtx.fillStyle = "#fbbf24";
      mmapCtx.fillRect(s / 2 + (m.x - px) * scale - 2, s / 2 + (m.z - pz) * scale - 2, 4, 4);
    }
    for (const c of missions.collectibles) {
      if (c.got) continue;
      mmapCtx.fillStyle = "#a855f7";
      mmapCtx.beginPath();
      mmapCtx.arc(s / 2 + (c.x - px) * scale, s / 2 + (c.z - pz) * scale, 2.5, 0, Math.PI * 2);
      mmapCtx.fill();
    }

    mmapCtx.fillStyle = "#f97316";
    mmapCtx.beginPath();
    mmapCtx.arc(s / 2, s / 2, 4, 0, Math.PI * 2);
    mmapCtx.fill();
  }

  const CITY_PIER_Z = city.pier.z;
  let hudTimer = 0;
  let t = 0;

  engine.start((dt, phase) => {
    if (disposed || mode !== "play") {
      if (phase === "frame") {
        city.update(t, hype);
        engine.renderer.toneMappingExposure = 1.1 + hype * 0.25;
      }
      return;
    }

    if (phase === "fixed") {
      t += dt;
      if (input.consume("KeyE") || input.consume("KeyF")) tryInteract();
      if (input.consume("Escape") || input.consume("KeyP")) showPause();

      const follow = player.inVehicle ? player.inVehicle : player;
      const yaw = player.inVehicle ? player.inVehicle.yaw : player.yaw;

      if (player.inVehicle) {
        player.inVehicle.updateDrive(dt, input, city.buildings);
        player.group.position.copy(player.inVehicle.position);
      } else {
        // Use lagged camera forward so A/D strafe does not spin the view.
        player.update(dt, input, city.buildings, cam.forward);
      }

      for (const v of vehicles) {
        if (!v.occupied) v.updateTraffic(dt, city.buildings, t);
      }

      nearCar = !player.inVehicle ? nearestVehicle(vehicles, player.position, 4.8) : null;

      const pos = follow.position;
      const result = missions.update(dt, pos, t);
      if (result.event === "progress") {
        score += 50;
        hype = Math.min(1, hype + 0.04);
        audio.blip();
        fx.burst(pos, 0x22d3ee, 12);
      } else if (result.event === "complete") {
        score += 400 + Math.round(hype * 200);
        hype = Math.min(1, hype + (result.mission?.hypeGain || 0.15));
        audio.success();
        fx.burst(pos, 0xfbbf24, 28);
        showToast(`Mission clear: ${result.mission.title}!`);
        persist();
      } else if (result.event === "all_done") {
        score += 1000;
        hype = 1;
        starsCollected += 1;
        showWin();
      } else if (result.event === "failed") {
        showToast(result.message);
        audio.blip();
      }

      // Passive hype from speed
      const spd = player.inVehicle ? Math.abs(player.inVehicle.speed) : player.speed;
      if (spd > 22) hype = Math.min(1, hype + dt * 0.03);
      else hype = Math.max(hype * 0.999, missions.index / MISSIONS.length);

      audio.setEngine(spd, !!player.inVehicle);
      audio.setHype(hype);

      hudTimer += dt;
      if (hudTimer > 0.12) {
        hudTimer = 0;
        syncHud();
        drawMinimap();
      }
    }

    if (phase === "frame") {
      city.update(t, hype);
      const follow = player.inVehicle ? player.inVehicle.position : player.position;
      const yaw = player.inVehicle ? player.inVehicle.yaw : player.yaw;
      const spd = player.inVehicle ? player.inVehicle.speed : player.speed;
      cam.update(dt, follow, yaw, spd, !!player.inVehicle, input.moveX);
      fx.update(dt, spd, hype, follow, engine.camera);
      engine.renderer.toneMappingExposure = 1.12 + hype * 0.28;
    }
  });

  // Unlock audio on first gesture
  root.addEventListener(
    "pointerdown",
    () => {
      audio.unlock();
    },
    { once: true }
  );

  showMenu();
  canvas.focus();

  function cleanup() {
    disposed = true;
    mode = "menu";
    input.unbind();
    audio.dispose();
    fx.dispose();
    city.dispose();
    missions.clearMarkers();
    engine.dispose();
    root.remove();
  }

  return cleanup;
}
