/**
 * Shared game shell helpers for Coming Soon → Playable games.
 */

import "./gameShell.css";

export function createGameRoot(container, className = "") {
  const root = document.createElement("div");
  root.className = `skg-root ${className}`.trim();
  container.appendChild(root);
  return root;
}

export function createHud(root) {
  const hud = document.createElement("div");
  hud.className = "skg-hud";
  root.appendChild(hud);
  return hud;
}

export function setTopBar(hud, { title, scoreText, onMenu, onHome }) {
  let top = hud.querySelector(".skg-topbar");
  if (!top) {
    top = document.createElement("div");
    top.className = "skg-topbar";
    hud.appendChild(top);
  }
  top.innerHTML = `
    <div class="skg-row" style="gap:8px;">
      <button class="skg-btn skg-btn-ghost" data-act="home">← Home</button>
      <button class="skg-btn skg-btn-ghost" data-act="menu">☰ Menu</button>
    </div>
    <div class="skg-pill" data-title>${title || ""}</div>
    <div class="skg-pill" data-score>${scoreText || ""}</div>
  `;
  top.querySelector('[data-act="home"]').onclick = onHome;
  top.querySelector('[data-act="menu"]').onclick = onMenu;
  return top;
}

export function updateScorePill(hud, text) {
  const el = hud.querySelector("[data-score]");
  if (el) el.textContent = text;
}

export function showOverlay(root, { title, bodyHtml, buttons }) {
  closeOverlay(root);
  const overlay = document.createElement("div");
  overlay.className = "skg-overlay";
  overlay.innerHTML = `
    <div class="skg-panel">
      <h2>${title}</h2>
      <div class="skg-body">${bodyHtml || ""}</div>
      <div class="skg-stack" style="margin-top:16px;" data-actions></div>
    </div>
  `;
  const actions = overlay.querySelector("[data-actions]");
  for (const btn of buttons || []) {
    const b = document.createElement("button");
    b.className = `skg-btn ${btn.className || "skg-btn-primary"}`;
    b.textContent = btn.label;
    b.onclick = () => {
      if (btn.close !== false) overlay.remove();
      btn.onClick?.();
    };
    actions.appendChild(b);
  }
  root.appendChild(overlay);
  return overlay;
}

export function closeOverlay(root) {
  root.querySelectorAll(".skg-overlay").forEach((el) => el.remove());
}

export function showToast(root, message, ms = 1800) {
  let toast = root.querySelector(".skg-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "skg-toast";
    root.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.display = "block";
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.display = "none";
  }, ms);
}

export function resizeCanvas(canvas, renderer = null, camera = null) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = w * Math.min(window.devicePixelRatio || 1, 2);
  canvas.height = h * Math.min(window.devicePixelRatio || 1, 2);
  canvas.style.width = `${w}px`;
  canvas.style.height = `${h}px`;
  if (renderer) renderer.setSize(w, h, false);
  if (camera) {
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
}
