/**
 * Procedural Web Audio — engine hum, pickups, escalating pulse music.
 */
export class NeonAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.sfxGain = null;
    this._engine = null;
    this._musicTimer = null;
    this._step = 0;
    this.hype = 0;
    this.enabled = true;
  }

  async unlock() {
    if (this.ctx) {
      if (this.ctx.state === "suspended") await this.ctx.resume();
      return;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new Ctx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.7;
    this.master.connect(this.ctx.destination);
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.22;
    this.musicGain.connect(this.master);
    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.45;
    this.sfxGain.connect(this.master);
    this._startMusic();
  }

  _tone(freq, dur, type = "square", gain = 0.2, when = 0) {
    if (!this.ctx) return;
    const t0 = this.ctx.currentTime + when;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    o.connect(g);
    g.connect(this.sfxGain);
    o.start(t0);
    o.stop(t0 + dur + 0.02);
  }

  blip() {
    this._tone(880, 0.08, "triangle", 0.18);
    this._tone(1320, 0.1, "sine", 0.12, 0.05);
  }

  success() {
    [523, 659, 784, 1046].forEach((f, i) => this._tone(f, 0.15, "square", 0.14, i * 0.08));
  }

  fanfare() {
    [392, 523, 659, 784, 1046].forEach((f, i) => this._tone(f, 0.22, "sawtooth", 0.12, i * 0.1));
  }

  setEngine(speed, inCar) {
    if (!this.ctx) return;
    if (!inCar || Math.abs(speed) < 0.5) {
      if (this._engine) {
        this._engine.gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.1);
      }
      return;
    }
    if (!this._engine) {
      const o = this.ctx.createOscillator();
      const f = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      o.type = "sawtooth";
      f.type = "lowpass";
      f.frequency.value = 400;
      g.gain.value = 0.001;
      o.connect(f);
      f.connect(g);
      g.connect(this.sfxGain);
      o.start();
      this._engine = { o, f, gain: g };
    }
    const rpm = 80 + Math.abs(speed) * 18;
    this._engine.o.frequency.setTargetAtTime(rpm, this.ctx.currentTime, 0.05);
    this._engine.f.frequency.setTargetAtTime(300 + Math.abs(speed) * 25, this.ctx.currentTime, 0.08);
    this._engine.gain.gain.setTargetAtTime(0.04 + Math.min(0.12, Math.abs(speed) * 0.004), this.ctx.currentTime, 0.05);
  }

  setHype(h) {
    this.hype = h;
    if (this.musicGain) {
      this.musicGain.gain.setTargetAtTime(0.18 + h * 0.2, this.ctx.currentTime, 0.3);
    }
  }

  _startMusic() {
    const chords = [
      [110, 164, 196],
      [123, 185, 246],
      [130, 196, 261],
      [98, 146, 196],
    ];
    const tick = () => {
      if (!this.ctx) return;
      const chord = chords[this._step % chords.length];
      const tempo = 0.28 - this.hype * 0.08;
      chord.forEach((f, i) => {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = i === 0 ? "triangle" : "square";
        o.frequency.value = f * (1 + this.hype * 0.5);
        g.gain.value = 0.04;
        g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + tempo * 0.9);
        o.connect(g);
        g.connect(this.musicGain);
        o.start();
        o.stop(this.ctx.currentTime + tempo);
      });
      // Hi-hat noise
      const nLen = Math.floor(this.ctx.sampleRate * 0.04);
      const buf = this.ctx.createBuffer(1, nLen, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < nLen; i++) data[i] = Math.random() * 2 - 1;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      const ng = this.ctx.createGain();
      ng.gain.value = 0.03 + this.hype * 0.04;
      src.connect(ng);
      ng.connect(this.musicGain);
      src.start();
      this._step += 1;
      this._musicTimer = setTimeout(tick, tempo * 1000);
    };
    tick();
  }

  dispose() {
    if (this._musicTimer) clearTimeout(this._musicTimer);
    try {
      this.ctx?.close();
    } catch {
      /* ignore */
    }
    this.ctx = null;
  }
}
