/**
 * Original Algorithmic Synth-Arcade Background Music Sequencer.
 * Composed specifically for Velocity Rush 3D; zero copyrighted melodies.
 */

const MENU_NOTES = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 293.66, 392.0];
const RACE_NOTES = [293.66, 349.23, 440.0, 523.25, 440.0, 587.33, 523.25, 392.0];
const BASS_NOTES = [130.81, 130.81, 146.83, 146.83, 174.61, 174.61, 196.0, 196.0];

export class MusicManager {
  constructor(ctx, destination) {
    this.ctx = ctx;
    this.destination = destination;
    this.mode = "off"; // off | menu | race
    this.step = 0;
    this._timer = null;
  }

  setMode(mode) {
    if (this.mode === mode) return;
    this.mode = mode;
    if (this._timer) {
      clearInterval(this._timer);
      this._timer = null;
    }
    if (mode === "off") return;

    const intervalMs = mode === "race" ? 210 : 340;
    this._timer = setInterval(() => this._tick(), intervalMs);
  }

  _tick() {
    if (this.ctx.state !== "running" || this.mode === "off") return;
    const now = this.ctx.currentTime;
    const notes = this.mode === "race" ? RACE_NOTES : MENU_NOTES;
    const idx = this.step % notes.length;

    // Lead synth pulse
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = this.mode === "race" ? "triangle" : "sine";
    osc.frequency.setValueAtTime(notes[idx], now);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain);
    gain.connect(this.destination);
    osc.start(now);
    osc.stop(now + 0.24);

    // Subtle bass pulse on even steps
    if (this.step % 2 === 0) {
      const bOsc = this.ctx.createOscillator();
      const bGain = this.ctx.createGain();
      bOsc.type = "sine";
      bOsc.frequency.setValueAtTime(BASS_NOTES[idx], now);
      bGain.gain.setValueAtTime(0.08, now);
      bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      bOsc.connect(bGain);
      bGain.connect(this.destination);
      bOsc.start(now);
      bOsc.stop(now + 0.35);
    }

    this.step += 1;
  }

  dispose() {
    this.setMode("off");
  }
}
