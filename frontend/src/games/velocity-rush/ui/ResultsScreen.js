/**
 * Velocity Rush 3D — Race Results & Podium Screen.
 */

import { escapeHtml } from "../../../components/uiHelpers.js";
import { formatRaceTime } from "../racing/RaceTimer.js";
import { getVehicleSpec } from "../vehicles/VehicleRegistry.js";
import { getTrackSpec } from "../tracks/TrackRegistry.js";

export function renderResultsScreen({
  results,
  savedRecord,
  raceConfig,
  championshipState = null,
  onRaceAgain,
  onNextChampionshipRace,
  onChangeCar,
  onChangeTrack,
  onMainMenu,
  onExitHub
}) {
  const car = getVehicleSpec(raceConfig.carId);
  const track = getTrackSpec(raceConfig.trackId);
  const standings = results.standings || [];
  const p1 = standings[0];
  const p2 = standings[1];
  const p3 = standings[2];
  const pointsEarned = savedRecord?.points_earned ?? 0;
  const unlockedAchs = savedRecord?.newly_unlocked_achievements || [];

  const el = document.createElement("div");
  el.className = "vr-modal-backdrop";
  el.innerHTML = `
    <div class="vr-glass vr-modal-card">
      <div style="text-align:center;">
        <span class="vr-pill ${results.playerPosition === 1 ? "vr-pill-gold" : "vr-pill-green"}">
          ${results.playerPosition === 1 ? "🏆 VICTORY!" : `Finished #${results.playerPosition}`}
        </span>
        <h2 style="margin:8px 0 4px;font-size:1.8rem;font-weight:900;">
          ${results.playerPosition === 1 ? "1st Place Champion!" : `You Placed #${results.playerPosition} of ${standings.length}!`}
        </h2>
        <p style="margin:0;color:#94a3b8;font-size:0.9rem;">
          ${escapeHtml(track.name)} • ${escapeHtml(car.name)} • ${raceConfig.difficulty.toUpperCase()}
        </p>
      </div>

      <!-- Podium -->
      <div class="vr-podium">
        <div class="vr-podium-step second">
          <div style="font-size:1.2rem;font-weight:900;">🥈 2nd</div>
          <div style="font-weight:800;margin-top:4px;">${p2 ? escapeHtml(p2.name) : "—"}</div>
          <div style="font-size:0.76rem;color:#cbd5e1;">${p2 ? formatRaceTime(p2.total_time_ms) : ""}</div>
        </div>
        <div class="vr-podium-step first">
          <div style="font-size:1.5rem;font-weight:900;">🥇 1st</div>
          <div style="font-weight:900;font-size:1.05rem;margin-top:4px;">${p1 ? escapeHtml(p1.name) : "—"}</div>
          <div style="font-size:0.78rem;color:#fef08a;">${p1 ? formatRaceTime(p1.total_time_ms) : ""}</div>
        </div>
        <div class="vr-podium-step third">
          <div style="font-size:1.1rem;font-weight:900;">🥉 3rd</div>
          <div style="font-weight:800;margin-top:4px;">${p3 ? escapeHtml(p3.name) : "—"}</div>
          <div style="font-size:0.76rem;color:#cbd5e1;">${p3 ? formatRaceTime(p3.total_time_ms) : ""}</div>
        </div>
      </div>

      <!-- Player Timing & Rewards -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-bottom:14px;">
        <div style="background:rgba(255,255,255,0.06);padding:10px;border-radius:12px;">
          <div style="font-size:0.72rem;color:#94a3b8;font-weight:800;">TOTAL TIME</div>
          <div style="font-weight:900;font-size:1.05rem;">${formatRaceTime(results.totalTimeMs)}</div>
        </div>
        <div style="background:rgba(255,255,255,0.06);padding:10px;border-radius:12px;">
          <div style="font-size:0.72rem;color:#94a3b8;font-weight:800;">BEST LAP</div>
          <div style="font-weight:900;font-size:1.05rem;color:#86efac;">${formatRaceTime(results.bestLapMs)}</div>
        </div>
        <div style="background:rgba(255,255,255,0.06);padding:10px;border-radius:12px;">
          <div style="font-size:0.72rem;color:#94a3b8;font-weight:800;">AVG LAP</div>
          <div style="font-weight:900;font-size:1.05rem;">${formatRaceTime(results.averageLapMs)}</div>
        </div>
        <div style="background:rgba(250,204,21,0.12);padding:10px;border-radius:12px;">
          <div style="font-size:0.72rem;color:#fde047;font-weight:800;">POINTS EARNED</div>
          <div style="font-weight:900;font-size:1.05rem;color:#fde047;">+${pointsEarned} pts</div>
        </div>
      </div>

      ${
        unlockedAchs.length > 0
          ? `<div style="background:rgba(34,197,94,0.16);border:1px solid rgba(34,197,94,0.4);border-radius:12px;padding:10px 14px;margin-bottom:14px;font-weight:800;">
               ⭐ Achievement Unlocked: ${unlockedAchs.map((a) => escapeHtml(a.replaceAll("_", " "))).join(", ")}!
             </div>`
          : ""
      }

      <!-- Full Race Standings -->
      <div style="max-height:170px;overflow-y:auto;margin-bottom:16px;border-radius:12px;background:rgba(255,255,255,0.04);padding:8px 12px;">
        ${standings
          .map(
            (s) => `
          <div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid rgba(255,255,255,0.08);font-size:0.88rem;${
            s.is_player ? "color:#38bdf8;font-weight:900;" : ""
          }">
            <span>#${s.position} ${escapeHtml(s.name)} (${escapeHtml(getVehicleSpec(s.car_id).name)})</span>
            <span>${formatRaceTime(s.total_time_ms)}</span>
          </div>`
          )
          .join("")}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
        ${
          championshipState && !championshipState.completed
            ? `<button class="vr-btn vr-btn-accent" id="res-next-cup">Next Championship Race →</button>`
            : `<button class="vr-btn vr-btn-primary" id="res-again">↻ Race Again</button>`
        }
        <button class="vr-btn vr-btn-ghost vr-btn-sm" id="res-car">Change Car</button>
        <button class="vr-btn vr-btn-ghost vr-btn-sm" id="res-track">Change Track</button>
        <button class="vr-btn vr-btn-ghost vr-btn-sm" id="res-menu">Main Menu</button>
        <button class="vr-btn vr-btn-ghost vr-btn-sm" id="res-hub">Game Center</button>
      </div>
    </div>
  `;

  el.querySelector("#res-again")?.addEventListener("click", onRaceAgain);
  el.querySelector("#res-next-cup")?.addEventListener("click", onNextChampionshipRace);
  el.querySelector("#res-car").addEventListener("click", onChangeCar);
  el.querySelector("#res-track").addEventListener("click", onChangeTrack);
  el.querySelector("#res-menu").addEventListener("click", onMainMenu);
  el.querySelector("#res-hub").addEventListener("click", onExitHub);
  return el;
}
