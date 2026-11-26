import { getGameIllustration, getHeroSvg } from "../components/illustrations.js";
import { escapeHtml, formatRelativeTime, openModal, closeModal } from "../components/uiHelpers.js";

export function renderHomePage({ gamesCatalog, worlds, health, onNavigate }) {
  const root = document.createElement("main");
  const games = gamesCatalog?.games || [];
  const featured = games.find((g) => g.featured) || games[0];
  const recentWorlds = (worlds || []).slice(0, 4);

  root.innerHTML = `
    <section class="hero-section">
      <div class="container">
        <div class="hero-card">
          <div>
            <div class="hero-chip-row">
              <span class="hero-chip">100% Local Home Server</span>
              <span class="hero-chip">Ages 8–12 Friendly</span>
              <span class="hero-chip">No Accounts • No Ads</span>
            </div>
            <h1 class="hero-title">Welcome to Blockwood Game Center!</h1>
            <p class="hero-subtitle">
              Explore new worlds, build amazing creations, and have fun! Every world saves safely right here on your family computer.
            </p>
            <div class="hero-actions">
              <button class="btn btn-amber" id="hero-play-blockwood">Play Blockwood Now</button>
              <button class="btn btn-secondary" id="hero-browse-games">Browse All Games</button>
            </div>
          </div>
          <div class="hero-art">${getHeroSvg()}</div>
        </div>
      </div>
    </section>

    ${
      recentWorlds.length > 0
        ? `
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">Recently Played Worlds</h2>
            <p class="section-sub">Jump right back into your latest creations</p>
          </div>
          <button class="btn btn-secondary btn-sm" id="manage-all-worlds-btn">Manage All Worlds</button>
        </div>
        <div class="worlds-grid" id="recent-worlds-grid"></div>
      </div>
    </section>`
        : ""
    }

    ${
      featured
        ? `
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">Featured Adventure</h2>
            <p class="section-sub">Our flagship 3D voxel building and exploration sandbox</p>
          </div>
        </div>
        <div class="featured-card">
          <div class="featured-art">${getGameIllustration(featured.illustration_key).svg}</div>
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
              <span class="pill pill-green">Playable Today</span>
              <span class="pill pill-sky">${escapeHtml(featured.category)}</span>
              <span class="pill pill-amber">Creative & Adventure</span>
            </div>
            <h3 style="margin:0 0 8px;font-size:1.75rem;font-weight:900;">${escapeHtml(featured.name)}</h3>
            <p style="margin:0 0 18px;color:var(--ink-secondary);line-height:1.58;font-size:1.03rem;">
              ${escapeHtml(featured.description)}
            </p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;">
              <button class="btn btn-primary" id="featured-launch-btn">Open Worlds & Play</button>
            </div>
          </div>
        </div>
      </div>
    </section>`
        : ""
    }

    <section class="section" id="games-catalog">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">Games Catalog</h2>
            <p class="section-sub">All ${games.length} adventures planned for Blockwood Game Center</p>
          </div>
        </div>
        <div class="games-grid" id="games-grid"></div>
      </div>
    </section>

    <section class="section" id="about-section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2 class="section-title">About Blockwood Game Center</h2>
            <p class="section-sub">Built for safe, creative play on your home network</p>
          </div>
        </div>
        <div class="about-grid">
          <div class="info-box">
            <h3>Private Home Network</h3>
            <p>Everything loads directly from this computer (${escapeHtml(
              health?.network_url || window.location.origin
            )}). Once running, no internet connection is needed.</p>
          </div>
          <div class="info-box">
            <h3>Designed for Kids 8–12</h3>
            <p>Simple home-network login, no public chat, no ads, and no scary monsters—just peaceful exploration, building, crafting, and friendly wildlife.</p>
          </div>
          <div class="info-box">
            <h3>Safe Local Saves</h3>
            <p>Worlds save automatically to the Python server so you can switch computers on your home Wi-Fi without losing progress.</p>
          </div>
        </div>
      </div>
    </section>

    <footer class="site-footer">
      <div class="container footer-inner">
        <div><strong>Blockwood Game Center</strong> • Local LAN Edition</div>
        <div>Running locally • Home accounts only • No external tracking</div>
      </div>
    </footer>
  `;

  root.querySelector("#hero-play-blockwood")?.addEventListener("click", () => {
    onNavigate("/games/blockwood");
  });
  root.querySelector("#hero-browse-games")?.addEventListener("click", () => {
    root.querySelector("#games-catalog")?.scrollIntoView({ behavior: "smooth" });
  });
  root.querySelector("#featured-launch-btn")?.addEventListener("click", () => {
    onNavigate("/games/blockwood");
  });
  root.querySelector("#manage-all-worlds-btn")?.addEventListener("click", () => {
    onNavigate("/games/blockwood");
  });

  // Render Recent Worlds
  const recentGrid = root.querySelector("#recent-worlds-grid");
  if (recentGrid) {
    for (const w of recentWorlds) {
      const card = document.createElement("article");
      card.className = "world-card";
      card.innerHTML = `
        <div class="world-card-top">
          <h3 class="world-card-name">${escapeHtml(w.name)}</h3>
          <span class="pill ${w.game_mode === "creative" ? "pill-green" : "pill-amber"}">
            ${w.game_mode === "creative" ? "Creative" : "Adventure"}
          </span>
        </div>
        <div class="world-meta">
          <span>Biome: ${escapeHtml(w.biome_preference)}</span>
          <span>•</span>
          <span>Saved ${escapeHtml(formatRelativeTime(w.updated_at))}</span>
        </div>
        <div class="world-actions">
          <button class="btn btn-primary btn-sm" data-play-world="${escapeHtml(w.world_id)}">Continue Playing</button>
        </div>
      `;
      card.querySelector("[data-play-world]").addEventListener("click", () => {
        onNavigate(`/games/blockwood/play/${encodeURIComponent(w.world_id)}`);
      });
      recentGrid.appendChild(card);
    }
  }

  // Render All 8 Games
  const gamesGrid = root.querySelector("#games-grid");
  for (const game of games) {
    const art = getGameIllustration(game.illustration_key);
    const isPlayable = game.status === "playable";
    const card = document.createElement("article");
    card.className = `game-card ${isPlayable ? "playable" : ""}`;
    card.innerHTML = `
      <div class="game-card-art" style="background:${art.bg};">
        <span class="pill ${isPlayable ? "pill-green" : "pill-slate"} game-card-badge">
          ${isPlayable ? "Playable" : "Coming Soon"}
        </span>
        ${art.svg}
      </div>
      <div class="game-card-body">
        <span class="pill pill-sky" style="align-self:flex-start;">${escapeHtml(game.category)}</span>
        <h3 class="game-card-title">${escapeHtml(game.name)}</h3>
        <p class="game-card-desc">${escapeHtml(game.tagline)}</p>
        <div class="game-card-footer">
          <span style="font-size:0.82rem;font-weight:800;color:var(--ink-muted);">Ages ${escapeHtml(game.age_range)}</span>
          <button class="btn ${isPlayable ? "btn-primary" : "btn-secondary"} btn-sm" data-game-action>
            ${isPlayable ? "Play" : "Preview"}
          </button>
        </div>
      </div>
    `;
    card.querySelector("[data-game-action]").addEventListener("click", () => {
      if (isPlayable) {
        onNavigate(game.route);
      } else {
        openModal({
          title: game.name,
          bodyHtml: `
            <div style="border-radius:16px;padding:14px;background:${art.bg};display:grid;place-items:center;margin-bottom:14px;">
              <div style="width:150px;">${art.svg}</div>
            </div>
            <span class="pill pill-amber" style="margin-bottom:10px;">Coming Soon to Blockwood Game Center</span>
            <p style="color:var(--ink-secondary);line-height:1.55;margin:10px 0 18px;">
              ${escapeHtml(game.description)}
            </p>
            <div style="display:flex;justify-content:flex-end;gap:10px;">
              <button class="btn btn-primary btn-sm" id="preview-play-bw">Play Blockwood Instead</button>
              <button class="btn btn-secondary btn-sm" id="preview-close">Close</button>
            </div>
          `,
          onMount: (modal) => {
            modal.querySelector("#preview-close").addEventListener("click", closeModal);
            modal.querySelector("#preview-play-bw").addEventListener("click", () => {
              closeModal();
              onNavigate("/games/blockwood");
            });
          }
        });
      }
    });
    gamesGrid.appendChild(card);
  }

  return root;
}
