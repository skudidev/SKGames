/**
 * Velocity Rush 3D — In-Game Pause Menu with Quit Confirmation.
 */

export function renderPauseMenu({ cameraLabel, onResume, onRestart, onToggleCamera, onOpenSettings, onQuitToMenu }) {
  const el = document.createElement("div");
  el.className = "vr-modal-backdrop";

  let view = "menu"; // menu | controls | confirm-quit

  function render() {
    if (view === "controls") {
      el.innerHTML = `
        <div class="vr-glass vr-modal-card" style="max-width:460px;">
          <h2 style="margin:0 0 12px;font-weight:900;">Controls Guide</h2>
          <div style="background:rgba(255,255,255,0.06);border-radius:14px;padding:14px;line-height:1.8;font-size:0.95rem;">
            <strong>W / Up Arrow</strong> — Accelerate<br/>
            <strong>S / Down Arrow</strong> — Brake / Reverse<br/>
            <strong>A / D or Left / Right</strong> — Steer<br/>
            <strong>Spacebar</strong> — Handbrake & Drift<br/>
            <strong>C</strong> — Change Camera<br/>
            <strong>R</strong> — Reset Car to Track<br/>
            <strong>Esc</strong> — Pause / Resume
          </div>
          <div style="margin-top:16px;display:flex;justify-content:flex-end;">
            <button class="vr-btn vr-btn-primary vr-btn-sm" id="pm-ctl-back">← Back</button>
          </div>
        </div>
      `;
      el.querySelector("#pm-ctl-back").addEventListener("click", () => {
        view = "menu";
        render();
      });
      return;
    }

    if (view === "confirm-quit") {
      el.innerHTML = `
        <div class="vr-glass vr-modal-card" style="max-width:420px;text-align:center;">
          <h2 style="margin:0 0 8px;font-weight:900;">Leave Active Race?</h2>
          <p style="margin:0 0 18px;color:#cbd5e1;">Your current lap progress will not be saved if you quit now.</p>
          <div style="display:flex;justify-content:center;gap:12px;">
            <button class="vr-btn vr-btn-primary" id="pm-stay">Keep Racing</button>
            <button class="vr-btn vr-btn-accent" id="pm-confirm-leave">Yes, Exit to Menu</button>
          </div>
        </div>
      `;
      el.querySelector("#pm-stay").addEventListener("click", () => {
        view = "menu";
        render();
      });
      el.querySelector("#pm-confirm-leave").addEventListener("click", onQuitToMenu);
      return;
    }

    el.innerHTML = `
      <div class="vr-glass vr-modal-card" style="max-width:420px;">
        <h2 style="margin:0 0 14px;font-size:1.55rem;font-weight:900;">Race Paused</h2>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <button class="vr-btn vr-btn-primary" id="pm-resume">▶ Resume Race</button>
          <button class="vr-btn vr-btn-ghost" id="pm-restart">↻ Restart Race</button>
          <button class="vr-btn vr-btn-ghost" id="pm-cam">📷 Camera: ${cameraLabel}</button>
          <button class="vr-btn vr-btn-ghost" id="pm-controls">🎮 Controls</button>
          <button class="vr-btn vr-btn-ghost" id="pm-settings">⚙️ Settings</button>
          <button class="vr-btn vr-btn-accent" id="pm-quit">🏠 Return to Main Menu</button>
        </div>
      </div>
    `;
    el.querySelector("#pm-resume").addEventListener("click", onResume);
    el.querySelector("#pm-restart").addEventListener("click", onRestart);
    el.querySelector("#pm-cam").addEventListener("click", () => {
      cameraLabel = onToggleCamera();
      render();
    });
    el.querySelector("#pm-controls").addEventListener("click", () => {
      view = "controls";
      render();
    });
    el.querySelector("#pm-settings").addEventListener("click", onOpenSettings);
    el.querySelector("#pm-quit").addEventListener("click", () => {
      view = "confirm-quit";
      render();
    });
  }

  render();
  return el;
}
