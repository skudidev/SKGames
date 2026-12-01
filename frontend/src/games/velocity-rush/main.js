import "./styles/game.css";
import { api } from "../../services/api.js";
import { showToast } from "../../components/uiHelpers.js";
import { GameEngine } from "./core/GameEngine.js";
import { AudioManager } from "./audio/AudioManager.js";
import { InputManager } from "./core/InputManager.js";
import { CameraManager } from "./core/CameraManager.js";
import { ShowroomStage } from "./ui/ShowroomStage.js";
import { renderMainMenu } from "./ui/MainMenu.js";
import { renderCarGarage } from "./ui/CarGarage.js";
import { renderTrackSelection } from "./ui/TrackSelection.js";
import { renderRaceConfiguration } from "./ui/RaceConfiguration.js";
import { renderChampionshipScreen } from "./ui/ChampionshipScreen.js";
import { renderAchievementsScreen } from "./ui/AchievementsScreen.js";
import { renderSettingsScreen } from "./ui/SettingsScreen.js";
import { RaceHUD } from "./ui/RaceHUD.js";
import { renderPauseMenu } from "./ui/PauseMenu.js";
import { renderResultsScreen } from "./ui/ResultsScreen.js";
import { getVehicleSpec } from "./vehicles/VehicleRegistry.js";
import { mergeCustomization } from "./vehicles/VehicleCustomization.js";
import { VehicleFactory } from "./vehicles/VehicleFactory.js";
import { VehiclePhysics } from "./vehicles/VehiclePhysics.js";
import { VehicleController } from "./vehicles/VehicleController.js";
import { loadTrackAndEnvironment } from "./tracks/TrackLoader.js";
import { AIController } from "./ai/AIController.js";
import { RaceManager } from "./racing/RaceManager.js";
import { RACE_PHASES } from "./racing/RaceResults.js";
import { LightingManager } from "./effects/LightingManager.js";
import { WeatherManager } from "./effects/WeatherManager.js";
import { ParticleManager } from "./effects/ParticleManager.js";
import { prefersTouchControls } from "../../utils/device.js";

