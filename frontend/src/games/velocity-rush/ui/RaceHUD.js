/**
 * Velocity Rush 3D — Live Race HUD (Lap, Checkpoints, Position, Timer, Speedo/RPM, Minimap, Popups).
 */

import { formatRaceTime } from "../racing/RaceTimer.js";

function ordinal(n) {
  if (n === 1) return "1st";
  if (n === 2) return "2nd";
  if (n === 3) return "3rd";
  return `${n}th`;
}

export class RaceHUD {
  constructor({
    container,
    spline,
    totalLaps,
    totalCompetitors,
    checkpointsCount,
    showFps = false,
    touchEnabled = false,
    onPauseClick,
    onCameraClick,
    onResetClick,
    onToggleTouch,
    onTouchControl
  }) {
    this.container = container;
    this.spline = spline;
    this.totalLaps = totalLaps;
    this.totalCompetitors = totalCompetitors;
    this.checkpointsCount = checkpointsCount;
    this.showFps = showFps;
    this.touchEnabled = touchEnabled;
    this.onTouchControl = onTouchControl || (() => {});

    this.root = document.createElement("div");
    this.root.innerHTML = `
      <div class="vr-hud-top">
        <!-- Upper Left -->
        <div class="vr-hud-box vr-hud-lapbox" style="justify-self:start;">
          <div style="font-size:0.72rem;font-weight:800;color:#94a3b8;">LAP & CHECKPOINTS</div>
          <div style="font-size:1.3rem;font-weight:900;" id="hud-lap">Lap 1 / ${totalLaps}</div>
          <div style="font-size:0.78rem;color:#7dd3fc;font-weight:800;" id="hud-cp">Checkpoint 0 / ${checkpointsCount}</div>
        </div>

        <!-- Upper Center -->
        <div class="vr-hud-box vr-hud-pos">
          <div style="font-size:0.72rem;font-weight:800;color:#94a3b8;">POSITION</div>
          <div style="font-size:1.65rem;font-weight:900;color:#fde047;" id="hud-pos">1st / ${totalCompetitors}</div>
        </div>

        <!-- Upper Right -->
        <div class="vr-hud-box vr-hud-timebox" style="justify-self:end;text-align:right;display:flex;align-items:center;gap:8px;">
          <div>
            <div style="font-size:0.72rem;font-weight:800;color:#94a3b8;">RACE TIME</div>
            <div style="font-size:1.2rem;font-weight:900;font-variant-numeric:tabular-nums;" id="hud-time">00:00.00</div>
            <div style="font-size:0.74rem;color:#86efac;font-weight:800;" id="hud-best">Best: --:--.--</div>
            ${showFps ? `<div style="font-size:0.7rem;color:#38bdf8;font-weight:800;" id="hud-fps">60 FPS</div>` : ""}
          </div>
          <div style="display:flex;flex-direction:column;gap:5px;">
            <button class="vr-btn vr-btn-ghost vr-btn-sm vr-interactive" id="hud-pause-btn" title="Pause (Esc)">⏸</button>
            <button class="vr-btn vr-btn-ghost vr-btn-sm vr-interactive" id="hud-touch-btn" title="Toggle On-Screen Controls">${touchEnabled ? "📱" : "⌨️"}</button>
          </div>
        </div>
      </div>

      <!-- Bottom Left Minimap -->
      <div class="vr-minimap-wrap vr-hud-box" style="padding:7px;">
        <canvas id="hud-minimap" width="150" height="150" style="display:block;"></canvas>
      </div>

      <!-- Bottom Center Speedometer -->
      <div class="vr-hud-speedo vr-hud-box">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;">
          <div>
            <span style="font-size:2rem;font-weight:900;font-variant-numeric:tabular-nums;" id="hud-speed">0</span>
            <span style="font-size:0.8rem;font-weight:800;color:#94a3b8;">KM/H</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span id="hud-drift" class="vr-pill vr-pill-gold" style="display:none;">DRIFT!</span>
            <span style="font-size:1.3rem;font-weight:900;color:#38bdf8;" id="hud-gear">N</span>
          </div>
        </div>
        <div class="vr-rpm-bar"><div class="vr-rpm-fill" id="hud-rpm" style="width:20%;"></div></div>
      </div>

      <!-- On-Screen Touch Driving Controls (Phones, Tablets, iPads) -->
      <div class="vr-touch-controls" id="vr-touch-controls" style="display:${touchEnabled ? "flex" : "none"};">
        <div class="vr-touch-steer-group">
          <button type="button" class="vr-pedal vr-pedal-steer" data-tctl="left" aria-label="Steer Left">◀</button>
          <button type="button" class="vr-pedal vr-pedal-steer" data-tctl="right" aria-label="Steer Right">▶</button>
        </div>

        <div class="vr-touch-right-group">
          <div style="display:flex;gap:8px;justify-content:flex-end;">
            <button type="button" class="vr-btn vr-btn-ghost vr-btn-sm vr-interactive" id="hud-cam-btn">📷 Cam</button>
            <button type="button" class="vr-btn vr-btn-ghost vr-btn-sm vr-interactive" id="hud-reset-btn">↺ Reset</button>
          </div>
          <div class="vr-touch-pedals">
            <button type="button" class="vr-pedal vr-pedal-drift" data-tctl="drift">⚡ Drift</button>
            <button type="button" class="vr-pedal vr-pedal-brake" data-tctl="brake">▼ Brake</button>
            <button type="button" class="vr-pedal vr-pedal-gas" data-tctl="gas">▲ Gas</button>
          </div>
        </div>
      </div>

      <div id="hud-countdown" class="vr-countdown-banner" style="display:none;"></div>
      <div id="hud-toast-wrap"></div>
    `;
    this.container.appendChild(this.root);

    this.lapEl = this.root.querySelector("#hud-lap");
    this.cpEl = this.root.querySelector("#hud-cp");
    this.posEl = this.root.querySelector("#hud-pos");
    this.timeEl = this.root.querySelector("#hud-time");
    this.bestEl = this.root.querySelector("#hud-best");
    this.fpsEl = this.root.querySelector("#hud-fps");
    this.speedEl = this.root.querySelector("#hud-speed");
    this.gearEl = this.root.querySelector("#hud-gear");
    this.rpmEl = this.root.querySelector("#hud-rpm");
    this.driftEl = this.root.querySelector("#hud-drift");
    this.countdownEl = this.root.querySelector("#hud-countdown");
    this.toastWrap = this.root.querySelector("#hud-toast-wrap");
    this.touchControlsEl = this.root.querySelector("#vr-touch-controls");
    this.touchToggleBtn = this.root.querySelector("#hud-touch-btn");

    this.root.querySelector("#hud-pause-btn").addEventListener("click", onPauseClick);
    this.root.querySelector("#hud-cam-btn").addEventListener("click", () => onCameraClick?.());
    this.root.querySelector("#hud-reset-btn").addEventListener("click", () => onResetClick?.());
    this.touchToggleBtn.addEventListener("click", () => {
      const next = onToggleTouch?.();
      if (typeof next === "boolean") {
        this.setTouchEnabled(next);
      }
    });

    // Multi-touch safe pedal bindings
    this.root.querySelectorAll("[data-tctl]").forEach((btn) => {
      const key = btn.dataset.tctl;
      const press = (e) => {
        e.preventDefault();
        btn.classList.add("active");
        this.onTouchControl(key, true);
      };
      const release = (e) => {
        e.preventDefault();
        btn.classList.remove("active");
        this.onTouchControl(key, false);
      };
      btn.addEventListener("pointerdown", press);
      btn.addEventListener("pointerup", release);
      btn.addEventListener("pointercancel", release);
      btn.addEventListener("pointerleave", release);
    });

    this.mapCanvas = this.root.querySelector("#hud-minimap");
    this.mapCtx = this.mapCanvas.getContext("2d");
    this._prepareMinimapTransform();
  }

