/**
 * Velocity Rush 3D — Interactive 3D Car Garage & Customization Studio.
 */

import { escapeHtml } from "../../../components/uiHelpers.js";
import { VEHICLES, VEHICLE_CLASSES, getVehicleSpec } from "../vehicles/VehicleRegistry.js";
import {
  DECAL_STYLES,
  PAINT_FINISHES,
  PAINT_SWATCHES,
  RIM_COLORS,
  RIM_STYLES,
  SPOILER_STYLES,
  STRIPE_STYLES,
  isCosmeticUnlocked,
  mergeCustomization
} from "../vehicles/VehicleCustomization.js";
import { getTrackSpec } from "../tracks/TrackRegistry.js";

export function renderCarGarage({
  profile,
  garage,
  showroom,
  onSaveAndSelect,
  onContinueToRace,
  onBack
}) {
  const el = document.createElement("div");
  el.className = "vr-garage-layout";

  let activeClass = "all";
  let selectedCarId = profile.selected_car_id;
  let workingCustom = mergeCustomization(selectedCarId, garage.customizations[selectedCarId]);
  let dirty = false;

  function render() {
    const spec = getVehicleSpec(selectedCarId);
    const unlocked = profile.unlocked_cosmetics || [];
    const filteredCars =
      activeClass === "all" ? VEHICLES : VEHICLES.filter((v) => v.vehicleClass === activeClass);

    el.innerHTML = `
      <!-- Left: Car Selector & Stats -->
      <aside class="vr-glass vr-garage-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <button class="vr-btn vr-btn-ghost vr-btn-sm" id="gar-back">← Menu</button>
          <span class="vr-pill vr-pill-gold">🏆 ${profile.points} pts</span>
        </div>

        <h2 style="margin:2px 0 0;font-size:1.35rem;font-weight:900;">Car Garage</h2>

        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${["all", "sports", "supercar", "offroad", "electric"]
            .map(
              (c) => `
            <button class="vr-chip-btn ${activeClass === c ? "active" : ""}" data-cls="${c}" style="padding:5px 10px;font-size:0.78rem;">
              ${c === "all" ? "All (12)" : VEHICLE_CLASSES[c].label}
            </button>`
            )
            .join("")}
        </div>

        <div style="display:flex;flex-direction:column;gap:6px;max-height:230px;overflow-y:auto;padding-right:4px;">
          ${filteredCars
            .map(
              (car) => `
            <button class="vr-chip-btn ${car.id === selectedCarId ? "active" : ""}" data-car="${car.id}"
              style="display:flex;justify-content:space-between;align-items:center;text-align:left;">
              <span>${escapeHtml(car.name)}</span>
              <span style="font-size:0.72rem;opacity:0.85;">${VEHICLE_CLASSES[car.vehicleClass].label}</span>
            </button>`
            )
            .join("")}
        </div>

        <div style="border-top:1px solid rgba(255,255,255,0.14);padding-top:10px;">
          <div style="font-size:1.15rem;font-weight:900;">${escapeHtml(spec.name)}</div>
          <p style="margin:4px 0 8px;font-size:0.82rem;color:#cbd5e1;line-height:1.4;">${escapeHtml(spec.description)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px;">
            ${spec.recommendedEnvironments
              .map((tid) => `<span class="vr-pill" style="font-size:0.7rem;">★ ${escapeHtml(getTrackSpec(tid).environment)}</span>`)
              .join("")}
          </div>
          <div style="display:flex;flex-direction:column;gap:5px;">
            ${[
              ["Top Speed", spec.stats.maxSpeed],
              ["Acceleration", spec.stats.acceleration],
              ["Steering", spec.stats.steering],
              ["Braking", spec.stats.braking],
              ["Grip", spec.stats.grip],
              ["Drift", spec.stats.drift],
              ["Weight", spec.stats.weight]
            ]
              .map(
                ([lbl, val]) => `
              <div class="vr-stat-row">
                <span>${lbl}</span>
                <div class="vr-stat-bar"><div class="vr-stat-fill" style="width:${val * 10}%;"></div></div>
                <span>${val}</span>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </aside>

      <!-- Center: Camera Controls & Actions -->
      <div class="vr-garage-center">
        <div class="vr-glass vr-interactive" style="padding:8px 14px;display:flex;gap:8px;flex-wrap:wrap;">
          <button class="vr-btn vr-btn-ghost vr-btn-sm" data-cam="front">Front</button>
          <button class="vr-btn vr-btn-ghost vr-btn-sm" data-cam="side">Side</button>
          <button class="vr-btn vr-btn-ghost vr-btn-sm" data-cam="rear">Rear</button>
          <button class="vr-btn vr-btn-ghost vr-btn-sm" data-cam="spin">Spin</button>
          <button class="vr-btn vr-btn-ghost vr-btn-sm" data-cam="zoom-in" title="Zoom In">＋</button>
          <button class="vr-btn vr-btn-ghost vr-btn-sm" data-cam="zoom-out" title="Zoom Out">－</button>
        </div>
        <div class="vr-glass vr-interactive" style="padding:10px 14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          <button class="vr-btn btn-sm vr-btn-success" id="gar-save">${dirty ? "💾 Save & Equip" : "✓ Equipped"}</button>
          ${
            onContinueToRace
              ? `<button class="vr-btn vr-btn-primary" id="gar-next">Next: Pick Track →</button>`
              : ""
          }
        </div>
      </div>

      <!-- Right: Customization Panel -->
      <aside class="vr-glass vr-garage-panel">
        <h3 style="margin:0;font-size:1.18rem;font-weight:900;">Customize Ride</h3>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">PAINT COLOR</div>
          <div class="vr-swatch-row">
            ${PAINT_SWATCHES.map((sw) => {
              const ok = isCosmeticUnlocked(sw.rewardId, unlocked);
              return `<button class="vr-swatch ${workingCustom.paint_color === sw.hex ? "active" : ""} ${ok ? "" : "locked"}"
                style="background:${sw.hex};" data-paint="${sw.hex}" data-ok="${ok}" title="${sw.name}${ok ? "" : " (Unlock in Rewards)"}"></button>`;
            }).join("")}
          </div>
        </div>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">FINISH</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${PAINT_FINISHES.map(
              (f) => `<button class="vr-chip-btn ${workingCustom.finish === f.id ? "active" : ""}" data-finish="${f.id}" style="font-size:0.78rem;padding:6px 10px;">${f.label}</button>`
            ).join("")}
          </div>
        </div>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">RACING STRIPES</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${STRIPE_STYLES.map(
              (s) => `<button class="vr-chip-btn ${workingCustom.stripe_style === s.id ? "active" : ""}" data-stripe="${s.id}" style="font-size:0.78rem;padding:6px 10px;">${s.label}</button>`
            ).join("")}
          </div>
        </div>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">STRIPE & DECAL ACCENT</div>
          <div class="vr-swatch-row">
            ${["#ffffff", "#0f172a", "#facc15", "#38bdf8", "#ef4444", "#22c55e"]
              .map(
                (hex) => `<button class="vr-swatch ${workingCustom.stripe_color === hex ? "active" : ""}" style="background:${hex};width:24px;height:24px;" data-scolor="${hex}"></button>`
              )
              .join("")}
          </div>
        </div>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">HOOD DECAL</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${DECAL_STYLES.map((d) => {
              const ok = isCosmeticUnlocked(d.rewardId, unlocked);
              return `<button class="vr-chip-btn ${workingCustom.decal === d.id ? "active" : ""}" ${ok ? "" : "disabled style='opacity:0.45;'"} data-decal="${d.id}" style="font-size:0.76rem;padding:5px 9px;">${d.label}${ok ? "" : " 🔒"}</button>`;
            }).join("")}
          </div>
        </div>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">RIMS & RIM COLOR</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            ${RIM_STYLES.map((r) => {
              const ok = isCosmeticUnlocked(r.rewardId, unlocked);
              return `<button class="vr-chip-btn ${workingCustom.rim_style === r.id ? "active" : ""}" ${ok ? "" : "disabled style='opacity:0.45;'"} data-rim="${r.id}" style="font-size:0.76rem;padding:5px 9px;">${r.label}${ok ? "" : " 🔒"}</button>`;
            }).join("")}
          </div>
          <div class="vr-swatch-row">
            ${RIM_COLORS.map(
              (rc) => `<button class="vr-swatch ${workingCustom.rim_color === rc.hex ? "active" : ""}" style="background:${rc.hex};width:24px;height:24px;" data-rcolor="${rc.hex}" title="${rc.name}"></button>`
            ).join("")}
          </div>
        </div>

        <div>
          <div style="font-size:0.8rem;font-weight:800;color:#94a3b8;margin-bottom:6px;">REAR SPOILER</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${SPOILER_STYLES.map((sp) => {
              const ok = isCosmeticUnlocked(sp.rewardId, unlocked);
              return `<button class="vr-chip-btn ${workingCustom.spoiler === sp.id ? "active" : ""}" ${ok ? "" : "disabled style='opacity:0.45;'"} data-spoiler="${sp.id}" style="font-size:0.76rem;padding:5px 9px;">${sp.label}${ok ? "" : " 🔒"}</button>`;
            }).join("")}
          </div>
        </div>
      </aside>
    `;

    el.querySelector("#gar-back").addEventListener("click", onBack);
    el.querySelectorAll("[data-cls]").forEach((btn) =>
      btn.addEventListener("click", () => {
        activeClass = btn.dataset.cls;
        render();
      })
    );
    el.querySelectorAll("[data-car]").forEach((btn) =>
      btn.addEventListener("click", () => {
        selectedCarId = btn.dataset.car;
        workingCustom = mergeCustomization(selectedCarId, garage.customizations[selectedCarId]);
        dirty = selectedCarId !== profile.selected_car_id;
        showroom.setCar(selectedCarId, workingCustom);
        render();
      })
    );
    el.querySelectorAll("[data-cam]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const m = btn.dataset.cam;
        if (m === "front") showroom.setOrbitView(Math.PI + 0.35, 0.22, 5.6);
        else if (m === "side") showroom.setOrbitView(Math.PI / 2, 0.16, 6.2);
        else if (m === "rear") showroom.setOrbitView(0.35, 0.22, 5.6);
        else if (m === "zoom-in") showroom.orbitDistance = Math.max(4.0, showroom.orbitDistance - 0.8);
        else if (m === "zoom-out") showroom.orbitDistance = Math.min(9.5, showroom.orbitDistance + 0.8);
        else showroom.autoRotate = true;
      })
    );

    const updateCustom = (patch) => {
      workingCustom = { ...workingCustom, ...patch };
      dirty = true;
      showroom.setCar(selectedCarId, workingCustom);
      render();
    };

    el.querySelectorAll("[data-paint]").forEach((b) =>
      b.addEventListener("click", () => {
        if (b.dataset.ok === "true") updateCustom({ paint_color: b.dataset.paint });
      })
    );
    el.querySelectorAll("[data-finish]").forEach((b) =>
      b.addEventListener("click", () => updateCustom({ finish: b.dataset.finish }))
    );
    el.querySelectorAll("[data-stripe]").forEach((b) =>
      b.addEventListener("click", () => updateCustom({ stripe_style: b.dataset.stripe }))
    );
    el.querySelectorAll("[data-scolor]").forEach((b) =>
      b.addEventListener("click", () => updateCustom({ stripe_color: b.dataset.scolor }))
    );
    el.querySelectorAll("[data-decal]").forEach((b) =>
      b.addEventListener("click", () => updateCustom({ decal: b.dataset.decal }))
    );
    el.querySelectorAll("[data-rim]").forEach((b) =>
      b.addEventListener("click", () => updateCustom({ rim_style: b.dataset.rim }))
    );
    el.querySelectorAll("[data-rcolor]").forEach((b) =>
      b.addEventListener("click", () => updateCustom({ rim_color: b.dataset.rcolor }))
    );
    el.querySelectorAll("[data-spoiler]").forEach((b) =>
      b.addEventListener("click", () => updateCustom({ spoiler: b.dataset.spoiler }))
    );

    el.querySelector("#gar-save").addEventListener("click", async () => {
      await onSaveAndSelect(selectedCarId, workingCustom);
      dirty = false;
      render();
    });

    el.querySelector("#gar-next")?.addEventListener("click", async () => {
      if (dirty) await onSaveAndSelect(selectedCarId, workingCustom);
      onContinueToRace(selectedCarId);
    });
  }

  render();
  return el;
}
