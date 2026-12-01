/**
 * Complete Race Orchestrator:
 * Manages countdown (3, 2, 1, GO), fixed-step physics for player + AI, car collisions,
 * checkpoints, lap detection, position tracking, and race completion.
 */

import { VehiclePhysics } from "../vehicles/VehiclePhysics.js";
import { generateStartingGrid } from "./StartingGrid.js";
import { LapManager } from "./LapManager.js";
import { PositionManager } from "./PositionManager.js";
import { RaceTimer } from "./RaceTimer.js";
import { RACE_PHASES, computeFinalStandings } from "./RaceResults.js";

export class RaceManager {
  constructor({
    config,
    trackData,
    playerPhysics,
    playerName = "Player",
    playerCarId,
    aiDrivers,
    onCountdownTick,
    onRaceEvent,
    onFinish
  }) {
    this.config = config;
    this.trackData = trackData;
    this.playerPhysics = playerPhysics;
    this.aiDrivers = aiDrivers;
    this.onCountdownTick = onCountdownTick || (() => {});
    this.onRaceEvent = onRaceEvent || (() => {});
    this.onFinish = onFinish || (() => {});

    this.phase = RACE_PHASES.COUNTDOWN;
    this.countdownSeconds = 3.5;
    this.lastCountdownNum = 4;

    this.lapManager = new LapManager({
      checkpoints: trackData.checkpoints,
      finishLine: trackData.finishLine,
      totalLaps: config.laps
    });
    this.positionManager = new PositionManager(this.lapManager);
    this.timer = new RaceTimer();

    this.playerRacer = {
      id: "player",
      name: playerName,
      carId: playerCarId,
      isPlayer: true,
      physics: playerPhysics
    };

    this.allRacers = [
      this.playerRacer,
      ...aiDrivers.map((d) => ({
        id: d.id,
        name: d.name,
        carId: d.physics.spec.id,
        isPlayer: false,
        physics: d.physics
      }))
    ];

    for (const r of this.allRacers) {
      this.lapManager.registerRacer(r.id, r.physics.trackT);
    }

    this.lastPlayerPos = this.allRacers.length;
    this.lastBestLapMs = null;
    this._collisionEventCool = 0;
  }

  static createGrid(trackData, competitors, startPosition) {
    return generateStartingGrid({
      spline: trackData.spline,
      totalCompetitors: competitors,
      playerStartMode: startPosition
    });
  }

  setPaused(paused) {
    if (this.phase === RACE_PHASES.FINISHED) return;
    if (paused) {
      this._prePausePhase = this.phase;
      this.phase = RACE_PHASES.PAUSED;
      this.timer.pause();
    } else if (this.phase === RACE_PHASES.PAUSED) {
      this.phase = this._prePausePhase || RACE_PHASES.RACING;
      if (this.phase === RACE_PHASES.RACING) this.timer.start();
    }
  }

  step(dt, playerInput, aiController) {
    if (this.phase === RACE_PHASES.PAUSED || this.phase === RACE_PHASES.FINISHED) return;

    if (this.phase === RACE_PHASES.COUNTDOWN) {
      this.countdownSeconds -= dt;
      const num = Math.ceil(this.countdownSeconds);
      if (num !== this.lastCountdownNum && num >= 1 && num <= 3) {
        this.lastCountdownNum = num;
        this.onCountdownTick(String(num));
      }
      if (this.countdownSeconds <= 0.4) {
        this.phase = RACE_PHASES.RACING;
        this.timer.start();
        this.onCountdownTick("GO!");
      }
      return;
    }

    const elapsedMs = this.timer.tick(dt);

    // Step player & AI physics
    this.playerPhysics.step(
      dt,
      playerInput,
      this.trackData.collision,
      this.config.weather,
      this.config.steeringAssist
    );
    aiController.updatePhysics(
      dt,
      this.trackData.spline,
      this.trackData.collision,
      this.config.weather,
      this.allRacers
    );

    // Pairwise collisions — hard hits flip the impacted car off the road
    let bestCollision = null;
    for (let i = 0; i < this.allRacers.length; i++) {
      for (let j = i + 1; j < this.allRacers.length; j++) {
        const ri = this.allRacers[i];
        const rj = this.allRacers[j];
        const result = VehiclePhysics.resolveCarCollision(ri.physics, rj.physics, {
          aIsPlayer: ri.isPlayer,
          bIsPlayer: rj.isPlayer
        });
        if (!result.hit) continue;
        if (!bestCollision || result.intensity > bestCollision.intensity) {
          bestCollision = {
            ...result,
            involvesPlayer: ri.isPlayer || rj.isPlayer
          };
        }
      }
    }
    if (this._collisionEventCool > 0) this._collisionEventCool -= dt;
    if (bestCollision && (bestCollision.flipped || this._collisionEventCool <= 0)) {
      this._collisionEventCool = bestCollision.flipped ? 0.9 : 0.32;
      this.onRaceEvent({
        type: "collision",
        intensity: bestCollision.intensity,
        flipped: bestCollision.flipped,
        involvesPlayer: bestCollision.involvesPlayer,
        x: bestCollision.flipX,
        y: bestCollision.flipY,
        z: bestCollision.flipZ
      });
    }

    // Update checkpoints & laps for all racers
    for (const racer of this.allRacers) {
      const { event } = this.lapManager.updateRacer(racer.id, racer.physics, elapsedMs);
      if (racer.isPlayer && event) {
        if (event.type === "lap_complete") {
          if (this.lastBestLapMs === null || event.lapDuration < this.lastBestLapMs) {
            this.lastBestLapMs = event.lapDuration;
            event.newBestLap = true;
          }
        }
        this.onRaceEvent(event);
      }
    }

    // Update live positions
    const ordered = this.positionManager.update(this.allRacers);
    const pPos = this.positionManager.getPosition("player");
    if (pPos !== this.lastPlayerPos) {
      if (pPos < this.lastPlayerPos && elapsedMs > 2500) {
        this.onRaceEvent({ type: "position_up", position: pPos });
      }
      this.lastPlayerPos = pPos;
    }

    // Check player race completion
    const playerState = this.lapManager.getState("player");
    if (playerState?.finished) {
      this.phase = RACE_PHASES.FINISHED;
      this.timer.pause();
      const standings = computeFinalStandings({
        orderedRacers: ordered,
        lapManager: this.lapManager,
        raceElapsedMs: elapsedMs
      });
      const avgLap = Math.round(
        playerState.lapTimesMs.reduce((a, b) => a + b, 0) /
          Math.max(1, playerState.lapTimesMs.length)
      );
      this.onFinish({
        playerPosition: pPos,
        totalTimeMs: playerState.finishTimeMs,
        bestLapMs: playerState.bestLapMs,
        averageLapMs: avgLap,
        standings
      });
    }
  }
}
