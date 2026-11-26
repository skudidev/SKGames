/**
 * Velocity Rush 3D — Track & Environment Selection Screen (all 6 original circuits).
 */

import { escapeHtml } from "../../../components/uiHelpers.js";
import { TRACKS } from "../tracks/TrackRegistry.js";
import { TrackSpline } from "../tracks/TrackSpline.js";
import { getVehicleSpec } from "../vehicles/VehicleRegistry.js";

function buildTrackOutlineSvg(track) {
  const spline = new TrackSpline(track.controlPoints, 120);
  const pts = spline.samples.map((s) => s.position);
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const p of pts) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.z < minZ) minZ = p.z;
    if (p.z > maxZ) maxZ = p.z;
  }
  const pad = 18;
  const span = Math.max(maxX - minX, maxZ - minZ, 1);
  const scale = (140 - pad * 2) / span;
  const pathData =
    pts
      .map((p, i) => {
        const sx = pad + (p.x - minX) * scale;
        const sy = pad + (p.z - minZ) * scale;
        return `${i === 0 ? "M" : "L"}${sx.toFixed(1)},${sy.toFixed(1)}`;
      })
      .join(" ") + " Z";

  const startX = pad + (pts[0].x - minX) * scale;
  const startY = pad + (pts[0].z - minZ) * scale;

  return `
    <svg viewBox="0 0 140 140" width="110" height="110" style="background:rgba(255,255,255,0.05);border-radius:14px;">
      <path d="${pathData}" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="${startX.toFixed(1)}" cy="${startY.toFixed(1)}" r="5" fill="#fde047"/>
    </svg>
  `;
}

export function renderTrackSelection({ selectedTrackId, bestLaps = {}, onSelectTrack, onBack }) {
  const el = document.createElement("div");
  el.className = "vr-screen-wrap";

  el.innerHTML = `
    <div class="vr-topbar">
      <div style="display:flex;align-items:center;gap:12px;">
        <button class="vr-btn vr-btn-ghost btn-sm" id="trk-back">← Back</button>
        <div>
          <h2 style="margin:0;font-size:1.65rem;font-weight:900;">Select Racing World</h2>
          <p style="margin:2px 0 0;color:#94a3b8;font-size:0.9rem;">All 6 closed-loop environments are unlocked and ready to race!</p>
        </div>
      </div>
    </div>

    <div class="vr-grid-cards" id="trk-grid"></div>
  `;

  el.querySelector("#trk-back").addEventListener("click", onBack);

  const grid = el.querySelector("#trk-grid");
  for (const track of TRACKS) {
    const spline = new TrackSpline(track.controlPoints, 160);
    const lenMeters = Math.round(spline.totalLength);
    const best = bestLaps[track.id];

    const card = document.createElement("article");
    card.className = `vr-card ${track.id === selectedTrackId ? "selected" : ""}`;
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
        <div>
          <span class="vr-pill">${escapeHtml(track.environment)}</span>
          <h3 style="margin:8px 0 4px;font-size:1.2rem;font-weight:900;">${escapeHtml(track.name)}</h3>
          <div style="font-size:0.8rem;color:#94a3b8;font-weight:700;">
            ${lenMeters}m • ${track.checkpointsCount} Checkpoints • ${escapeHtml(track.difficulty)}
          </div>
        </div>
        ${buildTrackOutlineSvg(track)}
      </div>

      <p style="margin:0;color:#cbd5e1;font-size:0.88rem;line-height:1.45;">
        ${escapeHtml(track.description)}
      </p>

      <div style="display:flex;flex-wrap:wrap;gap:6px;">
        ${track.recommendedCars
          .map((cid) => `<span class="vr-pill vr-pill-green" style="font-size:0.72rem;">★ ${escapeHtml(getVehicleSpec(cid).name)}</span>`)
          .join("")}
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:6px;">
        <span style="font-size:0.82rem;color:#fde047;font-weight:800;">
          ${best ? `Best Lap: ${best.toFixed(2)}s` : "No lap record yet"}
        </span>
        <button class="vr-btn vr-btn-primary vr-btn-sm" data-pick>Select Track →</button>
      </div>
    `;
    card.querySelector("[data-pick]").addEventListener("click", () => onSelectTrack(track.id));
    grid.appendChild(card);
  }

  return el;
}
