/**
 * Original Procedural Environmental Ambience (City, Mountain, Lake, Desert, Island, Snow).
 */

export class EnvironmentAudio {
  constructor(ctx, destination) {
    this.ctx = ctx;
    this.gainNode = ctx.createGain();
    this.gainNode.gain.value = 0;
    this.gainNode.connect(destination);

    const bufSize = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

    this.src = ctx.createBufferSource();
    this.src.buffer = buf;
    this.src.loop = true;

    this.filter = ctx.createBiquadFilter();
    this.filter.type = "lowpass";
    this.filter.frequency.value = 340;

    this.src.connect(this.filter);
    this.filter.connect(this.gainNode);
    this.src.start();
  }

  setEnvironment(trackId, active) {
    const now = this.ctx.currentTime;
    if (!active) {
      this.gainNode.gain.setTargetAtTime(0, now, 0.1);
      return;
    }
    const freqMap = {
      "neon-city": 210,
      "alpine-mountain": 480,
      "crystal-lake": 340,
      "golden-desert": 520,
      "tropical-island": 390,
      "snow-valley": 440
    };
    this.filter.frequency.setTargetAtTime(freqMap[trackId] || 320, now, 0.25);
    this.gainNode.gain.setTargetAtTime(0.06, now, 0.25);
  }

  dispose() {
    try {
      this.src.stop();
    } catch {
      // ignore
    }
  }
}