  setTouchEnabled(enabled) {
    this.touchEnabled = Boolean(enabled);
    this.touchControlsEl.style.display = this.touchEnabled ? "flex" : "none";
    this.touchToggleBtn.textContent = this.touchEnabled ? "📱" : "⌨️";
  }

  _prepareMinimapTransform() {
    const pts = this.spline.samples.map((s) => s.position);
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const p of pts) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.z < minZ) minZ = p.z;
      if (p.z > maxZ) maxZ = p.z;
    }
    const pad = 14;
    const span = Math.max(maxX - minX, maxZ - minZ, 1);
    this._mapMinX = minX;
    this._mapMinZ = minZ;
    this._mapPad = pad;
    this._mapScale = (150 - pad * 2) / span;
  }

  _toMap(x, z) {
    return {
      mx: this._mapPad + (x - this._mapMinX) * this._mapScale,
      my: this._mapPad + (z - this._mapMinZ) * this._mapScale
    };
  }

  showCountdown(text) {
    this.countdownEl.textContent = text;
    this.countdownEl.style.display = "block";
    if (text === "GO!") {
      setTimeout(() => {
        if (this.countdownEl) this.countdownEl.style.display = "none";
      }, 850);
    }
  }

  showEventToast(text, durationMs = 1500) {
    this.toastWrap.innerHTML = `<div class="vr-event-toast">${text}</div>`;
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      if (this.toastWrap) this.toastWrap.innerHTML = "";
    }, durationMs);
  }

  update({ playerPhysics, lapState, position, elapsedMs, allRacers, fps }) {
    if (lapState) {
      this.lapEl.textContent = `Lap ${Math.min(this.totalLaps, lapState.currentLap)} / ${this.totalLaps}`;
      this.cpEl.textContent = lapState.wrongWay
        ? "⚠️ WRONG WAY!"
        : `Checkpoint ${lapState.checkpointsPassedInLap} / ${this.checkpointsCount}`;
      this.cpEl.style.color = lapState.wrongWay ? "#f87171" : "#7dd3fc";
      if (lapState.bestLapMs) {
        this.bestEl.textContent = `Best: ${formatRaceTime(lapState.bestLapMs)}`;
      }
    }

    this.posEl.textContent = `${ordinal(position)} / ${this.totalCompetitors}`;
    this.timeEl.textContent = formatRaceTime(elapsedMs);
    this.speedEl.textContent = String(playerPhysics.getDisplayKmh());
    this.gearEl.textContent = playerPhysics.getGear();
    this.rpmEl.style.width = `${Math.round(playerPhysics.rpmNormalized * 100)}%`;
    this.driftEl.style.display = playerPhysics.isDrifting ? "inline-flex" : "none";
    if (this.fpsEl) this.fpsEl.textContent = `${fps} FPS`;

    this._drawMinimap(allRacers);
  }

  _drawMinimap(allRacers) {
    const ctx = this.mapCtx;
    ctx.clearRect(0, 0, 150, 150);

    // Track loop
    ctx.beginPath();
    const samples = this.spline.samples;
    for (let i = 0; i < samples.length; i += 4) {
      const { mx, my } = this._toMap(samples[i].position.x, samples[i].position.z);
      if (i === 0) ctx.moveTo(mx, my);
      else ctx.lineTo(mx, my);
    }
    ctx.closePath();
    ctx.strokeStyle = "rgba(148, 163, 184, 0.7)";
    ctx.lineWidth = 4.5;
    ctx.stroke();

    // Start line marker
    const s0 = this._toMap(samples[0].position.x, samples[0].position.z);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(s0.mx - 3, s0.my - 3, 6, 6);

    // AI dots
    for (const r of allRacers) {
      if (r.isPlayer) continue;
      const { mx, my } = this._toMap(r.physics.x, r.physics.z);
      ctx.beginPath();
      ctx.arc(mx, my, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = "#fb923c";
      ctx.fill();
    }

    // Player dot
    const player = allRacers.find((r) => r.isPlayer);
    if (player) {
      const { mx, my } = this._toMap(player.physics.x, player.physics.z);
      ctx.beginPath();
      ctx.arc(mx, my, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#38bdf8";
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  dispose() {
    clearTimeout(this._toastTimer);
    this.root.remove();
  }
}
