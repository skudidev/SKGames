/**
 * Velocity Rush 3D — Graphics, Audio, Camera & Driving Assist Settings Screen.
 */

export function renderSettingsScreen({ settings, onSaveSettings, onBack }) {
  const s = structuredClone(settings);
  const el = document.createElement("div");
  el.className = "vr-screen-wrap";

  el.innerHTML = `
    <div class="vr-topbar">
      <div style="display:flex;align-items:center;gap:12px;">
        <button class="vr-btn vr-btn-ghost vr-btn-sm" id="set-back">← Back</button>
        <div>
          <h2 style="margin:0;font-size:1.65rem;font-weight:900;">Velocity Rush Settings</h2>
          <p style="margin:2px 0 0;color:#94a3b8;font-size:0.9rem;">Adjust graphics quality, audio channels, and camera distance.</p>
        </div>
      </div>
    </div>

    <div class="vr-glass" style="padding:24px;max-width:620px;display:flex;flex-direction:column;gap:14px;">
      <div>
        <label style="font-size:0.82rem;font-weight:800;color:#94a3b8;">GRAPHICS QUALITY</label>
        <div style="display:flex;gap:8px;margin-top:6px;">
          ${[
            ["low", "Low (Fastest)"],
            ["medium", "Medium (Balanced)"],
            ["high", "High (Shadows & Max Detail)"]
          ]
            .map(
              ([id, lbl]) => `<button class="vr-chip-btn ${s.graphics_quality === id ? "active" : ""}" data-gfx="${id}">${lbl}</button>`
            )
            .join("")}
        </div>
      </div>

      <label style="display:flex;align-items:center;gap:10px;font-weight:800;">
        <input type="checkbox" id="vs-fps" ${s.show_fps ? "checked" : ""} /> Show FPS Counter During Races
      </label>

      <label style="display:flex;align-items:center;gap:10px;font-weight:800;">
        <input type="checkbox" id="vs-assist" ${s.steering_assist ? "checked" : ""} /> Steering Assist (Helpful for younger drivers)
      </label>

      <div>
        <label style="font-size:0.82rem;font-weight:800;color:#94a3b8;">CHASE CAMERA DISTANCE (<span id="vs-cam-val">${s.camera_distance.toFixed(1)}x</span>)</label>
        <input id="vs-cam" type="range" min="0.7" max="1.5" step="0.1" value="${s.camera_distance}" style="width:100%;" />
      </div>

      <hr style="border-color:rgba(255,255,255,0.12);width:100%;" />

      <label style="display:flex;align-items:center;gap:10px;font-weight:800;">
        <input type="checkbox" id="vs-mute" ${s.audio.muted ? "checked" : ""} /> Mute All Audio
      </label>

      ${[
        ["master_volume", "Master Volume"],
        ["engine_volume", "Engine Volume"],
        ["music_volume", "Music Volume"],
        ["ambient_volume", "Environment Ambience"],
        ["sfx_volume", "Sound Effects"]
      ]
        .map(
          ([key, label]) => `
        <div>
          <label style="font-size:0.82rem;font-weight:800;color:#94a3b8;">${label} (<span id="lbl-${key}">${Math.round(s.audio[key] * 100)}%</span>)</label>
          <input type="range" min="0" max="1" step="0.05" value="${s.audio[key]}" data-vol="${key}" style="width:100%;" />
        </div>`
        )
        .join("")}

      <div style="background:rgba(56,189,248,0.1);border-radius:12px;padding:10px 12px;font-size:0.82rem;color:#cbd5e1;">
        Note: Because there are no user accounts, progression and settings are stored locally on the host computer and shared across devices on your home Wi-Fi.
      </div>

      <div style="display:flex;justify-content:flex-end;gap:10px;">
        <button class="vr-btn vr-btn-primary" id="vs-save">Save Settings</button>
      </div>
    </div>
  `;

  el.querySelector("#set-back").addEventListener("click", onBack);
  el.querySelectorAll("[data-gfx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      s.graphics_quality = btn.dataset.gfx;
      el.querySelectorAll("[data-gfx]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  const camInput = el.querySelector("#vs-cam");
  camInput.addEventListener("input", () => {
    s.camera_distance = Number(camInput.value);
    el.querySelector("#vs-cam-val").textContent = `${s.camera_distance.toFixed(1)}x`;
  });

  el.querySelectorAll("[data-vol]").forEach((inp) => {
    inp.addEventListener("input", () => {
      const k = inp.dataset.vol;
      s.audio[k] = Number(inp.value);
      el.querySelector(`#lbl-${k}`).textContent = `${Math.round(s.audio[k] * 100)}%`;
    });
  });

  el.querySelector("#vs-save").addEventListener("click", async () => {
    s.show_fps = el.querySelector("#vs-fps").checked;
    s.steering_assist = el.querySelector("#vs-assist").checked;
    s.audio.muted = el.querySelector("#vs-mute").checked;
    await onSaveSettings(s);
    onBack();
  });

  return el;
}
