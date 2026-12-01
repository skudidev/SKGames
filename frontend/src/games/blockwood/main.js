import "./ui/gameStyles.css";
import * as THREE from "three";
import { api } from "../../services/api.js";
import { showToast } from "../../components/uiHelpers.js";
import { getBlockDef } from "./blocks/blockRegistry.js";
import { createBlockTextureAtlas } from "./blocks/textureAtlas.js";
import { WorldManager } from "./world/worldManager.js";
import { findSafeSpawnPoint, getBiomeAt } from "./world/terrainGenerator.js";
import { PlayerController } from "./player/playerController.js";
import { raycastVoxel } from "./player/raycaster.js";
import { InventoryManager } from "./inventory/inventoryManager.js";
import { SkySystem } from "./engine/skySystem.js";
import { AnimalManager } from "./animals/animalManager.js";
import { SoundEngine } from "./engine/soundEngine.js";
import { MissionManager } from "./missions/missionManager.js";
import { SaveController } from "./engine/saveController.js";
import { GameHud } from "./ui/gameHud.js";
import { TutorialOverlay } from "./ui/tutorialOverlay.js";
import { BlockwoodTouchControls } from "./ui/touchControls.js";
import { prefersTouchControls } from "../../utils/device.js";

function applyViewDistance(scene, renderDistance) {
  if (!scene.fog) return;
  const chunks = Math.max(2, renderDistance || 4);
  scene.fog.near = 16 + chunks * 6;
  scene.fog.far = 36 + chunks * 26;
}

