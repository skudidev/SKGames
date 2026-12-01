import { api } from "../services/api.js";
import { closeModal, escapeHtml, formatRelativeTime, openModal, showToast } from "../components/uiHelpers.js";

function randomSeed() {
  return Math.floor(Math.random() * 99999999) + 1000;
}

export function renderBlockwoodLobbyPage({ initialWorlds = [], onNavigate }) {
  const root = document.createElement("main");
  let worlds = [...initialWorlds];

  root.innerHTML = `
    <div class="container" style="padding-top:26px;padding-bottom:44px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:22px;">
        <div>
          <button class="btn btn-secondary btn-sm" id="back-home-btn" style="margin-bottom:10px;">← Back to Game Center</button>
          <h1 class="section-title" style="font-size:2rem;">Blockwood — Build & Explore</h1>
          <p class="section-sub">Create a new 3D voxel world or continue a saved adventure stored on your local server.</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <label class="btn btn-secondary" style="cursor:pointer;">
            Import World (.json)
            <input type="file" id="import-world-input" accept=".json,application/json" hidden />
          </label>
        </div>
      </div>

      <section class="panel-card" style="margin-bottom:26px;">
        <h2 style="margin:0 0 16px;font-size:1.3rem;font-weight:900;">Create a New World</h2>
        <form id="create-world-form">
          <div class="form-grid">
            <div class="field">
              <label for="cw-name">World Name</label>
              <input id="cw-name" type="text" maxlength="60" placeholder="e.g. Treehouse Valley" required value="My Blockwood World" />
            </div>
            <div class="field">
              <label for="cw-seed">World Seed</label>
              <div class="input-row">
                <input id="cw-seed" type="number" min="1" max="2147483647" value="${randomSeed()}" required />
                <button type="button" class="btn btn-secondary btn-sm" id="cw-rand-seed" title="Generate Random Seed">🎲</button>
              </div>
            </div>
            <div class="field">
              <label for="cw-mode">Game Mode</label>
              <select id="cw-mode">
                <option value="creative">Creative Mode (Unlimited Blocks)</option>
                <option value="survival">Survival Mode (Gather, Craft & Lives)</option>
              </select>
            </div>
            <div class="field">
              <label for="cw-biome">Biome Preference</label>
              <select id="cw-biome">
                <option value="balanced">Balanced (All Biomes)</option>
                <option value="meadow">Sunny Meadow</option>
                <option value="forest">Deep Forest</option>
                <option value="desert">Golden Desert</option>
                <option value="snowy">Snowy Peaks</option>
                <option value="islands">Ocean Islands</option>
              </select>
            </div>
            <div class="field">
              <label for="cw-size">World Size</label>
              <select id="cw-size">
                <option value="cozy">Cozy</option>
                <option value="standard" selected>Standard</option>
                <option value="vast">Vast Explorer</option>
              </select>
              <p style="margin:6px 0 0;font-size:0.78rem;color:#64748b;">Every world is infinite. You can walk as far as you like.</p>
            </div>
            <div class="field">
              <label for="cw-render">Render Distance (<span id="cw-render-val">4</span> chunks)</label>
              <input id="cw-render" type="range" min="2" max="6" value="4" />
            </div>
          </div>
          <div style="margin-top:18px;display:flex;justify-content:flex-end;">
            <button type="submit" class="btn btn-primary" id="cw-submit-btn">Create & Launch World</button>
          </div>
        </form>
      </section>

      <section>
        <div class="section-header">
          <div>
            <h2 class="section-title">Saved Worlds (<span id="worlds-count">${worlds.length}</span>)</h2>
            <p class="section-sub">Saved safely in your local server's data folder</p>
          </div>
          <button class="btn btn-secondary btn-sm" id="refresh-worlds-btn">↻ Refresh</button>
        </div>
        <div class="worlds-grid" id="lobby-worlds-grid"></div>
      </section>
    </div>
  `;

  root.querySelector("#back-home-btn").addEventListener("click", () => onNavigate("/"));
  root.querySelector("#cw-rand-seed").addEventListener("click", () => {
    root.querySelector("#cw-seed").value = String(randomSeed());
  });
  const renderSlider = root.querySelector("#cw-render");
  const renderLabel = root.querySelector("#cw-render-val");
  renderSlider.addEventListener("input", () => {
    renderLabel.textContent = renderSlider.value;
  });

  async function refreshWorlds() {
    try {
      worlds = await api.listWorlds();
      renderWorldList();
    } catch (err) {
      showToast(err.message || "Could not refresh worlds");
    }
  }

  function renderWorldList() {
    const grid = root.querySelector("#lobby-worlds-grid");
    root.querySelector("#worlds-count").textContent = String(worlds.length);
    grid.innerHTML = "";

    if (worlds.length === 0) {
      grid.innerHTML = `
        <div class="panel-card" style="grid-column:1 / -1;text-align:center;padding:38px 20px;">
          <h3 style="margin:0 0 8px;">No worlds yet!</h3>
          <p style="margin:0;color:var(--ink-secondary);">Use the "Create a New World" box above to start building your first Blockwood adventure.</p>
        </div>
      `;
      return;
    }

    for (const w of worlds) {
      const card = document.createElement("article");
      card.className = "world-card";
      card.innerHTML = `
        <div class="world-card-top">
          <h3 class="world-card-name">${escapeHtml(w.name)}</h3>
          <span class="pill ${w.game_mode === "creative" ? "pill-green" : "pill-amber"}">
            ${w.game_mode === "creative" ? "Creative" : "Survival"}
          </span>
        </div>
        <div class="world-meta">
          <span>Seed: <code>${escapeHtml(w.seed)}</code></span>
          <span>•</span>
          <span>Biome: ${escapeHtml(w.biome_preference)}</span>
          <span>•</span>
          <span>Rev #${escapeHtml(w.revision)}</span>
        </div>
        <div style="font-size:0.84rem;color:var(--ink-muted);font-weight:700;">
          Last saved: ${escapeHtml(formatRelativeTime(w.updated_at))}
        </div>
        <div class="world-actions">
          <button class="btn btn-primary btn-sm" data-play>▶ Play</button>
          <button class="btn btn-secondary btn-sm" data-rename>Rename</button>
          <a class="btn btn-secondary btn-sm" href="${api.exportWorldUrl(w.world_id)}" download>Export</a>
          <button class="btn btn-danger btn-sm" data-delete>Delete</button>
        </div>
      `;

      card.querySelector("[data-play]").addEventListener("click", () => {
        onNavigate(`/games/blockwood/play/${encodeURIComponent(w.world_id)}`);
      });

      card.querySelector("[data-rename]").addEventListener("click", () => {
        openModal({
          title: "Rename World",
          bodyHtml: `
            <form id="rename-world-form">
              <div class="field" style="margin-bottom:16px;">
                <label for="rw-input">New World Name</label>
                <input id="rw-input" type="text" maxlength="60" value="${escapeHtml(w.name)}" required />
              </div>
              <div style="display:flex;justify-content:flex-end;gap:10px;">
                <button type="button" class="btn btn-secondary btn-sm" id="rw-cancel">Cancel</button>
                <button type="submit" class="btn btn-primary btn-sm">Save Name</button>
              </div>
            </form>
          `,
          onMount: (modal) => {
            modal.querySelector("#rw-cancel").addEventListener("click", closeModal);
            modal.querySelector("#rename-world-form").addEventListener("submit", async (ev) => {
              ev.preventDefault();
              const nextName = modal.querySelector("#rw-input").value.trim();
              if (!nextName) return;
              try {
                await api.renameWorld(w.world_id, nextName);
                closeModal();
                showToast(`Renamed to "${nextName}"`);
                await refreshWorlds();
              } catch (err) {
                showToast(err.message || "Failed to rename world");
              }
            });
          }
        });
      });

      card.querySelector("[data-delete]").addEventListener("click", () => {
        openModal({
          title: "Delete World?",
          bodyHtml: `
            <p style="margin-top:0;color:var(--ink-secondary);line-height:1.5;">
              Are you sure you want to permanently delete <strong>${escapeHtml(w.name)}</strong>? This cannot be undone!
            </p>
            <div style="display:flex;justify-content:flex-end;gap:10px;">
              <button type="button" class="btn btn-secondary btn-sm" id="del-cancel">Keep World</button>
              <button type="button" class="btn btn-danger btn-sm" id="del-confirm">Yes, Delete</button>
            </div>
          `,
          onMount: (modal) => {
            modal.querySelector("#del-cancel").addEventListener("click", closeModal);
            modal.querySelector("#del-confirm").addEventListener("click", async () => {
              try {
                await api.deleteWorld(w.world_id);
                closeModal();
                showToast(`Deleted "${w.name}"`);
                await refreshWorlds();
              } catch (err) {
                showToast(err.message || "Delete failed");
              }
            });
          }
        });
      });

      grid.appendChild(card);
    }
  }

  root.querySelector("#refresh-worlds-btn").addEventListener("click", refreshWorlds);

  root.querySelector("#create-world-form").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const submitBtn = root.querySelector("#cw-submit-btn");
    submitBtn.disabled = true;
    submitBtn.textContent = "Creating...";
    try {
      const created = await api.createWorld({
        name: root.querySelector("#cw-name").value.trim(),
        seed: Number(root.querySelector("#cw-seed").value) || randomSeed(),
        game_mode: root.querySelector("#cw-mode").value,
        biome_preference: root.querySelector("#cw-biome").value,
        world_size: root.querySelector("#cw-size").value,
        render_distance: Number(root.querySelector("#cw-render").value)
      });
      showToast(`Created "${created.name}"!`);
      onNavigate(`/games/blockwood/play/${encodeURIComponent(created.world_id)}`);
    } catch (err) {
      showToast(err.message || "Could not create world");
      submitBtn.disabled = false;
      submitBtn.textContent = "Create & Launch World";
    }
  });

  root.querySelector("#import-world-input").addEventListener("change", async (ev) => {
    const file = ev.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const imported = await api.importWorld(parsed);
      showToast(`Imported "${imported.name}"!`);
      await refreshWorlds();
    } catch (err) {
      showToast(err.message || "Invalid world export file");
    } finally {
      ev.target.value = "";
    }
  });

  renderWorldList();
  return root;
}
