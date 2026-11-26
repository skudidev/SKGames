/**
 * Original Synthesized Racing & UI Sound Effects via Web Audio API.
 */

export class SoundEffects {
  constructor(ctx, destination) {
    this.ctx = ctx;
    this.destination = destination;
  }

  _tone(freqStart, freqEnd, dur, type = "sine", gainVal = 0.16, delay = 0) {
    if (this.ctx.state !== "running") return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
    }
    g.gain.setValueAtTime(gainVal, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g);
    g.connect(this.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  playMenuClick() {
    this._tone(540, 680, 0.06, "triangle", 0.1);
  }

  playCountdown(label) {
    if (label === "GO!") {
      this._tone(784, 1046.5, 0.32, "triangle", 0.22);
    } else {
      this._tone(440, 440, 0.16, "sine", 0.18);
    }
  }

  playCheckpoint() {
    this._tone(659.25, 880, 0.12, "triangle", 0.13);
  }

  playLapComplete() {
    this._tone(523.25, 523.25, 0.12, "triangle", 0.16, 0);
    this._tone(659.25, 659.25, 0.12, "triangle", 0.16, 0.1);
    this._tone(783.99, 1046.5, 0.22, "triangle", 0.18, 0.2);
  }

  playCollision() {
    this._tone(130, 55, 0.12, "sawtooth", 0.14);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => this._tone(f, f, 0.26, "triangle", 0.18, i * 0.11));
  }
}
