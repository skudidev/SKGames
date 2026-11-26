/**
 * Velocity Rush 3D — Main Menu Screen.
 */

import { escapeHtml } from "../../../components/uiHelpers.js";
import { getVehicleSpec } from "../vehicles/VehicleRegistry.js";

export function renderMainMenu({ profile, garage, onAction }) {
  const carSpec = getVehicleSpec(profile.selected_car_id);
  const el = document.createElement("div");
  el.className = "vr-menu-screen";
  el.innerHTML = `
    <aside class="vr-glass vr-menu-sidebar">
      <div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <span class="vr-pill">100% Local Arcade</span>
          <span class="vr-pill vr-pill-gold">🏆 ${profile.points} pts</span>
        </div>
        <h1 class="vr-logo-title">VELOCITY RUSH 3D</h1>
        <p style="margin:6px 0 0;color:#cbd5e1;font-weight:700;font-size:0.95rem;">
          Choose Your Ride. Explore the World. Win the Race!
        </p>
      </div>

      <div style="background:rgba(255,255,255,0.06);border-radius:14px;padding:12px 14px;border:1px solid rgba(255,255,255,0.12);">
        <div style="font-size:0.74rem;font-weight:800;color:#94a3b8;text-transform:uppercase;">Active Ride</div>
        <div style="font-size:1.1rem;font-weight:900;margin-top:2px;">${escapeHtml(carSpec.name)}</div>
        <div style="font-size:0.82rem;color:#7dd3fc;font-weight:700;">
          Wins: ${profile.wins} • Races: ${profile.races_completed}
        </div>
      </div>

      <nav class="vr-menu-nav">
        <button class="vr-btn vr-btn-primary vr-menu-btn" data-act="quick-race">🏁 Quick Race</button>
        <button class="vr-btn vr-btn-accent vr-menu-btn" data-act="championship">🏆 Velocity Cup Championship</button>
        <button class="vr-btn vr-btn-ghost vr-menu-btn" data-act="garage">🚗 Car Garage (${escapeHtml(carSpec.name)})</button>
        <button class="vr-btn vr-btn-ghost vr-menu-btn" data-act="tracks">🗺️ Track Selection (6 Worlds)</button>
        <button class="vr-btn vr-btn-ghost vr-menu-btn" data-act="achievements">⭐ Achievements & Rewards</button>
        <button class="vr-btn vr-btn-ghost vr-menu-btn" data-act="settings">⚙️ Settings</button>
        <button class="vr-btn vr-btn-ghost vr-menu-btn" data-act="exit-hub" style="margin-top:6px;">← Back to Game Center</button>
      </nav>

      <p style="margin:auto 0 0;font-size:0.76rem;color:#94a3b8;line-height:1.4;">
        Shared local profile saved on your family server. Drag the car to inspect in 3D!
      </p>
    </aside>
    <div></div>
  `;

  void garage;
  el.querySelectorAll("[data-act]").forEach((btn) => {
    btn.addEventListener("click", () => onAction(btn.dataset.act));
  });
  return el;
}