export async function mountVelocityRushGame({ container, onExitToHome }) {
  const root = document.createElement("div");
  root.className = "vr-root";
  container.appendChild(root);

  const canvas = document.createElement("canvas");
  canvas.className = "vr-canvas";
  root.appendChild(canvas);

  const uiLayer = document.createElement("div");
  uiLayer.className = "vr-layer";
  root.appendChild(uiLayer);

  let bundle;
  let serverConfig;
  try {
    [bundle, serverConfig] = await Promise.all([api.vrGetProfile(), api.vrGetConfig()]);
  } catch (err) {
    uiLayer.innerHTML = `
      <div class="vr-modal-backdrop">
        <div class="vr-glass vr-modal-card" style="text-align:center;">
          <h2>Could Not Connect to Velocity Rush Server</h2>
          <p>${err.message || "Server unavailable"}</p>
          <button class="vr-btn vr-btn-primary" id="vr-err-home">Return to Game Center</button>
        </div>
      </div>
    `;
    uiLayer.querySelector("#vr-err-home").addEventListener("click", onExitToHome);
    return () => root.remove();
  }

  let profile = bundle.profile;
  let garage = bundle.garage;
  let selectedTrackId = "neon-city";
  let quickRaceMode = false;
  let activeChampionship = null;
  let raceCleanup = null;

  const engine = new GameEngine({
    canvas,
    graphicsQuality: profile.settings?.graphics_quality || "medium"
  });
  const audio = new AudioManager(profile.settings?.audio);
  const showroom = new ShowroomStage({ engine, canvas });

  const unlockAudioOnce = () => {
    audio.unlock();
    if (!raceCleanup) {
      audio.music?.setMode("menu");
    }
  };
  root.addEventListener("pointerdown", unlockAudioOnce, { once: true });

  async function saveProfilePatch(patch) {
    try {
      const updated = await api.vrPatchProfile({
        expected_revision: profile.revision,
        ...patch
      });
      profile = updated.profile;
      garage = updated.garage;
      return true;
    } catch (err) {
      if (err.status === 409) {
        showToast("Profile updated on another device — reloading latest!");
        const fresh = await api.vrGetProfile();
        profile = fresh.profile;
        garage = fresh.garage;
        return false;
      }
      showToast(err.message || "Save failed");
      return false;
    }
  }

  function clearRaceIfActive() {
    if (typeof raceCleanup === "function") {
      raceCleanup();
      raceCleanup = null;
    }
  }

  function setScreen(node) {
    uiLayer.innerHTML = "";
    if (node) uiLayer.appendChild(node);
  }

  function openMainMenu() {
    clearRaceIfActive();
    quickRaceMode = false;
    activeChampionship = null;

    const custom = mergeCustomization(
      profile.selected_car_id,
      garage.customizations[profile.selected_car_id]
    );
    showroom.mount(profile.selected_car_id, custom, { autoRotate: true, offsetX: -1.1 });
    audio.engine?.update({ active: false });
    audio.environment?.setEnvironment("neon-city", false);
    if (audio.ctx) audio.music?.setMode("menu");

    setScreen(
      renderMainMenu({
        profile,
        garage,
        onAction: (action) => {
          audio.unlock();
          audio.sfx?.playMenuClick();
          if (action === "quick-race") {
            quickRaceMode = true;
            openGarage({ forQuickRace: true });
          } else if (action === "championship") {
            openChampionship();
          } else if (action === "garage") {
            quickRaceMode = false;
            openGarage({ forQuickRace: false });
          } else if (action === "tracks") {
            quickRaceMode = false;
            openTrackSelection();
          } else if (action === "achievements") {
            openAchievements();
          } else if (action === "settings") {
            openSettings(() => openMainMenu());
          } else if (action === "exit-hub") {
            onExitToHome();
          }
        }
      })
    );
  }

  function openGarage({ forQuickRace = false } = {}) {
    clearRaceIfActive();
    const custom = mergeCustomization(
      profile.selected_car_id,
      garage.customizations[profile.selected_car_id]
    );
    showroom.mount(profile.selected_car_id, custom, { autoRotate: true, offsetX: 0 });

    setScreen(
      renderCarGarage({
        profile,
        garage,
        showroom,
        onSaveAndSelect: async (carId, nextCustom) => {
          audio.sfx?.playMenuClick();
          const ok = await saveProfilePatch({
            selected_car_id: carId,
            customizations: { [carId]: nextCustom }
          });
          if (ok) showToast(`Saved & equipped ${getVehicleSpec(carId).name}!`);
        },
        onContinueToRace: forQuickRace
          ? (carId) => {
              profile.selected_car_id = carId;
              openTrackSelection();
            }
          : null,
        onBack: () => {
          audio.sfx?.playMenuClick();
          openMainMenu();
        }
      })
    );
  }

  function openTrackSelection() {
    clearRaceIfActive();
    setScreen(
      renderTrackSelection({
        selectedTrackId,
        bestLaps: profile.best_laps || {},
        onSelectTrack: (trackId) => {
          audio.sfx?.playMenuClick();
          selectedTrackId = trackId;
          openRaceConfig();
        },
        onBack: () => {
          audio.sfx?.playMenuClick();
          if (quickRaceMode) openGarage({ forQuickRace: true });
          else openMainMenu();
        }
      })
    );
  }

  function openRaceConfig() {
    clearRaceIfActive();
    setScreen(
      renderRaceConfiguration({
        carId: profile.selected_car_id,
        trackId: selectedTrackId,
        settings: profile.settings,
        championshipContext: activeChampionship,
        onChangeCar: () => openGarage({ forQuickRace: true }),
        onChangeTrack: () => openTrackSelection(),
        onStartRace: (raceConfig) => {
          audio.sfx?.playMenuClick();
          startLiveRace(raceConfig);
        },
        onBack: () => {
          audio.sfx?.playMenuClick();
          if (activeChampionship) openChampionship();
          else openTrackSelection();
        }
      })
    );
  }

  async function openChampionship() {
    clearRaceIfActive();
    const championships = await api.vrListChampionships().catch(() => []);
    setScreen(
      renderChampionshipScreen({
        profile,
        championships,
        onStartNewCup: async (req) => {
          try {
            const created = await api.vrCreateChampionship(req);
            activeChampionship = created;
            selectedTrackId = created.track_sequence[0];
            profile.selected_car_id = created.car_id;
            openRaceConfig();
          } catch (err) {
            showToast(err.message || "Could not start championship");
          }
        },
        onContinueCup: (cup) => {
          activeChampionship = cup;
          selectedTrackId = cup.track_sequence[cup.current_race_index];
          profile.selected_car_id = cup.car_id;
          openRaceConfig();
        },
        onBack: () => openMainMenu()
      })
    );
  }

  async function openAchievements() {
    clearRaceIfActive();
    const [achievements, history, freshBundle] = await Promise.all([
      api.vrGetAchievements().catch(() => []),
      api.vrGetHistory().catch(() => []),
      api.vrGetProfile().catch(() => ({ profile, garage }))
    ]);
    profile = freshBundle.profile;
    garage = freshBundle.garage;

    setScreen(
      renderAchievementsScreen({
        profile,
        achievements,
        cosmeticRewards: serverConfig.cosmetic_rewards || [],
        history,
        onClaimReward: async (rewardId) => {
          try {
            const res = await api.vrClaimReward({
              reward_id: rewardId,
              expected_revision: profile.revision
            });
            profile = res.profile;
            garage = res.garage;
            audio.sfx?.playLapComplete();
            showToast("Cosmetic unlocked! Try it in the Car Garage!");
            openAchievements();
          } catch (err) {
            showToast(err.message || "Could not unlock reward");
          }
        },
        onBack: () => openMainMenu()
      })
    );
  }

  function openSettings(onDone) {
    setScreen(
      renderSettingsScreen({
        settings: profile.settings,
        onSaveSettings: async (nextSettings) => {
          engine.setGraphicsQuality(nextSettings.graphics_quality);
          audio.applySettings(nextSettings.audio);
          await saveProfilePatch({ settings: nextSettings });
          showToast("Settings saved!");
        },
        onBack: onDone
      })
    );
  }

  function startLiveRace(raceConfig) {
    clearRaceIfActive();
    engine.stopLoop();
    engine.clearScene();
    uiLayer.innerHTML = "";

    const gfx = profile.settings?.graphics_quality || "medium";
    const trackData = loadTrackAndEnvironment({
      trackId: raceConfig.trackId,
      scene: engine.scene,
      graphicsQuality: gfx
    });

    const lighting = new LightingManager({
      scene: engine.scene,
      renderer: engine.renderer,
      timeOfDay: raceConfig.timeOfDay,
      weather: raceConfig.weather,
      graphicsQuality: gfx
    });

    const weatherMgr = new WeatherManager({
      scene: engine.scene,
      weather: raceConfig.weather,
      graphicsQuality: gfx
    });

    const particles = new ParticleManager({
      scene: engine.scene,
      maxParticles: gfx === "low" ? 100 : gfx === "high" ? 280 : 200
    });

    const grid = RaceManager.createGrid(
      trackData,
      raceConfig.competitors,
      raceConfig.startPosition
    );

    const playerSpec = getVehicleSpec(raceConfig.carId);
    const playerCustom = mergeCustomization(
      raceConfig.carId,
      garage.customizations[raceConfig.carId]
    );
    const playerPhysics = new VehiclePhysics({
      vehicleSpec: playerSpec,
      x: grid.playerSlot.x,
      y: grid.playerSlot.y,
      z: grid.playerSlot.z,
      yaw: grid.playerSlot.yaw
    });
    playerPhysics.sampleIndex = grid.playerSlot.sampleIndex;
    playerPhysics.trackT = grid.playerSlot.t;

    const playerModel = VehicleFactory.create(raceConfig.carId, playerCustom);
    engine.scene.add(playerModel.root);
    const playerCtrl = new VehicleController({ physics: playerPhysics, model: playerModel });

    const aiController = new AIController({
      scene: engine.scene,
      count: raceConfig.competitors - 1,
      difficulty: raceConfig.difficulty,
      trackSpec: trackData.trackSpec,
      startingSlots: grid.aiSlots,
      spline: trackData.spline
    });

    const cameraMgr = new CameraManager({
      camera: engine.camera,
      distanceScale: profile.settings?.camera_distance || 1.0
    });
    cameraMgr.resetToPhysics(playerPhysics);

    let touchDrivingEnabled = prefersTouchControls();
    let pauseOverlay = null;
    let input;
    const hud = new RaceHUD({
      container: uiLayer,
      spline: trackData.spline,
      totalLaps: raceConfig.laps,
      totalCompetitors: raceConfig.competitors,
      checkpointsCount: trackData.checkpoints.length,
      showFps: Boolean(profile.settings?.show_fps),
      touchEnabled: touchDrivingEnabled,
      onPauseClick: () => togglePause(),
      onCameraClick: () => {
        if (raceMgr.phase !== RACE_PHASES.PAUSED) {
          const lbl = cameraMgr.cycleMode();
          hud.showEventToast(`📷 ${lbl}`, 1000);
        }
      },
      onResetClick: () => {
        if (raceMgr.phase === RACE_PHASES.RACING) {
          playerPhysics.resetToTrack(trackData.collision);
          hud.showEventToast("↺ Car Reset to Track", 1000);
        }
      },
      onToggleTouch: () => {
        touchDrivingEnabled = !touchDrivingEnabled;
        if (!touchDrivingEnabled) input?.clear();
        return touchDrivingEnabled;
      },
      onTouchControl: (key, pressed) => {
        input?.setTouchControl(key, pressed);
      }
    });

    audio.unlock();
    audio.environment?.setEnvironment(raceConfig.trackId, true);
    audio.music?.setMode(raceConfig.musicEnabled ? "race" : "off");

    const raceMgr = new RaceManager({
      config: raceConfig,
      trackData,
      playerPhysics,
      playerCarId: raceConfig.carId,
      aiDrivers: aiController.drivers,
      onCountdownTick: (label) => {
        hud.showCountdown(label);
        audio.sfx?.playCountdown(label);
      },
      onRaceEvent: (ev) => {
        if (ev.type === "checkpoint") {
          audio.sfx?.playCheckpoint();
        } else if (ev.type === "lap_complete") {
          audio.sfx?.playLapComplete();
          if (ev.isFinalLap) hud.showEventToast("🔥 FINAL LAP!", 2000);
          else if (ev.newBestLap) hud.showEventToast("⚡ NEW PERSONAL BEST LAP!", 1800);
          else hud.showEventToast(`✓ Lap ${ev.completedLap} Complete!`, 1400);
        } else if (ev.type === "collision") {
          audio.sfx?.playCollision();
          const intensity = ev.intensity || 10;
          particles.emitCollisionBurst(
            ev.x || playerPhysics.x,
            ev.y || playerPhysics.y + 0.5,
            ev.z || playerPhysics.z,
            intensity,
            Boolean(ev.flipped)
          );
          if (ev.involvesPlayer) {
            cameraMgr.addShake(ev.flipped ? 0.95 : Math.min(0.7, 0.22 + intensity * 0.028));
          }
          if (ev.flipped) {
            hud.showEventToast("💥 FLIP-OUT!", 1200);
          }
        } else if (ev.type === "position_up") {
          hud.showEventToast(`🚀 Moved into #${ev.position}!`, 1200);
        }
      },
      onFinish: async (results) => {
        audio.engine?.update({ active: false });
        if (results.playerPosition === 1) audio.sfx?.playVictory();
        else audio.sfx?.playLapComplete();

        let savedRecord = null;
        try {
          savedRecord = await api.vrRecordRace({
            track_id: raceConfig.trackId,
            car_id: raceConfig.carId,
            laps: raceConfig.laps,
            competitors: raceConfig.competitors,
            difficulty: raceConfig.difficulty,
            time_of_day: raceConfig.timeOfDay,
            weather: raceConfig.weather,
            player_position: results.playerPosition,
            total_time_ms: results.totalTimeMs,
            best_lap_ms: results.bestLapMs,
            average_lap_ms: results.averageLapMs,
            standings: results.standings,
            championship_id: activeChampionship?.championship_id || null
          });
          const fresh = await api.vrGetProfile();
          profile = fresh.profile;
          garage = fresh.garage;
        } catch {
          showToast("Race finished (offline — server record unavailable)");
        }

        if (activeChampionship) {
          try {
            activeChampionship = await api.vrAdvanceChampionship(
              activeChampionship.championship_id,
              {
                expected_revision: activeChampionship.revision,
                race_entry: {
                  race_index: activeChampionship.current_race_index,
                  track_id: raceConfig.trackId,
                  player_position: results.playerPosition,
                  points_awarded: 0,
                  total_time_ms: results.totalTimeMs,
                  standings: results.standings
                }
              }
            );
          } catch {
            // keep going cleanly
          }
        }

        const resultsNode = renderResultsScreen({
          results,
          savedRecord,
          raceConfig,
          championshipState: activeChampionship,
          onRaceAgain: () => startLiveRace(raceConfig),
          onNextChampionshipRace: () => {
            selectedTrackId = activeChampionship.track_sequence[activeChampionship.current_race_index];
            openRaceConfig();
          },
          onChangeCar: () => openGarage({ forQuickRace: true }),
          onChangeTrack: () => openTrackSelection(),
          onMainMenu: () => openMainMenu(),
          onExitHub: () => onExitToHome()
        });
        uiLayer.appendChild(resultsNode);
      }
    });

    input = new InputManager({
      onPause: () => togglePause(),
      onCameraToggle: () => {
        if (raceMgr.phase !== RACE_PHASES.PAUSED) {
          const lbl = cameraMgr.cycleMode();
          hud.showEventToast(`📷 ${lbl}`, 1000);
        }
      },
      onReset: () => {
        if (raceMgr.phase === RACE_PHASES.RACING) {
          playerPhysics.resetToTrack(trackData.collision);
          hud.showEventToast("↺ Car Reset to Track", 1000);
        }
      }
    });

    function togglePause() {
      if (raceMgr.phase === RACE_PHASES.FINISHED) return;
      if (pauseOverlay) {
        pauseOverlay.remove();
        pauseOverlay = null;
        raceMgr.setPaused(false);
        return;
      }
      raceMgr.setPaused(true);
      input.clear();
      audio.engine?.update({ active: false });

      pauseOverlay = renderPauseMenu({
        cameraLabel: cameraMgr.getModeLabel(),
        onResume: () => togglePause(),
        onRestart: () => startLiveRace(raceConfig),
        onToggleCamera: () => cameraMgr.cycleMode(),
        onOpenSettings: () => {
          pauseOverlay?.remove();
          pauseOverlay = null;
          openSettings(() => {
            uiLayer.innerHTML = "";
            uiLayer.appendChild(hud.root);
            togglePause();
          });
        },
        onQuitToMenu: () => openMainMenu()
      });
      uiLayer.appendChild(pauseOverlay);
    }

    // Fixed-step physics accumulator (60 Hz)
    const FIXED_DT = 1 / 60;
    let accum = 0;

    engine.startLoop((dt, totalTime) => {
      if (raceMgr.phase !== RACE_PHASES.PAUSED) {
        accum += dt;
        const pInput = input.getDrivingInput(dt);
        while (accum >= FIXED_DT) {
          raceMgr.step(FIXED_DT, pInput, aiController);
          accum -= FIXED_DT;
        }
        playerCtrl.syncVisual(dt);
        aiController.syncVisuals(dt);
        trackData.update(totalTime);
        weatherMgr.update(dt, playerPhysics);
        lighting.update(playerPhysics);

        if (raceMgr.phase === RACE_PHASES.RACING) {
          particles.emitTireEffect(playerPhysics);
          particles.emitFlipTrail(playerPhysics);
          for (const driver of aiController.drivers) {
            particles.emitFlipTrail(driver.physics);
            if (driver.physics.justCollided && driver.physics.isFlipping) {
              particles.emitCollisionBurst(
                driver.physics.x,
                driver.physics.y + 0.4,
                driver.physics.z,
                driver.physics.collisionIntensity || 12,
                true
              );
            }
          }
          if (playerPhysics.justCollided && playerPhysics.isFlipping) {
            particles.emitCollisionBurst(
              playerPhysics.x,
              playerPhysics.y + 0.4,
              playerPhysics.z,
              playerPhysics.collisionIntensity || 12,
              true
            );
          }
        }
        particles.update(dt);
      }

      cameraMgr.update(dt, playerPhysics);

      const isDrivingAudio =
        raceMgr.phase === RACE_PHASES.RACING || raceMgr.phase === RACE_PHASES.COUNTDOWN;
      audio.engine?.update({
        rpmNormalized: playerPhysics.rpmNormalized,
        speed: playerPhysics.speed,
        isDrifting: playerPhysics.isDrifting,
        isBraking: playerPhysics.isBraking,
        isElectric: playerSpec.vehicleClass === "electric",
        active: isDrivingAudio
      });

      hud.update({
        playerPhysics,
        lapState: raceMgr.lapManager.getState("player"),
        position: raceMgr.positionManager.getPosition("player"),
        elapsedMs: raceMgr.timer.elapsedMs,
        allRacers: raceMgr.allRacers,
        fps: engine.fps
      });
    });

    raceCleanup = () => {
      engine.stopLoop();
      input.dispose();
      hud.dispose();
      pauseOverlay?.remove();
      playerCtrl.dispose();
      engine.scene.remove(playerModel.root);
      aiController.dispose();
      particles.dispose();
      weatherMgr.dispose();
      lighting.dispose();
      trackData.dispose();
      audio.engine?.update({ active: false });
      audio.environment?.setEnvironment(raceConfig.trackId, false);
    };
  }

  openMainMenu();

  return () => {
    clearRaceIfActive();
    showroom.dispose();
    audio.dispose();
    engine.dispose();
    root.remove();
  };
}
