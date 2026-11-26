/**
 * Race State Machine & Final Standings Calculator.
 * Pure JS module (safe for Node tests).
 */

export const RACE_PHASES = {
  COUNTDOWN: "countdown",
  RACING: "racing",
  PAUSED: "paused",
  FINISHED: "finished"
};

export function computeFinalStandings({ orderedRacers, lapManager, raceElapsedMs }) {
  return orderedRacers.map((racer, idx) => {
    const st = lapManager.getState(racer.id);
    let totalTimeMs = st?.finishTimeMs;
    if (!totalTimeMs) {
      // Estimate remaining time cleanly for AI still finishing when player finishes
      const prog = Math.max(0.1, lapManager.getNormalizedProgress(racer.id, racer.physics));
      const estTotal = Math.round((raceElapsedMs / prog) * lapManager.totalLaps);
      totalTimeMs = Math.max(Math.round(raceElapsedMs) + (idx + 1) * 450, estTotal);
    }
    const bestLapMs =
      st?.bestLapMs || Math.max(1000, Math.round(totalTimeMs / Math.max(1, lapManager.totalLaps)));

    return {
      name: racer.name,
      car_id: racer.carId,
      is_player: Boolean(racer.isPlayer),
      position: idx + 1,
      total_time_ms: totalTimeMs,
      best_lap_ms: bestLapMs
    };
  });
}
