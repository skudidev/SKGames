/**
 * Original Synthesized Engine & Tire Audio via Web Audio API.
 * Responds dynamically to RPM, speed, acceleration load, braking & drifting.
 */

export class EngineAudio {
  constructor(ctx, destination) {
    this.ctx = ctx;
    this.gainNode = ctx.createGain();
    this.gainNode.gain.value = 0;
    this.gainNode.connect(destination);

    this.filter = ctx.createBiquadFilter();
    this.filter.type = "lowpass";
    this.filter.frequency.value = 320;
    this.filter.connect(this.gainNode);

    this.osc1 = ctx.createOscillator();
    this.osc1.type = "sawtooth";
    this.osc1.frequency.value = 55;

    this.osc2 = ctx.createOscillator();
    this.osc2.type = "triangle";
    this.osc2.frequency.value = 110;

    this.osc1.connect(this.filter);
    this.osc2.connect(this.filter);
    this.osc1.start();
    this.osc2.start();

    // Tire screech filtered noise
    const bufSize = ctx.sampleRate;
    const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

    this.screechSrc = ctx.createBufferSource();
    this.screechSrc.buffer = noiseBuf;
    this.screechSrc.loop = true;

    this.screechFilter = ctx.createBiquadFilter();
    this.screechFilter.type = "bandpass";
    this.screechFilter.frequency.value = 1250;
    this.screechFilter.Q.value = 3.2;

    this.screechGain = ctx.createGain();
    this.screechGain.gain.value = 0;

    this.screechSrc.connect(this.screechFilter);
    this.screechFilter.connect(this.screechGain);
    this.screechGain.connect(destination);
    this.screechSrc.start();
  }

  update({ rpmNormalized = 0.2, speed = 0, isDrifting = false, isBraking = false, isElectric = false, active = false }) {
    const now = this.ctx.currentTime;
    if (!active) {
      this.gainNode.gain.setTargetAtTime(0, now, 0.08);
      this.screechGain.gain.setTargetAtTime(0, now, 0.05);
      return;
    }

    const baseHz = isElectric ? 95 + rpmNormalized * 240 : 48 + rpmNormalized * 115;
    this.osc1.type = isElectric ? "sine" : "sawtooth";
    this.osc1.frequency.setTargetAtTime(baseHz, now, 0.05);
    this.osc2.frequency.setTargetAtTime(baseHz * (isElectric ? 1.5 : 2.02), now, 0.05);
    this.filter.frequency.setTargetAtTime(220 + rpmNormalized * 680, now, 0.06);

    const engineVol = isElectric ? 0.14 : 0.17;
    this.gainNode.gain.setTargetAtTime(engineVol, now, 0.06);

    const tireLevel = isDrifting
      ? 0.09
      : isBraking && Math.abs(speed) > 15
      ? 0.035
      : 0;
    this.screechGain.gain.setTargetAtTime(tireLevel, now, 0.04);
  }

  dispose() {
    try {
      this.osc1.stop();
      this.osc2.stop();
      this.screechSrc.stop();
    } catch {
      // already stopped
    }
  }
}