export async function mountBlockwoodGame({ container, worldId, onExitToLobby, onExitToHome }) {
  const root = document.createElement("div");
  root.className = "bw-root";
  container.appendChild(root);

  const loadingEl = document.createElement("div");
  loadingEl.className = "bw-loading";
  loadingEl.innerHTML = `
    <div>
      <h2 style="margin:0 0 6px;font-size:1.8rem;font-weight:900;">Building Your World...</h2>
      <p id="bw-load-status" style="margin:0;opacity:0.9;">Connecting to local server...</p>
      <div class="bw-progress-bar"><div class="bw-progress-fill" id="bw-load-fill"></div></div>
    </div>
  `;
  root.appendChild(loadingEl);

  let worldData;
  try {
    worldData = await api.getWorld(worldId);
  } catch (err) {
    loadingEl.innerHTML = `
      <div>
        <h2>Could not load world</h2>
        <p>${err.message || "World not found"}</p>
        <button class="btn btn-amber" id="bw-err-back">Back to Worlds</button>
      </div>
    `;
    loadingEl.querySelector("#bw-err-back").addEventListener("click", onExitToLobby);
    return () => root.remove();
  }

  // Three.js Renderer & Scene
  const canvas = document.createElement("canvas");
  canvas.className = "bw-canvas";
  root.appendChild(canvas);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: worldData.settings?.graphics_quality !== "low",
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, worldData.settings?.graphics_quality === "high" ? 2 : 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.shadowMap.enabled = worldData.settings?.graphics_quality !== "low";
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const renderDist = worldData.settings?.render_distance || 4;
  scene.fog = new THREE.Fog(0xc5e4f6, 28, 70);
  applyViewDistance(scene, renderDist);

  const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.08, 640);

  // Texture Atlas & Shared Materials
  const { texture: atlasTexture, icons } = createBlockTextureAtlas();
  atlasTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  atlasTexture.magFilter = THREE.NearestFilter;
  atlasTexture.minFilter = THREE.LinearMipmapLinearFilter;
  atlasTexture.generateMipmaps = true;
  const opaqueMaterial = new THREE.MeshStandardMaterial({
    map: atlasTexture,
    vertexColors: true,
    roughness: 0.86,
    metalness: 0.02
  });
  const transparentMaterial = new THREE.MeshStandardMaterial({
    map: atlasTexture,
    vertexColors: true,
    transparent: true,
    alphaTest: 0.12,
    depthWrite: true,
    side: THREE.DoubleSide,
    roughness: 0.38,
    metalness: 0.0
  });

  // Target block highlight box
  const highlightBox = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(1.006, 1.006, 1.006)),
    new THREE.LineBasicMaterial({ color: 0xf8fafc })
  );
  highlightBox.visible = false;
  scene.add(highlightBox);

  // Simple pooled block-break particle system
  const puffParticles = [];
  const puffGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
  function spawnBlockPuff(wx, wy, wz, colorHex) {
    const mat = new THREE.MeshBasicMaterial({ color: colorHex });
    for (let i = 0; i < 6; i++) {
      const mesh = new THREE.Mesh(puffGeo, mat);
      mesh.position.set(wx + 0.5, wy + 0.5, wz + 0.5);
      scene.add(mesh);
      puffParticles.push({
        mesh,
        mat,
        vx: (Math.random() - 0.5) * 3.2,
        vy: 1.5 + Math.random() * 2.5,
        vz: (Math.random() - 0.5) * 3.2,
        life: 0.42
      });
    }
  }

  // Systems
  const settings = {
    graphics_quality: worldData.settings?.graphics_quality || "medium",
    render_distance: worldData.settings?.render_distance || 4,
    mouse_sensitivity: worldData.settings?.mouse_sensitivity || 1.0,
    sound_volume: worldData.settings?.sound_volume ?? 0.7,
    ambient_sound: worldData.settings?.ambient_sound ?? true,
    day_night_enabled: worldData.settings?.day_night_enabled ?? true
  };

  let saveController;
  const worldManager = new WorldManager({
    worldData,
    scene,
    opaqueMaterial,
    transparentMaterial,
    onDirtyChange: () => saveController?.markDirty()
  });

  // Validate spawn position for brand-new world (rev === 1)
  if (worldData.revision === 1) {
    const safeSpawn = findSafeSpawnPoint(worldData.seed, worldData.world_gen?.biome_preference);
    worldData.player.position = safeSpawn;
  }

  const soundEngine = new SoundEngine({
    volume: settings.sound_volume,
    ambientEnabled: settings.ambient_sound
  });

  const survival = worldData.game_mode !== "creative";
  const maxLives = 5;
  let lives = Math.max(0, Math.min(maxLives, worldData.lives ?? maxLives));

  const player = new PlayerController({
    camera,
    domElement: canvas,
    worldManager,
    initialPlayer: worldData.player,
    sensitivity: settings.mouse_sensitivity,
    onStep: (blockId) => soundEngine.playStep(blockId),
    onHazard: (reason) => handleHazard(reason)
  });

  const inventory = new InventoryManager({
    gameMode: worldData.game_mode,
    savedInventory: worldData.inventory
  });

  let hud;
  const missionManager = new MissionManager({
    savedAchievements: worldData.achievements,
    savedMissions: worldData.missions,
    onUnlock: (mission) => {
      soundEngine.playChime();
      hud?.showAchievementToast(mission);
      saveController?.markDirty();
    }
  });

  const skySystem = new SkySystem({
    scene,
    initialTime: worldData.day_night?.time_of_day ?? 0.28,
    cycleEnabled: settings.day_night_enabled,
    graphicsQuality: settings.graphics_quality
  });

  const animalManager = new AnimalManager({ scene, worldManager });

  const tutorial = new TutorialOverlay({
    completed: Boolean(worldData.tutorial_completed),
    onComplete: () => {
      worldData.tutorial_completed = true;
      saveController?.markDirty();
    },
    onSkip: () => {
      worldData.tutorial_completed = true;
      saveController?.markDirty();
    }
  });

  saveController = new SaveController({
    worldId: worldData.world_id,
    initialRevision: worldData.revision,
    worldManager,
    buildSavePayload: () => {
      const mData = missionManager.serialize();
      return {
        player: player.serialize(),
        inventory: inventory.serialize(),
        settings: { ...settings },
        day_night: {
          time_of_day: Number(skySystem.timeOfDay.toFixed(4)),
          cycle_enabled: skySystem.cycleEnabled
        },
        achievements: mData.achievements,
        missions: mData.missions,
        tutorial_completed: Boolean(tutorial.completed),
        lives
      };
    },
    onStatusChange: (status, detail) => hud?.updateSaveStatus(status, detail),
    onConflict: (payload) => {
      player.releaseLock();
      player.setEnabled(false);
      hud?.openModal("conflict", payload);
    }
  });

  // Initial chunk generation around spawn
  const loadStatusEl = loadingEl.querySelector("#bw-load-status");
  const loadFillEl = loadingEl.querySelector("#bw-load-fill");
  await worldManager.ensureChunksAround(player.position.x, player.position.z, (done, total) => {
    const pct = Math.min(100, Math.round((done / Math.max(1, total)) * 100));
    loadStatusEl.textContent = `Generating landscape (${done}/${total} chunks)...`;
    loadFillEl.style.width = `${pct}%`;
  });
  worldManager.ensureTerrainAround(player.position.x, player.position.z, 2, player.position.y);
  worldManager.flushRebuildQueue(999);
  player.ensureNotStuck();
  loadingEl.remove();

  let touchControlsEnabled = prefersTouchControls();
  let touchControls;

  hud = new GameHud({
    container: root,
    worldData,
    icons,
    inventory,
    missionManager,
    settings,
    callbacks: {
      onModalOpen: () => {
        player.setEnabled(false);
        player.releaseLock();
        touchControls?.setVisible(false);
      },
      onResumePlay: () => {
        soundEngine.unlock();
        player.setEnabled(true);
        if (!touchControlsEnabled) {
          player.requestLock();
        }
        touchControls?.setVisible(touchControlsEnabled);
        tutorial.recordAction("look");
      },
      onToggleTouchControls: () => {
        touchControlsEnabled = !touchControlsEnabled;
        hud.setTouchLabel(touchControlsEnabled);
        if (hud.activeModal === "none") {
          touchControls?.setVisible(touchControlsEnabled);
          if (touchControlsEnabled) player.releaseLock();
        }
      },
      onHotbarSelect: () => {
        tutorial.recordAction("select");
        saveController.markDirty();
      },
      onInventoryChange: () => {
        saveController.markDirty();
      },
      onCraftSuccess: () => {
        soundEngine.playChime();
        missionManager.recordCraft();
        saveController.markDirty();
      },
      onToggleMute: () => {
        soundEngine.setMuted(!soundEngine.muted);
        hud.setMuteLabel(soundEngine.muted);
      },
      onSaveNow: async () => {
        const ok = await saveController.saveNow({ force: true });
        if (ok) {
          tutorial.recordAction("save");
          showToast("World saved to server!");
        }
      },
      onSaveAndExit: async () => {
        await saveController.saveNow({ force: true });
        onExitToLobby();
      },
      onExitLobby: () => onExitToLobby(),
      onExitHome: async () => {
        await saveController.saveNow({ force: true });
        onExitToHome();
      },
      onReplayTutorial: () => {
        tutorial.replay();
      },
      onRestoreLives: () => {
        lives = maxLives;
        worldData.lives = lives;
        hud.setLives(lives, maxLives);
        const safe = findSafeSpawnPoint(worldData.seed, worldData.world_gen?.biome_preference);
        player.recoverAt(safe.x, safe.y, safe.z);
        saveController.markDirty();
      },
      onUpdateSettings: (next) => {
        const rebuildNeeded = next.graphics_quality !== settings.graphics_quality;
        Object.assign(settings, next);
        worldManager.graphicsQuality = settings.graphics_quality;
        worldManager.renderDistance = settings.render_distance;
        player.sensitivity = settings.mouse_sensitivity;
        soundEngine.setVolume(settings.sound_volume);
        soundEngine.setAmbientEnabled(settings.ambient_sound);
        skySystem.setCycleEnabled(settings.day_night_enabled);
        skySystem.setQuality(settings.graphics_quality);
        renderer.shadowMap.enabled = settings.graphics_quality !== "low";
        applyViewDistance(scene, settings.render_distance);
        if (rebuildNeeded) {
          worldManager.rebuildAllLoadedChunks();
        }
        saveController.markDirty();
      }
    }
  });

  hud.setTouchLabel(touchControlsEnabled);
  if (survival) hud.setLives(lives, maxLives);
  tutorial.mount(root);
  saveController.startAutosave(25000);

  // Input handlers for block break/place, hotbar, shortcuts
  let currentHit = { hit: false };

  function performBreakBlock() {
    if (!currentHit.hit) return;
    const { x, y, z } = currentHit.blockPos;
    const targetDef = getBlockDef(currentHit.blockId);
    if (!targetDef.breakable) return;

    if (worldManager.setBlock(x, y, z, 0)) {
      soundEngine.playBreak();
      spawnBlockPuff(x, y, z, targetDef.colorSwatch);
      if (inventory.gameMode !== "creative") {
        inventory.addItem(targetDef.dropId || targetDef.id, 1);
        hud.renderHotbar();
      }
      missionManager.recordBlockBroken();
      tutorial.recordAction("break");
      saveController.markDirty();
    }
  }

  function performPlaceBlock() {
    if (!currentHit.hit) return;
    const selectedId = inventory.getSelectedBlockId();
    if (!selectedId) return;
    const { x, y, z } = currentHit.placePos;
    const placeDef = getBlockDef(selectedId);
    if (!placeDef.placeable) return;

    if (placeDef.solid && player.blockIntersectsPlayer(x, y, z)) return;

    const existing = worldManager.getBlock(x, y, z);
    if (existing !== 0 && existing !== 6) return;

    if (!inventory.consumeSelected(1)) return;

    if (worldManager.setBlock(x, y, z, selectedId)) {
      soundEngine.playPlace();
      const below = worldManager.getBlock(x, y - 1, z);
      missionManager.recordBlockPlaced(selectedId, y, below);
      hud.renderHotbar();
      tutorial.recordAction("place");
      saveController.markDirty();
    }
  }

  touchControls = new BlockwoodTouchControls({
    root,
    canvas,
    player,
    onBreakBlock: performBreakBlock,
    onPlaceBlock: performPlaceBlock,
    onFirstMove: () => tutorial.recordAction("move")
  });

  const onMouseDown = (e) => {
    if (hud.activeModal !== "none") return;
    if (touchControlsEnabled) return;
    if (!player.pointerLocked) {
      player.requestLock();
      return;
    }

    if (e.button === 0) performBreakBlock();
    else if (e.button === 2) performPlaceBlock();
  };

  const onContextMenu = (e) => {
    e.preventDefault();
  };

  const onWheel = (e) => {
    if (hud.activeModal !== "none") return;
    const dir = e.deltaY > 0 ? 1 : -1;
    const next = (inventory.selectedSlot + dir + 9) % 9;
    inventory.selectSlot(next);
    hud.renderHotbar();
    tutorial.recordAction("select");
  };

  const onKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.code === "KeyS") {
      e.preventDefault();
      saveController.saveNow({ force: true }).then((ok) => {
        if (ok) {
          tutorial.recordAction("save");
          showToast("World saved!");
        }
      });
      return;
    }

    if (e.code === "KeyT" && hud.activeModal === "none") {
      tutorial.toggle();
      return;
    }

    if (e.code === "Escape") {
      if (hud.activeModal === "none") {
        hud.openModal("pause");
      } else if (hud.activeModal !== "start" && hud.activeModal !== "conflict") {
        hud.closeModalsAndResume();
      }
      return;
    }

    if (e.code === "KeyE" || e.code === "KeyI") {
      tutorial.recordAction("inventory");
      if (hud.activeModal === "inventory") hud.closeModalsAndResume();
      else if (hud.activeModal === "none") hud.openModal("inventory");
      return;
    }

    if (e.code === "KeyC") {
      tutorial.recordAction("inventory");
      if (hud.activeModal === "crafting") hud.closeModalsAndResume();
      else if (hud.activeModal === "none") hud.openModal("crafting");
      return;
    }

    if (e.code === "KeyM") {
      if (hud.activeModal === "missions") hud.closeModalsAndResume();
      else if (hud.activeModal === "none") hud.openModal("missions");
      return;
    }

    if (hud.activeModal === "none") {
      if (e.code.startsWith("Digit")) {
        const num = Number(e.code.slice(5));
        if (num >= 1 && num <= 9) {
          inventory.selectSlot(num - 1);
          hud.renderHotbar();
          tutorial.recordAction("select");
        }
      }
      if (e.code === "KeyW" || e.code === "KeyA" || e.code === "KeyS" || e.code === "KeyD") {
        tutorial.recordAction("move");
      }
    }
  };

  const onPointerLockChange = () => {
    if (document.pointerLockElement !== canvas && hud.activeModal === "none") {
      hud.openModal("pause");
    }
  };

  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  };

  canvas.addEventListener("mousedown", onMouseDown);
  canvas.addEventListener("contextmenu", onContextMenu);
  window.addEventListener("wheel", onWheel, { passive: true });
  window.addEventListener("keydown", onKeyDown);
  document.addEventListener("pointerlockchange", onPointerLockChange);
  window.addEventListener("resize", onResize);

  scene.add(camera);
  const headLamp = new THREE.SpotLight(0xffe4b8, 0, 26, 0.62, 0.48, 1.35);
  headLamp.position.set(0, 0.02, 0.08);
  const headTarget = new THREE.Object3D();
  headTarget.position.set(0, -0.08, -1);
  camera.add(headLamp);
  camera.add(headTarget);
  headLamp.target = headTarget;

  // Main Animation Loop
  let rafId = 0;
  let lastTime = performance.now();
  let chunkSyncAccum = 0;
  let hudSyncAccum = 0;
  let lastPosReport = player.position.clone();

  function handleHazard() {
    if (!survival || hud.activeModal === "gameover") return;
    lives = Math.max(0, lives - 1);
    worldData.lives = lives;
    hud.setLives(lives, maxLives);
    const safe = findSafeSpawnPoint(worldData.seed, worldData.world_gen?.biome_preference);
    player.recoverAt(safe.x, safe.y, safe.z);
    worldManager.ensureTerrainAround(safe.x, safe.z, 2, safe.y);
    saveController.markDirty();
    if (lives <= 0) {
      player.setEnabled(false);
      player.releaseLock();
      hud.openModal("gameover");
      return;
    }
    hud.showLifeLost(lives);
  }

  function animate(now) {
    rafId = requestAnimationFrame(animate);
    const dt = (now - lastTime) / 1000;
    lastTime = now;

    worldManager.ensureTerrainAround(player.position.x, player.position.z, 2, player.position.y);
    player.update(dt);
    skySystem.update(dt, player.position);
    const sunElev = skySystem.getSunElevation();
    renderer.toneMappingExposure = 0.98 + Math.max(0, sunElev) * 0.26;
    const underground = Math.max(0, Math.min(1, (8 - player.position.y) / 16));
    const night = Math.max(0, Math.min(1, -sunElev));
    let covered = false;
    const lampX = Math.floor(player.position.x);
    const lampY = Math.floor(player.position.y + 1);
    const lampZ = Math.floor(player.position.z);
    for (let above = 1; above <= 12; above++) {
      const overhead = worldManager.getBlock(lampX, lampY + above, lampZ);
      if (overhead !== 0 && overhead !== 6) {
        covered = true;
        break;
      }
    }
    headLamp.intensity = (covered ? 2.8 : 0) + underground * 1.5 + night * 0.55;
    animalManager.update(dt, player.position);

    // Raycast targeted block
    if (hud.activeModal === "none") {
      currentHit = raycastVoxel(
        camera.position,
        player.getLookDirection(),
        6.0,
        (wx, wy, wz) => worldManager.getBlock(wx, wy, wz)
      );
      if (currentHit.hit) {
        highlightBox.visible = true;
        highlightBox.position.set(
          currentHit.blockPos.x + 0.5,
          currentHit.blockPos.y + 0.5,
          currentHit.blockPos.z + 0.5
        );
      } else {
        highlightBox.visible = false;
      }
    } else {
      highlightBox.visible = false;
    }

    // Update break puff particles
    for (let i = puffParticles.length - 1; i >= 0; i--) {
      const p = puffParticles[i];
      p.life -= dt;
      if (p.life <= 0) {
        scene.remove(p.mesh);
        p.mat.dispose();
        puffParticles.splice(i, 1);
      } else {
        p.vy -= 9.8 * dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        p.mesh.scale.setScalar(Math.max(0.2, p.life * 2));
      }
    }

    // Stream chunks around player & rebuild dirty chunk meshes smoothly
    chunkSyncAccum += dt;
    if (chunkSyncAccum >= 0.35) {
      chunkSyncAccum = 0;
      worldManager.ensureChunksAround(player.position.x, player.position.z);
    }
    worldManager.flushRebuildQueue(3);

    // Periodic HUD info & player-moved dirty tracking
    hudSyncAccum += dt;
    if (hudSyncAccum >= 0.75) {
      hudSyncAccum = 0;
      const biome = getBiomeAt(
        Math.floor(player.position.x),
        Math.floor(player.position.z),
        worldData.seed,
        worldData.world_gen?.biome_preference
      );
      missionManager.recordBiome(biome);
      hud.updateHudInfo({ biome, phaseLabel: skySystem.getPhaseLabel() });

      if (player.position.distanceToSquared(lastPosReport) > 4.0) {
        lastPosReport.copy(player.position);
        saveController.markDirty();
      }
    }

    renderer.render(scene, camera);
  }

  rafId = requestAnimationFrame(animate);

  // Return clean unmount/dispose callback
  return () => {
    cancelAnimationFrame(rafId);
    canvas.removeEventListener("mousedown", onMouseDown);
    canvas.removeEventListener("contextmenu", onContextMenu);
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("keydown", onKeyDown);
    document.removeEventListener("pointerlockchange", onPointerLockChange);
    window.removeEventListener("resize", onResize);

    saveController.dispose();
    touchControls?.dispose();
    tutorial.dispose();
    hud.dispose();
    player.dispose();
    animalManager.dispose();
    skySystem.dispose();
    worldManager.dispose();
    soundEngine.dispose();

    for (const p of puffParticles) {
      scene.remove(p.mesh);
      p.mat.dispose();
    }
    puffGeo.dispose();
    highlightBox.geometry.dispose();
    highlightBox.material.dispose();
    atlasTexture.dispose();
    opaqueMaterial.dispose();
    transparentMaterial.dispose();
    renderer.dispose();
    root.remove();
  };
}
