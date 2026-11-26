/**
 * Velocity Rush 3D — Achievements, Cosmetic Rewards Shop, and Race History / Leaderboard.
 */

import { escapeHtml } from "../../../components/uiHelpers.js";
import { formatRaceTime } from "../racing/RaceTimer.js";
import { getVehicleSpec } from "../vehicles/VehicleRegistry.js";
import { getTrackSpec } from "../tracks/TrackRegistry.js";

export function renderAchievementsScreen({
  profile,
  achievements = [],
  cosmeticRewards = [],
  history = [],
  onClaimReward,
  onBack
}) {
  const el = document.createElement("div");
  el.className = "vr-screen-wrap";

  const unlockedSet = new Set(profile.unlocked_cosmetics || []);

  el.innerHTML = `
    <div class="vr-topbar">
      <div style="display:flex;align-items:center;gap:12px;">
        <button class="vr-btn vr-btn-ghost vr-btn-sm" id="ach-back">← Menu</button>
        <div>
          <h2 style="margin:0;font-size:1.65rem;font-weight:900;">Achievements & Rewards</h2>
          <p style="margin:2px 0 0;color:#94a3b8;font-size:0.9rem;">Earn points by racing and unlock extra paints, decals, rims & spoilers!</p>
        </div>
      </div>
      <span class="vr-pill vr-pill-gold" style="font-size:1rem;padding:8px 16px;">🏆 ${profile.points} Racing Points</span>
    </div>

    <section>
      <h3 style="margin:0 0 10px;font-weight:900;">Cosmetic Rewards (Earned with Racing Points)</h3>
      <div class="vr-grid-cards">
        ${cosmeticRewards
          .map((rw) => {
            const owned = unlockedSet.has(rw.id);
            const canBuy = profile.points >= rw.cost;
            return `
              <div class="vr-card ${owned ? "selected" : ""}">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong>${escapeHtml(rw.name)}</strong>
                  <span class="vr-pill ${owned ? "vr-pill-green" : "vr-pill-gold"}">${owned ? "Unlocked" : `${rw.cost} pts`}</span>
                </div>
                <p style="margin:0;font-size:0.84rem;color:#cbd5e1;">${escapeHtml(rw.description)}</p>
                ${
                  owned
                    ? `<span style="font-size:0.82rem;color:#86efac;font-weight:800;">✓ Available in Car Garage</span>`
                    : `<button class="vr-btn ${canBuy ? "vr-btn-primary" : "vr-btn-ghost"} vr-btn-sm" ${
                        canBuy ? "" : "disabled style='opacity:0.45;'"
                      } data-claim="${escapeHtml(rw.id)}">Unlock Cosmetic</button>`
                }
              </div>
            `;
          })
          .join("")}
      </div>
    </section>

    <section>
      <h3 style="margin:0 0 10px;font-weight:900;">Achievements (${achievements.filter((a) => a.unlocked).length} / ${achievements.length})</h3>
      <div class="vr-grid-cards">
        ${achievements
          .map(
            (a) => `
          <div class="vr-card ${a.unlocked ? "selected" : ""}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong>${a.unlocked ? "🏆" : "🔒"} ${escapeHtml(a.title)}</strong>
              <span class="vr-pill ${a.unlocked ? "vr-pill-green" : ""}">+${a.points_bonus} pts</span>
            </div>
            <p style="margin:0;font-size:0.84rem;color:#cbd5e1;">${escapeHtml(a.description)}</p>
          </div>`
          )
          .join("")}
      </div>
    </section>

    <section class="vr-glass" style="padding:18px;">
      <h3 style="margin:0 0 10px;font-weight:900;">Recent Race History</h3>
      ${
        history.length === 0
          ? `<p style="margin:0;color:#94a3b8;">Complete your first race to see records here!</p>`
          : history
              .slice(0, 10)
              .map(
                (r) => `
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:7px 0;border-bottom:1px solid rgba(255,255,255,0.1);font-size:0.88rem;">
                <span><strong>#${r.player_position}</strong> • ${escapeHtml(getTrackSpec(r.track_id).name)} • ${escapeHtml(getVehicleSpec(r.car_id).name)}</span>
                <span style="color:#86efac;">Best Lap: ${formatRaceTime(r.best_lap_ms)} • Total: ${formatRaceTime(r.total_time_ms)}</span>
              </div>`
              )
              .join("")
      }
    </section>
  `;

  el.querySelector("#ach-back").addEventListener("click", onBack);
  el.querySelectorAll("[data-claim]").forEach((btn) => {
    btn.addEventListener("click", () => onClaimReward(btn.dataset.claim));
  });
  return el;
}
