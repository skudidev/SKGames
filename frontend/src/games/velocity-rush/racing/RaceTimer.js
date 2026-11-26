/**
 * Race Timer & Formatting Helpers.
 */

export function formatRaceTime(ms) {
  if (ms === null || ms === undefined || Number.isNaN(ms)) return "--:--.--";
  const safe = Math.max(0, Math.round(ms));
  const mins = Math.floor(safe / 60000);
  const secs = Math.floor((safe % 60000) / 1000);
  const hundredths = Math.floor((safe % 1000) / 10);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}.${String(hundredths).padStart(2, "0")}`;
}

export class RaceTimer {
  constructor() {
    this.elapsedMs = 0;
    this.running = false;
  }

  start() {
    this.running = true;
  }

  pause() {
    this.running = false;
  }

  reset() {
    this.elapsedMs = 0;
    this.running = false;
  }

  tick(dtSeconds) {
    if (this.running) {
      this.elapsedMs += dtSeconds * 1000;
    }
    return this.elapsedMs;
  }
}
