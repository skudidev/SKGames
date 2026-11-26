/**
 * Velocity Rush 3D — Race Configuration Screen.
 * Default: 3 laps (visually highlighted), 6 competitors, Normal difficulty.
 */

import { escapeHtml } from "../../../components/uiHelpers.js";
import { getVehicleSpec } from "../vehicles/VehicleRegistry.js";
import { getTrackSpec } from "../tracks/TrackRegistry.js";

export function renderRaceConfiguration({
  carId,
  trackId,
  settings,
  championshipContext = null,
  onChangeCar,
  onChangeTrack,
  onStartRace,
  onBack
}) {
  const car = getVehicleSpec(carId);
  const track = getTrackSpec(trackId);
  const isRecommended = car.recommendedEnvironments.includes(track.id);

  const state = {
    laps: championshipContext ? championshipContext.laps_per_race : 3, // Default 3 laps
    competitors: championshipContext ? championshipContext.competitors : 6,
    difficulty: championshipContext ? championshipContext.difficulty : "normal",
    startPosition: "back",
    timeOfDay: track.defaultTime || "afternoon",
    weather: "clear",
    musicEnabled: true,
    steeringAssist: settings?.steering_assist ?? true
  };

  const el = document.createElement("div");
  el.className = "vr-screen-wrap";

  function render() {
    el.innerHTML = `
      <div class="vr-topbar">
        <div style="display:flex;align-items:center;gap:12px;">
          <button class="vr-btn vr-btn-ghost vr-btn-sm" id="rc-back">← Back</button>
          <div>
            <h2 style="margin:0;font-size:1.65rem;font-weight:900;">
              ${championshipContext ? `Velocity Cup — Race ${championshipContext.current_race_index + 1}` : "Race Setup"}
            </h2>
            <p style="margin:2px 0 0;color:#94a3b8;font-size:0.9rem;">Configure your race rules and check the controls before green flag!</p>
          </div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:18px;">
        <!-- Left Config -->
        <section class="vr-glass" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <div>
            <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">LAPS (Default: 3 Laps)</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${[1, 2, 3, 5, 7, 10]
                .map(
                  (n) => `<button class="vr-chip-btn ${state.laps === n ? "active" : ""}" ${championshipContext ? "disabled" : ""} data-laps="${n}">${n} ${n === 1 ? "Lap" : "Laps"}</button>`
                )
                .join("")}
            </div>
          </div>

          <div>
            <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">TOTAL COMPETITORS (Player + AI)</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${[2, 4, 6, 8, 10]
                .map(
                  (n) => `<button class="vr-chip-btn ${state.competitors === n ? "active" : ""}" ${championshipContext ? "disabled" : ""} data-comp="${n}">${n} Cars</button>`
                )
                .join("")}
            </div>
          </div>

          <div>
            <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">AI DIFFICULTY</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${[
                ["easy", "Easy (Friendly)"],
                ["normal", "Normal"],
                ["hard", "Hard (Pro)"]
              ]
                .map(
                  ([id, lbl]) => `<button class="vr-chip-btn ${state.difficulty === id ? "active" : ""}" ${championshipContext ? "disabled" : ""} data-diff="${id}">${lbl}</button>`
                )
                .join("")}
            </div>
          </div>

          <div>
            <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">STARTING GRID POSITION</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${[
                ["front", "Front"],
                ["middle", "Middle"],
                ["back", "Back"],
                ["random", "Random"]
              ]
                .map(
                  ([id, lbl]) => `<button class="vr-chip-btn ${state.startPosition === id ? "active" : ""}" data-pos="${id}">${lbl}</button>`
                )
                .join("")}
            </div>
          </div>

          <div>
            <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">TIME OF DAY</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${["morning", "afternoon", "sunset", "night"]
                .map(
                  (t) => `<button class="vr-chip-btn ${state.timeOfDay === t ? "active" : ""}" data-time="${t}">${t.charAt(0).toUpperCase() + t.slice(1)}</button>`
                )
                .join("")}
            </div>
          </div>

          <div>
            <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">WEATHER</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${track.allowedWeather
                .map(
                  (w) => `<button class="vr-chip-btn ${state.weather === w ? "active" : ""}" data-weather="${w}">${w.charAt(0).toUpperCase() + w.slice(1)}</button>`
                )
                .join("")}
            </div>
          </div>

          <div style="display:flex;gap:18px;flex-wrap:wrap;padding-top:4px;">
            <label style="display:flex;align-items:center;gap:8px;font-weight:800;font-size:0.9rem;">
              <input type="checkbox" id="rc-music" ${state.musicEnabled ? "checked" : ""} /> Music On
            </label>
            <label style="display:flex;align-items:center;gap:8px;font-weight:800;font-size:0.9rem;">
              <input type="checkbox" id="rc-assist" ${state.steeringAssist ? "checked" : ""} /> Steering Assist
            </label>
          </div>
        </section>

        <!-- Right Summary & Controls -->
        <section class="vr-glass" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
          <h3 style="margin:0;font-size:1.2rem;font-weight:900;">Race Summary</h3>
          <div style="background:rgba(255,255,255,0.06);border-radius:16px;padding:14px;line-height:1.8;font-size:0.95rem;">
            <div><strong>Location:</strong> ${escapeHtml(track.environment)} — ${escapeHtml(track.name)}</div>
            <div><strong>Vehicle:</strong> ${escapeHtml(car.name)} ${isRecommended ? '<span class="vr-pill vr-pill-green">★ Recommended</span>' : ""}</div>
            <div><strong>Competitors:</strong> ${state.competitors} Total Cars</div>
            <div><strong>Laps:</strong> ${state.laps}</div>
            <div><strong>Difficulty:</strong> ${state.difficulty.toUpperCase()}</div>
            <div><strong>Weather & Time:</strong> ${state.weather} • ${state.timeOfDay}</div>
          </div>

          ${
            !championshipContext
              ? `<div style="display:flex;gap:10px;flex-wrap:wrap;">
                   <button class="vr-btn vr-btn-ghost vr-btn-sm" id="rc-change-car">Change Car</button>
                   <button class="vr-btn vr-btn-ghost vr-btn-sm" id="rc-change-track">Change Track</button>
                 </div>`
              : ""
          }

          <div style="background:rgba(14,165,233,0.1);border:1px solid rgba(56,189,248,0.3);border-radius:16px;padding:14px;font-size:0.88rem;line-height:1.65;">
            <div style="font-weight:900;color:#7dd3fc;margin-bottom:4px;">DRIVING CONTROLS</div>
            <strong>W / Up Arrow</strong> — Accelerate<br/>
            <strong>S / Down Arrow</strong> — Brake / Reverse<br/>
            <strong>A / D or Left / Right</strong> — Steer<br/>
            <strong>Spacebar</strong> — Handbrake & Drift<br/>
            <strong>C</strong> — Camera View • <strong>R</strong> — Reset to Track • <strong>Esc</strong> — Pause
          </div>

          <button class="vr-btn vr-btn-accent" id="rc-start-btn" style="margin-top:auto;padding:16px;font-size:1.2rem;">
            🏁 START RACE
          </button>
        </section>
      </div>
    `;

    el.querySelector("#rc-back").addEventListener("click", onBack);
    el.querySelector("#rc-change-car")?.addEventListener("click", onChangeCar);
    el.querySelector("#rc-change-track")?.addEventListener("click", onChangeTrack);

    el.querySelectorAll("[data-laps]").forEach((b) =>
      b.addEventListener("click", () => {
        state.laps = Number(b.dataset.laps);
        render();
      })
    );
    el.querySelectorAll("[data-comp]").forEach((b) =>
      b.addEventListener("click", () => {
        state.competitors = Number(b.dataset.comp);
        render();
      })
    );
    el.querySelectorAll("[data-diff]").forEach((b) =>
      b.addEventListener("click", () => {
        state.difficulty = b.dataset.diff;
        render();
      })
    );
    el.querySelectorAll("[data-pos]").forEach((b) =>
      b.addEventListener("click", () => {
        state.startPosition = b.dataset.pos;
        render();
      })
    );
    el.querySelectorAll("[data-time]").forEach((b) =>
      b.addEventListener("click", () => {
        state.timeOfDay = b.dataset.time;
        render();
      })
    );
    el.querySelectorAll("[data-weather]").forEach((b) =>
      b.addEventListener("click", () => {
        state.weather = b.dataset.weather;
        render();
      })
    );

    el.querySelector("#rc-music").addEventListener("change", (e) => {
      state.musicEnabled = e.target.checked;
    });
    el.querySelector("#rc-assist").addEventListener("change", (e) => {
      state.steeringAssist = e.target.checked;
    });
    el.querySelector("#rc-start-btn").addEventListener("click", () => {
      onStartRace({ ...state, carId, trackId });
    });
  }

  render();
  return el;
}
