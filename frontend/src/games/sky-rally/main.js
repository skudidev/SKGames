/**
 * Sky Rally — friendly sky-island racing with original procedural gliders.
 */
import * as THREE from "three";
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

function makeTrack(laps = 3) {
  const pts = [];
  for (let i = 0; i < 80; i++) {
    const t = (i / 80) * Math.PI * 2;
    const r = 18 + Math.sin(t * 2) * 3.5;
    pts.push(new THREE.Vector3(Math.cos(t) * r, 2 + Math.sin(t * 3) * 1.2, Math.sin(t) * r));
  }
  return { curve: new THREE.CatmullRomCurve3(pts, true, "catmullrom", 0.35), laps };
}

function makeGlider(color) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.ConeGeometry(0.35, 1.4, 6),
    new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.25 })
  );
  body.rotation.x = Math.PI / 2;
  const wing = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.08, 0.55),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2 })
  );
  wing.position.z = 0.1;
  const tail = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 0.06, 0.3),
    new THREE.MeshStandardMaterial({ color })
  );
  tail.position.z = 0.7;
  g.add(body, wing, tail);
  return g;
}

export async function mountSkyRallyGame({ container, onExitToHome }) {
  const root = createGameRoot(container, "sr-root");
  const canvas = document.createElement("canvas");
  canvas.className = "skg-canvas";
  root.appendChild(canvas);

  const hud = createHud(root);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#7dd3fc");
  scene.fog = new THREE.Fog("#bae6fd", 40, 110);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x88aacc, 1.0));
  const sun = new THREE.DirectionalLight(0xfff4d6, 1.15);
  sun.position.set(20, 30, 10);
  scene.add(sun);

  // cloud islands
  for (let i = 0; i < 14; i++) {
    const island = new THREE.Mesh(
      new THREE.SphereGeometry(2 + Math.random() * 2.5, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0xffffff, flatShading: true })
    );
    island.scale.y = 0.35;
    island.position.set((Math.random() - 0.5) * 70, -2 + Math.random() * 4, (Math.random() - 0.5) * 70);
    scene.add(island);
    if (Math.random() > 0.4) {
      const tree = new THREE.Mesh(
        new THREE.ConeGeometry(0.5, 1.4, 6),
        new THREE.MeshStandardMaterial({ color: 0x22c55e })
      );
      tree.position.copy(island.position);
      tree.position.y += 1.2;
      scene.add(tree);
    }
  }

  const track = makeTrack(3);
  const trackGeo = new THREE.TubeGeometry(track.curve, 200, 1.1, 8, true);
  const trackMesh = new THREE.Mesh(
    trackGeo,
    new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.3, metalness: 0.1 })
  );
  scene.add(trackMesh);
  const rail = new THREE.Mesh(
    new THREE.TubeGeometry(track.curve, 200, 1.25, 8, true),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, wireframe: true, transparent: true, opacity: 0.35 })
  );
  scene.add(rail);

  // checkpoints rings
  const checkpoints = [];
  for (let i = 0; i < 8; i++) {
    const t = i / 8;
    const p = track.curve.getPointAt(t);
    const tang = track.curve.getTangentAt(t);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.6, 0.08, 8, 24),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.4 })
    );
    ring.position.copy(p);
    ring.lookAt(p.clone().add(tang));
    scene.add(ring);
    checkpoints.push({ t, hit: false });
  }

  const player = makeGlider(0x0ea5e9);
  scene.add(player);
  const rivals = [
    { mesh: makeGlider(0xef4444), t: 0.08, speed: 0.045 },
    { mesh: makeGlider(0x22c55e), t: 0.15, speed: 0.042 },
    { mesh: makeGlider(0xa855f7), t: 0.22, speed: 0.04 },
  ];
  for (const r of rivals) scene.add(r.mesh);

  let progress = 0;
  let speed = 0;
  let lap = 1;
  let running = true;
  let racing = false;
  let finished = false;
  let place = 4;
  let keys = Object.create(null);
  let steer = 0;
  let best = 0;
  let raceTime = 0;
  let nextCp = 0;

  // touch controls
  const controls = document.createElement("div");
  controls.style.cssText =
    "position:fixed;bottom:20px;left:0;right:0;display:flex;justify-content:space-between;padding:0 18px;z-index:30;pointer-events:none;";
  controls.innerHTML = `
    <div style="display:flex;gap:10px;pointer-events:auto;">
      <button class="skg-btn skg-btn-ghost" data-k="left">◀</button>
      <button class="skg-btn skg-btn-ghost" data-k="right">▶</button>
    </div>
    <button class="skg-btn skg-btn-primary" data-k="accel" style="pointer-events:auto;min-width:110px;">🚀 Boost</button>
  `;
  root.appendChild(controls);
  const held = { left: false, right: false, accel: false };
  controls.querySelectorAll("[data-k]").forEach((btn) => {
    const k = btn.dataset.k;
    const down = (e) => {
      e.preventDefault();
      held[k] = true;
    };
    const up = (e) => {
      e.preventDefault();
      held[k] = false;
    };
    btn.addEventListener("pointerdown", down);
    btn.addEventListener("pointerup", up);
    btn.addEventListener("pointerleave", up);
  });

  function syncHud() {
    setTopBar(hud, {
      title: `☁️ Sky Rally · Lap ${lap}/${track.laps}`,
      scoreText: racing
        ? `P${place} · ${raceTime.toFixed(1)}s · Best ${best ? best.toFixed(1) + "s" : "—"}`
        : `Best ${best ? best.toFixed(1) + "s" : "—"}`,
      onHome: () => {
        cleanup();
        onExitToHome();
      },
      onMenu: openMenu,
    });
  }

  function openMenu() {
    racing = false;
    showOverlay(root, {
      title: "Sky Rally",
      bodyHtml: `<p>Soar the pink cloud track in your glider! Boost with Shift / Boost button, steer with arrows or on-screen pads. Beat the friendly AI around 3 laps.</p>`,
      buttons: [
        {
          label: "Start Race",
          className: "skg-btn-sky",
          onClick: () => startRace(),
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

  function startRace() {
    progress = 0;
    speed = 0;
    lap = 1;
    raceTime = 0;
    finished = false;
    nextCp = 0;
    for (const c of checkpoints) c.hit = false;
    rivals[0].t = 0.08;
    rivals[1].t = 0.15;
    rivals[2].t = 0.22;
    racing = true;
    closeOverlay(root);
    showToast(root, "Go!");
    syncHud();
  }

  function placeCraft(mesh, t, yawExtra = 0) {
    const tt = ((t % 1) + 1) % 1;
    const p = track.curve.getPointAt(tt);
    const tang = track.curve.getTangentAt(tt).normalize();
    mesh.position.copy(p);
    mesh.position.y += 0.6;
    const look = p.clone().add(tang);
    mesh.lookAt(look);
    mesh.rotateY(yawExtra);
  }

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  function onKeyDown(e) {
    keys[e.key] = true;
  }
  function onKeyUp(e) {
    keys[e.key] = false;
  }
  window.addEventListener("resize", onResize);
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);

  let last = performance.now();
  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    if (racing && !finished) {
      raceTime += dt;
      let accel = 0;
      if (keys["ArrowUp"] || keys["w"] || keys["W"] || keys["Shift"] || held.accel) accel = 1;
      if (keys["ArrowDown"] || keys["s"] || keys["S"]) accel = -0.4;
      speed += (accel * 0.09 - speed * 0.35) * dt * 60 * 0.016;
      speed = Math.max(0.01, Math.min(0.085, speed));

      let st = 0;
      if (keys["ArrowLeft"] || keys["a"] || keys["A"] || held.left) st -= 1;
      if (keys["ArrowRight"] || keys["d"] || keys["D"] || held.right) st += 1;
      steer += (st - steer) * 0.15;
      progress += speed * dt * (1 - Math.abs(steer) * 0.15);
      // lateral is visual only via steer yaw

      // lap / checkpoint
      const cpT = checkpoints[nextCp].t;
      const localT = progress % 1;
      const prevT = (progress - speed * dt) % 1;
      if (prevT <= cpT && localT >= cpT) {
        nextCp = (nextCp + 1) % checkpoints.length;
        if (nextCp === 0) {
          lap++;
          showToast(root, `Lap ${Math.min(lap, track.laps)}!`);
          if (lap > track.laps) {
            finished = true;
            racing = false;
            place = 1 + rivals.filter((r) => r.t > progress).length;
            if (!best || raceTime < best) {
              best = raceTime;
              saveGameScores("sky-rally", { best });
            }
            showOverlay(root, {
              title: place === 1 ? "You Win the Sky!" : `Finished P${place}`,
              bodyHtml: `<p>Time ${raceTime.toFixed(2)}s · Best ${best.toFixed(2)}s</p>`,
              buttons: [
                { label: "Race Again", className: "skg-btn-sky", onClick: startRace },
                { label: "Menu", className: "skg-btn-ghost", onClick: openMenu },
              ],
            });
          }
        }
        syncHud();
      }

      for (const r of rivals) {
        r.t += r.speed * dt * (0.9 + Math.sin(now * 0.001 + r.t) * 0.08);
        placeCraft(r.mesh, r.t, 0);
      }
      place = 1 + rivals.filter((r) => r.t % track.laps > progress).length;
      // simpler place by fractional progress vs rival t
      place = 1 + rivals.filter((r) => r.t > progress).length;
      syncHud();
    }

    placeCraft(player, progress, -steer * 0.45);
    const camT = ((progress % 1) + 1) % 1;
    const camP = track.curve.getPointAt(camT);
    const camTang = track.curve.getTangentAt(camT);
    camera.position.lerp(
      camP.clone().add(new THREE.Vector3(0, 3.2, 0)).add(camTang.clone().multiplyScalar(-6)),
      0.12
    );
    camera.lookAt(player.position);

    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }

  function cleanup() {
    running = false;
    window.removeEventListener("resize", onResize);
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("keyup", onKeyUp);
    renderer.dispose();
    root.remove();
  }

  const saved = await loadGameScores("sky-rally");
  best = Number(saved.best || 0);
  syncHud();
  openMenu();
  requestAnimationFrame(frame);
  return cleanup;
}
