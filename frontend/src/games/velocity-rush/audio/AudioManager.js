/**
 * Unified Web Audio Manager coordinating Master, Engine, Music, Ambient & SFX channels.
 */

import { EngineAudio } from "./EngineAudio.js";
import { EnvironmentAudio } from "./EnvironmentAudio.js";
import { MusicManager } from "./MusicManager.js";
import { SoundEffects } from "./SoundEffects.js";

export class AudioManager {
  constructor(initialSettings = {}) {
    this.settings = {
      muted: Boolean(initialSettings.muted),
      master_volume: initialSettings.master_volume ?? 0.75,
      engine_volume: initialSettings.engine_volume ?? 0.7,
      music_volume: initialSettings.music_volume ?? 0.55,
      ambient_volume: initialSettings.ambient_volume ?? 0.6,
      sfx_volume: initialSettings.sfx_volume ?? 0.8
    };
    this.ctx = null;
    this.masterGain = null;
    this.engineGain = null;
    this.musicGain = null;
    this.ambientGain = null;
    this.sfxGain = null;

    this.engine = null;
    this.environment = null;
    this.music = null;
    this.sfx = null;
  }

  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.engineGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.ambientGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.engineGain.connect(this.masterGain);
      this.musicGain.connect(this.masterGain);
      this.ambientGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.engine = new EngineAudio(this.ctx, this.engineGain);
      this.environment = new EnvironmentAudio(this.ctx, this.ambientGain);
      this.music = new MusicManager(this.ctx, this.musicGain);
      this.sfx = new SoundEffects(this.ctx, this.sfxGain);
      this.applySettings(this.settings);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  applySettings(next) {
    this.settings = { ...this.settings, ...next };
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(
      this.settings.muted ? 0 : this.settings.master_volume,
      now,
      0.04
    );
    this.engineGain.gain.setTargetAtTime(this.settings.engine_volume, now, 0.04);
    this.musicGain.gain.setTargetAtTime(this.settings.music_volume, now, 0.04);
    this.ambientGain.gain.setTargetAtTime(this.settings.ambient_volume, now, 0.04);
    this.sfxGain.gain.setTargetAtTime(this.settings.sfx_volume, now, 0.04);
  }

  dispose() {
    this.engine?.dispose();
    this.environment?.dispose();
    this.music?.dispose();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
