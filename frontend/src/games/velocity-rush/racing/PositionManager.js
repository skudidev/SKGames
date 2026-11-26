/**
 * Continuous Race Position Calculator.
 * Pure JS module (safe for Node tests).
 */

export class PositionManager {
  constructor(lapManager) {
    this.lapManager = lapManager;
    this.positions = new Map(); // racerId -> 1..N
    this.orderedRacers = [];
  }

  update(racers) {
    const scored = racers.map((r) => ({
      racer: r,
      progress: this.lapManager.getNormalizedProgress(r.id, r.physics)
    }));
    scored.sort((a, b) => b.progress - a.progress);

    this.orderedRacers = scored.map((s) => s.racer);
    scored.forEach((s, idx) => {
      this.positions.set(s.racer.id, idx + 1);
    });
    return this.orderedRacers;
  }

  getPosition(racerId) {
    return this.positions.get(racerId) || 1;
  }
}
