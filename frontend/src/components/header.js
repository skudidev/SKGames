import { getLogoSvg } from "./illustrations.js";
import { escapeHtml, openModal } from "./uiHelpers.js";

export function renderHeader({
  activeNav = "home",
  health = null,
  user = null,
  onNavigate,
  onLogout,
}) {
  const isOnline = health?.status === "ok";
  const lanUrl = health?.network_url || `http://${window.location.host}`;
  const displayName = user?.name || user?.username || "";

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="container header-inner">
      <div class="brand-logo" id="brand-home-link" role="button" tabindex="0">
        <div class="brand-badge">${getLogoSvg()}</div>
        <div>
          <div class="brand-title">Blockwood Game Center</div>
          <div class="brand-sub">Home Network Kids Arcade</div>
        </div>
      </div>

      <nav class="nav-links" aria-label="Main navigation">
        <button class="nav-link ${activeNav === "home" ? "active" : ""}" data-nav="home">Home</button>
        <button class="nav-link ${activeNav === "games" ? "active" : ""}" data-nav="games">Games</button>
        <button class="nav-link ${activeNav === "about" ? "active" : ""}" data-nav="about">About</button>
      </nav>

      <div class="header-actions">
        ${
          displayName
            ? `<span class="user-pill" title="@${escapeHtml(user?.username || "")}">Hi, ${escapeHtml(displayName)}</span>
               <button class="btn btn-secondary btn-sm" id="logout-btn" type="button">Log out</button>`
            : ""
        }
        <button class="server-pill" id="server-status-btn" title="Local server status">
          <span class="server-dot ${isOnline ? "" : "offline"}"></span>
          <span>${isOnline ? "Local Server Online" : "Connecting..."}</span>
        </button>
      </div>
    </div>
  `;

  header.querySelector("#logout-btn")?.addEventListener("click", () => onLogout?.());

  header.querySelector("#brand-home-link").addEventListener("click", () => onNavigate("/"));
  header.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.nav;
      if (target === "home") {
        onNavigate("/");
      } else if (target === "games") {
        onNavigate("/");
        setTimeout(() => {
          document.getElementById("games-catalog")?.scrollIntoView({ behavior: "smooth" });
        }, 40);
      } else if (target === "about") {
        onNavigate("/");
        setTimeout(() => {
          document.getElementById("about-section")?.scrollIntoView({ behavior: "smooth" });
        }, 40);
      }
    });
  });

  header.querySelector("#server-status-btn").addEventListener("click", () => {
    openModal({
      title: "Local Home Server Status",
      bodyHtml: `
        <p style="margin-top:0;color:var(--ink-secondary);line-height:1.55;">
          Blockwood Game Center is running privately on your home network. Sign in with a local account — no internet required.
        </p>
        <div style="background:#f1f5f9;padding:14px;border-radius:14px;margin:14px 0;">
          <div style="font-size:0.82rem;font-weight:800;color:var(--ink-muted);margin-bottom:4px;">SHARE ON HOME WI-FI</div>
          <code style="font-size:1.05rem;font-weight:800;color:#0f172a;">${escapeHtml(lanUrl)}</code>
        </div>
        <p style="font-size:0.88rem;color:var(--ink-secondary);margin-bottom:0;">
          <strong>Note:</strong> Anyone on your home Wi-Fi using this address can view and edit the saved worlds on this server.
        </p>
      `
    });
  });

  return header;
}
