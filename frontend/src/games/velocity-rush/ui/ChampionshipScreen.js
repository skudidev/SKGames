/**
 * Velocity Rush 3D — Velocity Cup Championship Hub (Start, Resume, Standings & Trophy).
 */

import { escapeHtml } from "../../../components/uiHelpers.js";
import { getVehicleSpec } from "../vehicles/VehicleRegistry.js";
import { getTrackSpec } from "../tracks/TrackRegistry.js";

export function renderChampionshipScreen({
  profile,
  championships = [],
  onStartNewCup,
  onContinueCup,
  onBack
}) {
  const el = document.createElement("div");
  el.className = "vr-screen-wrap";

  const activeCup = championships.find((c) => !c.completed) || null;
  const completedCups = championships.filter((c) => c.completed);

  let difficulty = "normal";
  let competitors = 6;
  let lapsPerRace = 3;

  function render() {
    const car = getVehicleSpec(profile.selected_car_id);

    el.innerHTML = `
      <div class="vr-topbar">
        <div style="display:flex;align-items:center;gap:12px;">
          <button class="vr-btn vr-btn-ghost vr-btn-sm" id="ch-back">← Menu</button>
          <div>
            <h2 style="margin:0;font-size:1.65rem;font-weight:900;">Velocity Cup Championship</h2>
            <p style="margin:2px 0 0;color:#94a3b8;font-size:0.9rem;">Compete across 5 iconic racing worlds and climb the overall standings!</p>
          </div>
        </div>
      </div>

      ${
        activeCup
          ? `
        <section class="vr-glass" style="padding:20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
            <div>
              <span class="vr-pill vr-pill-gold">In Progress • Race ${activeCup.current_race_index + 1} / ${activeCup.track_sequence.length}</span>
              <h3 style="margin:6px 0 2px;font-size:1.35rem;font-weight:900;">${escapeHtml(activeCup.cup_name)}</h3>
              <div style="color:#cbd5e1;font-size:0.88rem;">
                Car: ${escapeHtml(getVehicleSpec(activeCup.car_id).name)} • Next Track: ${escapeHtml(
                  getTrackSpec(activeCup.track_sequence[activeCup.current_race_index]).name
                )}
              </div>
            </div>
            <button class="vr-btn vr-btn-accent" id="ch-resume">▶ Continue Race ${activeCup.current_race_index + 1}</button>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:16px;">
            <div style="background:rgba(255,255,255,0.05);border-radius:14px;padding:12px;">
              <div style="font-size:0.78rem;font-weight:800;color:#94a3b8;margin-bottom:8px;">TOUR SCHEDULE</div>
              ${activeCup.track_sequence
                .map((tid, idx) => {
                  const done = idx < activeCup.current_race_index;
                  const current = idx === activeCup.current_race_index;
                  return `<div style="padding:4px 0;font-size:0.86rem;${current ? "color:#fde047;font-weight:900;" : done ? "color:#86efac;" : "color:#94a3b8;"}">
                    ${done ? "✓" : current ? "▶" : "•"} Race ${idx + 1}: ${escapeHtml(getTrackSpec(tid).name)}
                  </div>`;
                })
                .join("")}
            </div>
            <div style="background:rgba(255,255,255,0.05);border-radius:14px;padding:12px;">
              <div style="font-size:0.78rem;font-weight:800;color:#94a3b8;margin-bottom:8px;">CHAMPIONSHIP STANDINGS</div>
              ${Object.entries(activeCup.standings_points)
                .sort((a, b) => b[1] - a[1])
                .map(
                  ([name, pts], idx) => `
                  <div style="display:flex;justify-content:space-between;padding:4px 0;font-size:0.86rem;${
                    name === "Player" ? "color:#38bdf8;font-weight:900;" : ""
                  }">
                    <span>#${idx + 1} ${escapeHtml(name)}</span>
                    <span>${pts} pts</span>
                  </div>`
                )
                .join("")}
            </div>
          </div>
        </section>`
          : ""
      }

      <section class="vr-glass" style="padding:20px;display:flex;flex-direction:column;gap:14px;">
        <h3 style="margin:0;font-size:1.25rem;font-weight:900;">Start a New Velocity Cup</h3>
        <div style="color:#cbd5e1;font-size:0.9rem;">
          Selected Vehicle: <strong>${escapeHtml(car.name)}</strong> • 5 Races: Neon City → Crystal Lake → Alpine Mountain → Golden Desert → Tropical Island
        </div>
        <div style="display:flex;gap:18px;flex-wrap:wrap;">
          <div>
            <div style="font-size:0.78rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">DIFFICULTY</div>
            <div style="display:flex;gap:8px;">
              ${["easy", "normal", "hard"]
                .map((d) => `<button class="vr-chip-btn ${difficulty === d ? "active" : ""}" data-cdiff="${d}">${d.toUpperCase()}</button>`)
                .join("")}
            </div>
          </div>
          <div>
            <div style="font-size:0.78rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">COMPETITORS</div>
            <div style="display:flex;gap:8px;">
              ${[4, 6, 8]
                .map((c) => `<button class="vr-chip-btn ${competitors === c ? "active" : ""}" data-ccomp="${c}">${c} Cars</button>`)
                .join("")}
            </div>
          </div>
          <div>
            <div style="font-size:0.78rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">LAPS PER RACE</div>
            <div style="display:flex;gap:8px;">
              ${[2, 3, 5]
                .map((l) => `<button class="vr-chip-btn ${lapsPerRace === l ? "active" : ""}" data-claps="${l}">${l} Laps</button>`)
                .join("")}
            </div>
          </div>
        </div>
        <div>
          <button class="vr-btn vr-btn-primary" id="ch-start">🏆 Start New Championship</button>
        </div>
      </section>

      ${
        completedCups.length > 0
          ? `
        <section class="vr-glass" style="padding:18px;">
          <h3 style="margin:0 0 10px;font-size:1.1rem;font-weight:900;">Completed Championships</h3>
          ${completedCups
            .slice(0, 5)
            .map((cup) => {
              const sorted = Object.entries(cup.standings_points).sort((a, b) => b[1] - a[1]);
              const winner = sorted[0];
              return `<div style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.1);font-size:0.9rem;">
                🏆 <strong>${escapeHtml(cup.cup_name)}</strong> — Winner: ${escapeHtml(winner?.[0] || "Player")} (${winner?.[1] || 0} pts)
              </div>`;
            })
            .join("")}
        </section>`
          : ""
      }
    `;

    el.querySelector("#ch-back").addEventListener("click", onBack);
    el.querySelector("#ch-resume")?.addEventListener("click", () => onContinueCup(activeCup));
    el.querySelectorAll("[data-cdiff]").forEach((b) =>
      b.addEventListener("click", () => {
        difficulty = b.dataset.cdiff;
        render();
      })
    );
    el.querySelectorAll("[data-ccomp]").forEach((b) =>
      b.addEventListener("click", () => {
        competitors = Number(b.dataset.ccomp);
        render();
      })
    );
    el.querySelectorAll("[data-claps]").forEach((b) =>
      b.addEventListener("click", () => {
        lapsPerRace = Number(b.dataset.claps);
        render();
      })
    );
    el.querySelector("#ch-start").addEventListener("click", () => {
      onStartNewCup({
        cup_id: "velocity-cup",
        car_id: profile.selected_car_id,
        difficulty,
        competitors,
        laps_per_race: lapsPerRace
      });
    });
  }

  render();
  return el;
}
