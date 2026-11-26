/** Original Web Audio SFX for Palace Runner. */
export class Sfx {
  constructor() {
    this.ctx = null;
  }

  unlock() {
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (this.ctx.state === "suspended") this.ctx.resume();
  }

  _beep(freq, dur, type = "square", gain = 0.04) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g);
    g.connect(this.ctx.destination);
    o.start(t);
    o.stop(t + dur);
  }

  jump() {
    this._beep(220, 0.08, "triangle", 0.05);
    this._beep(330, 0.1, "triangle", 0.04);
  }
  land() {
    this._beep(90, 0.06, "sine", 0.05);
  }
  step() {
    this._beep(120 + Math.random() * 40, 0.03, "triangle", 0.02);
  }
  clash() {
    this._beep(600, 0.05, "sawtooth", 0.04);
    this._beep(180, 0.08, "square", 0.03);
  }
  hurt() {
    this._beep(160, 0.12, "sawtooth", 0.05);
  }
  potion() {
    this._beep(440, 0.08, "sine", 0.04);
    this._beep(660, 0.12, "sine", 0.04);
  }
  gate() {
    this._beep(80, 0.2, "sawtooth", 0.035);
  }
  win() {
    [523, 659, 784, 1046].forEach((f, i) => {
      setTimeout(() => this._beep(f, 0.15, "triangle", 0.05), i * 120);
    });
  }
}
