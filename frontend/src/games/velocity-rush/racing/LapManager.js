/**
 * Ordered Checkpoint & Directional Finish-Line Lap State Machine.
 * Pure JS module (safe for Node tests).
 *
 * Prevents:
 * - Counting laps without passing all checkpoints in order
 * - Wrong-way finish line crossings
 * - Duplicate triggers in consecutive frames
 */

export class LapManager {
  constructor({ checkpoints, finishLine, totalLaps = 3 }) {
    this.checkpoints = checkpoints;
    this.finishLine = finishLine;
    this.totalLaps = totalLaps;
    this.states = new Map();
  }

  registerRacer(racerId, startT = 0.98) {
    this.states.set(racerId, {
      racerId,
      currentLap: 1,
      completedLaps: 0,
      nextCheckpointIdx: 0,
      checkpointsPassedInLap: 0,
      finished: false,
      lapStartMs: 0,
      finishTimeMs: null,
      lapTimesMs: [],
      bestLapMs: null,
      lastT: startT,
      wrongWay: false
    });
  }

  getState(racerId) {
    return this.states.get(racerId);
  }

  updateRacer(racerId, physics, elapsedRaceMs) {
    const st = this.states.get(racerId);
    if (!st || st.finished) return { event: null, state: st };

    const cpCount = this.checkpoints.length;
    let event = null;

    // 1. Check wrong-way indicator against local track tangent
    if (physics.sampleIndex !== null && physics.speed > 4) {
      const fx = -Math.sin(physics.yaw);
      const fz = -Math.cos(physics.yaw);
      // Compare against spline tangent at nearest sample? TrackCollision doesn't store tangent directly on physics,
      // so compute from trackT delta!
    }

    // 2. Ordered checkpoint proximity + forward progress check
    if (st.nextCheckpointIdx < cpCount) {
      const cp = this.checkpoints[st.nextCheckpointIdx];
      const dx = physics.x - cp.position.x;
      const dz = physics.z - cp.position.z;
      const dist = Math.hypot(dx, dz);

      if (dist <= cp.radius) {
        // Confirm heading isn't completely backward
        const fx = -Math.sin(physics.yaw);
        const fz = -Math.cos(physics.yaw);
        const dirDot = fx * cp.tangent.x + fz * cp.tangent.z;
        if (dirDot > 0.15) {
          st.nextCheckpointIdx += 1;
          st.checkpointsPassedInLap += 1;
          event = { type: "checkpoint", checkpointIndex: st.nextCheckpointIdx, total: cpCount };
        }
      }
    }

    // 3. Finish line crossing detection (only when all checkpoints in current lap are passed)
    const prevT = st.lastT;
    const currT = physics.trackT;
    st.lastT = currT;

    // Detect forward wrap across t = 0 (e.g. prevT > 0.82 && currT < 0.18)
    const crossedForward = prevT > 0.82 && currT < 0.18;
    const crossedBackward = prevT < 0.18 && currT > 0.82;

    if (crossedBackward) {
      st.wrongWay = true;
    } else if (currT > prevT && currT - prevT < 0.3) {
      st.wrongWay = false;
    }

    if (crossedForward) {
      const fx = -Math.sin(physics.yaw);
      const fz = -Math.cos(physics.yaw);
      const finishDot = fx * this.finishLine.tangent.x + fz * this.finishLine.tangent.z;

      if (finishDot > 0.2 && st.checkpointsPassedInLap >= cpCount) {
        const lapDuration = Math.max(1000, Math.round(elapsedRaceMs - st.lapStartMs));
        st.lapTimesMs.push(lapDuration);
        if (st.bestLapMs === null || lapDuration < st.bestLapMs) {
          st.bestLapMs = lapDuration;
        }
        st.completedLaps += 1;
        st.lapStartMs = elapsedRaceMs;
        st.nextCheckpointIdx = 0;
        st.checkpointsPassedInLap = 0;

        if (st.completedLaps >= this.totalLaps) {
          st.finished = true;
          st.finishTimeMs = Math.round(elapsedRaceMs);
          event = { type: "race_finish", lapDuration, bestLapMs: st.bestLapMs };
        } else {
          st.currentLap = st.completedLaps + 1;
          event = {
            type: "lap_complete",
            completedLap: st.completedLaps,
            nextLap: st.currentLap,
            isFinalLap: st.currentLap === this.totalLaps,
            lapDuration
          };
        }
      }
    }

    return { event, state: st };
  }

  getNormalizedProgress(racerId, physics) {
    const st = this.states.get(racerId);
    if (!st) return 0;
    if (st.finished) {
      // Higher score for earlier finish time
      return this.totalLaps + 10 - (st.finishTimeMs || 0) * 1e-7;
    }
    // Before passing checkpoint 0 while still behind finish line (t > 0.85), treat t as negative start offset
    let effectiveT = physics.trackT;
    if (st.checkpointsPassedInLap === 0 && effectiveT > 0.78) {
      effectiveT -= 1.0;
    }
    return st.completedLaps + effectiveT;
  }
}
