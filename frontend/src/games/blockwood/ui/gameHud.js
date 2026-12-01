/**
 * Blockwood In-Game HUD, Hotbar, Inventory (Drag & Drop), Crafting, Missions,
 * Settings, Controls, Pause Menu, and Conflict Modal.
 */

import { escapeHtml } from "../../../components/uiHelpers.js";
import { getAllBlocks, getBlockDef } from "../blocks/blockRegistry.js";
import { CRAFTING_RECIPES, canCraftRecipe, executeCraftRecipe } from "../crafting/craftingRecipes.js";

export class GameHud {
  constructor({
    container,
    worldData,
    icons,
    inventory,
    missionManager,
    settings,
    callbacks
  }) {
    this.container = container;
    this.worldData = worldData;
    this.icons = icons;
    this.inventory = inventory;
    this.missionManager = missionManager;
    this.settings = settings;
    this.callbacks = callbacks;

    this.activeModal = "start"; // start | none | pause | inventory | crafting | missions | settings | controls | conflict
    this.swapSelection = null;

    this.root = document.createElement("div");
    this.root.innerHTML = `
      <div class="bw-crosshair" id="bw-crosshair" style="display:none;"></div>

      <div class="bw-top-hud">
        <div class="bw-hud-group">
          <div class="bw-hud-pill">
            <span>🌍 ${escapeHtml(worldData.name)}</span>
            <span style="opacity:0.75;">(${worldData.game_mode === "creative" ? "Creative" : "Survival"})</span>
          </div>
          <div class="bw-hud-pill" id="bw-biome-pill">Biome: Meadow</div>
          <div class="bw-hud-pill" id="bw-time-pill">☀️ Daytime</div>
          <div class="bw-hud-pill" id="bw-lives-pill" style="display:none;">♥♥♥♥♥</div>
          <div class="bw-hud-pill" id="bw-save-pill">
            <span class="bw-save-dot" id="bw-save-dot"></span>
            <span id="bw-save-text">Saved</span>
          </div>
        </div>

        <div class="bw-hud-group">
          <button class="bw-hud-pill bw-hud-btn" id="hud-btn-inv">🎒 Inventory (E)</button>
          <button class="bw-hud-pill bw-hud-btn" id="hud-btn-craft">🛠️ Craft (C)</button>
          <button class="bw-hud-pill bw-hud-btn" id="hud-btn-missions">⭐ Missions (M)</button>
          <button class="bw-hud-pill bw-hud-btn" id="hud-btn-touch">📱 Touch</button>
          <button class="bw-hud-pill bw-hud-btn" id="hud-btn-mute">🔊 Sound</button>
          <button class="bw-hud-pill bw-hud-btn" id="hud-btn-menu">☰ Menu (Esc)</button>
        </div>
      </div>

      <div class="bw-hotbar-wrap">
        <div class="bw-selected-label" id="bw-selected-label">Meadow Grass</div>
        <div class="bw-hotbar" id="bw-hotbar"></div>
      </div>

      <div id="bw-overlay-host"></div>
      <div id="bw-toast-host"></div>
    `;
    this.container.appendChild(this.root);

    this.crosshairEl = this.root.querySelector("#bw-crosshair");
    this.biomePill = this.root.querySelector("#bw-biome-pill");
    this.timePill = this.root.querySelector("#bw-time-pill");
    this.livesPill = this.root.querySelector("#bw-lives-pill");
    this.saveDot = this.root.querySelector("#bw-save-dot");
    this.saveText = this.root.querySelector("#bw-save-text");
    this.hotbarEl = this.root.querySelector("#bw-hotbar");
    this.selectedLabelEl = this.root.querySelector("#bw-selected-label");
    this.overlayHost = this.root.querySelector("#bw-overlay-host");
    this.toastHost = this.root.querySelector("#bw-toast-host");
    this.muteBtn = this.root.querySelector("#hud-btn-mute");
    this.touchBtn = this.root.querySelector("#hud-btn-touch");

    this.root.querySelector("#hud-btn-inv").addEventListener("click", () => this.openModal("inventory"));
    this.root.querySelector("#hud-btn-craft").addEventListener("click", () => this.openModal("crafting"));
    this.root.querySelector("#hud-btn-missions").addEventListener("click", () => this.openModal("missions"));
    this.root.querySelector("#hud-btn-menu").addEventListener("click", () => this.openModal("pause"));
    this.touchBtn.addEventListener("click", () => {
      this.callbacks.onToggleTouchControls?.();
    });
    this.muteBtn.addEventListener("click", () => {
      this.callbacks.onToggleMute();
    });

    this.renderHotbar();
    this.renderOverlay();
  }

  setTouchLabel(enabled) {
    this.touchBtn.textContent = enabled ? "📱 Touch: ON" : "📱 Touch";
  }

  setMuteLabel(muted) {
    this.muteBtn.textContent = muted ? "🔇 Muted" : "🔊 Sound";
  }

  updateHudInfo({ biome, phaseLabel }) {
    if (biome) {
      const nice = biome.charAt(0).toUpperCase() + biome.slice(1);
      this.biomePill.textContent = `🌿 ${nice}`;
    }
    if (phaseLabel) {
      const icon = phaseLabel.includes("Night") ? "🌙" : phaseLabel === "Sunset" ? "🌅" : "☀️";
      this.timePill.textContent = `${icon} ${phaseLabel}`;
    }
  }

  updateSaveStatus(status, detail = "") {
    this.saveDot.className = "bw-save-dot";
    if (status === "saved") {
      this.saveText.textContent = "Saved";
    } else if (status === "unsaved") {
      this.saveDot.classList.add("unsaved");
      this.saveText.textContent = "Unsaved changes";
    } else if (status === "saving") {
      this.saveDot.classList.add("saving");
      this.saveText.textContent = "Saving...";
    } else {
      this.saveDot.classList.add("error");
      this.saveText.textContent = detail || "Save failed";
    }
  }

  setLives(lives, maxLives = 5) {
    const safeLives = Math.max(0, lives);
    const hearts = [];
    for (let i = 0; i < maxLives; i++) hearts.push(i < safeLives ? "♥" : "♡");
    this.livesPill.textContent = hearts.join("");
    this.livesPill.style.display = "inline-flex";
    this.livesPill.style.color = safeLives > 0 ? "#fb7185" : "#94a3b8";
    this.livesPill.title = `${safeLives} ${safeLives === 1 ? "life" : "lives"} left`;
  }

  showLifeLost(livesLeft) {
    const toast = document.createElement("div");
    toast.className = "bw-achievement-toast";
    toast.textContent = livesLeft > 0
      ? `You lost a life. ${livesLeft} remaining.`
      : "No lives left.";
    this.toastHost.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
  }

  showAchievementToast(mission) {
    const toast = document.createElement("div");
    toast.className = "bw-achievement-toast";
    toast.textContent = `🏆 Badge Unlocked: ${mission.badgeTitle}! (${mission.title})`;
    this.toastHost.appendChild(toast);
    setTimeout(() => toast.remove(), 4200);
  }

  renderHotbar() {
    this.hotbarEl.innerHTML = "";
    const isCreative = this.inventory.gameMode === "creative";
    this.inventory.hotbar.forEach((slot, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `bw-slot ${this.inventory.selectedSlot === idx ? "active" : ""}`;
      const iconUrl = slot.block_id ? this.icons.get(slot.block_id) : "";
      btn.innerHTML = `
        <span class="bw-slot-key">${idx + 1}</span>
        ${iconUrl ? `<img src="${iconUrl}" alt="" />` : ""}
        ${slot.block_id && !isCreative ? `<span class="bw-slot-count">${slot.count}</span>` : ""}
      `;
      btn.addEventListener("click", () => {
        this.inventory.selectSlot(idx);
        this.renderHotbar();
        this.callbacks.onHotbarSelect(idx);
      });
      this.hotbarEl.appendChild(btn);
    });

    const selectedId = this.inventory.getSelectedBlockId();
    this.selectedLabelEl.textContent = selectedId ? getBlockDef(selectedId).name : "Empty Hand";
  }

  openModal(name, extraData = null) {
    this.activeModal = name;
    this.conflictData = extraData;
    this.swapSelection = null;
    if (name !== "none") {
      this.callbacks.onModalOpen();
    }
    this.renderOverlay();
  }

  closeModalsAndResume() {
    this.activeModal = "none";
    this.swapSelection = null;
    this.renderOverlay();
    this.callbacks.onResumePlay();
  }

  renderOverlay() {
    this.crosshairEl.style.display = this.activeModal === "none" ? "block" : "none";
    this.overlayHost.innerHTML = "";
    if (this.activeModal === "none") return;

    const overlay = document.createElement("div");
    overlay.className = "bw-overlay";

    if (this.activeModal === "start") {
      overlay.innerHTML = `
        <div class="bw-panel bw-panel-narrow" style="text-align:center;">
          <h2 style="margin:0 0 8px;font-size:1.6rem;font-weight:900;">Ready to Explore?</h2>
          <p style="margin:0 0 18px;color:#475569;line-height:1.5;">
            Click below to lock your mouse and start building in <strong>${escapeHtml(this.worldData.name)}</strong>.
            Press <strong>Esc</strong> anytime to pause or open the menu.
          </p>
          <div style="background:#f1f5f9;border-radius:16px;padding:12px 14px;text-align:left;font-size:0.86rem;line-height:1.6;margin-bottom:18px;">
            <strong>Desktop:</strong> WASD Move • Space Jump • Left/Right Click Break/Place • T Tutorial<br/>
            <strong>Touch / iPad:</strong> Left Thumbstick Move • Drag Screen Look • Break/Place Buttons
          </div>
          <button class="btn btn-primary" id="bw-start-play-btn" style="width:100%;">▶ Tap or Click to Start Playing</button>
        </div>
      `;
      overlay.querySelector("#bw-start-play-btn").addEventListener("click", () => {
        this.closeModalsAndResume();
      });
    } else if (this.activeModal === "gameover") {
      overlay.innerHTML = `
        <div class="bw-panel bw-panel-narrow" style="text-align:center;">
          <h2 style="margin:0 0 8px;font-size:1.6rem;font-weight:900;">Out of Lives</h2>
          <p style="margin:0 0 18px;color:#475569;line-height:1.5;">
            A long fall or too long underwater used up your last life.
            Your builds are still here.
          </p>
          <button class="btn btn-primary" id="bw-lives-retry" style="width:100%;">▶ Try Again</button>
        </div>
      `;
      overlay.querySelector("#bw-lives-retry").addEventListener("click", () => {
        this.callbacks.onRestoreLives?.();
        this.closeModalsAndResume();
      });
    } else if (this.activeModal === "pause") {
      overlay.innerHTML = `
        <div class="bw-panel bw-panel-narrow">
          <h2 style="margin:0 0 6px;font-size:1.5rem;font-weight:900;">Game Paused</h2>
          <p style="margin:0;color:#64748b;font-size:0.9rem;">World: ${escapeHtml(this.worldData.name)} • Seed: ${this.worldData.seed}</p>
          <div class="bw-menu-stack">
            <button class="btn btn-primary" id="pm-resume">▶ Resume Playing</button>
            <button class="btn btn-sky" id="pm-save">💾 Save World Now</button>
            <button class="btn btn-amber" id="pm-save-exit">💾 Save & Exit to Worlds</button>
            <button class="btn btn-secondary" id="pm-inv">🎒 Inventory</button>
            <button class="btn btn-secondary" id="pm-craft">🛠️ Crafting Station</button>
            <button class="btn btn-secondary" id="pm-settings">⚙️ Settings</button>
            <button class="btn btn-secondary" id="pm-controls">🎮 Controls & Replay Tutorial</button>
            <button class="btn btn-secondary" id="pm-home">🏠 Return to Game Center</button>
          </div>
        </div>
      `;
      overlay.querySelector("#pm-resume").addEventListener("click", () => this.closeModalsAndResume());
      overlay.querySelector("#pm-save").addEventListener("click", async (e) => {
        e.target.textContent = "Saving...";
        await this.callbacks.onSaveNow();
        e.target.textContent = "✓ Saved!";
      });
      overlay.querySelector("#pm-save-exit").addEventListener("click", async () => {
        await this.callbacks.onSaveAndExit();
      });
      overlay.querySelector("#pm-inv").addEventListener("click", () => this.openModal("inventory"));
      overlay.querySelector("#pm-craft").addEventListener("click", () => this.openModal("crafting"));
      overlay.querySelector("#pm-settings").addEventListener("click", () => this.openModal("settings"));
      overlay.querySelector("#pm-controls").addEventListener("click", () => this.openModal("controls"));
      overlay.querySelector("#pm-home").addEventListener("click", () => this.callbacks.onExitHome());
    } else if (this.activeModal === "inventory") {
      this._renderInventoryPanel(overlay);
    } else if (this.activeModal === "crafting") {
      this._renderCraftingPanel(overlay);
    } else if (this.activeModal === "missions") {
      this._renderMissionsPanel(overlay);
    } else if (this.activeModal === "settings") {
      this._renderSettingsPanel(overlay);
    } else if (this.activeModal === "controls") {
      this._renderControlsPanel(overlay);
    } else if (this.activeModal === "conflict") {
      overlay.innerHTML = `
        <div class="bw-panel bw-panel-narrow">
          <h2 style="margin:0 0 8px;color:#b91c1c;">World Updated Elsewhere</h2>
          <p style="color:#475569;line-height:1.5;">
            Another browser or computer on your home network saved newer changes to this world
            (server revision #${escapeHtml(this.conflictData?.current_revision ?? "?")}).
            To prevent losing that work, reload the latest world before continuing.
          </p>
          <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px;">
            <button class="btn btn-secondary btn-sm" id="cf-lobby">Exit to Worlds</button>
            <button class="btn btn-primary btn-sm" id="cf-reload">↻ Reload Latest World</button>
          </div>
        </div>
      `;
      overlay.querySelector("#cf-lobby").addEventListener("click", () => this.callbacks.onExitLobby());
      overlay.querySelector("#cf-reload").addEventListener("click", () => window.location.reload());
    }

    this.overlayHost.appendChild(overlay);
  }

  _renderInventoryPanel(overlay) {
    const isCreative = this.inventory.gameMode === "creative";
    const allBlocks = getAllBlocks(false);

    overlay.innerHTML = `
      <div class="bw-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <div>
            <h2 style="margin:0;font-size:1.4rem;font-weight:900;">Inventory & Hotbar</h2>
            <p style="margin:2px 0 0;color:#64748b;font-size:0.86rem;">
              Drag-and-drop or click two slots to swap items. ${
                isCreative ? "Click any block below to add it to your hotbar!" : ""
              }
            </p>
          </div>
          <button class="btn btn-primary btn-sm" id="inv-done">Done</button>
        </div>

        <div style="font-size:0.82rem;font-weight:800;color:#475569;margin-bottom:6px;">HOTBAR (Keys 1–9)</div>
        <div class="bw-inv-grid" id="inv-hotbar-grid" style="margin-bottom:14px;"></div>

        <div style="font-size:0.82rem;font-weight:800;color:#475569;margin-bottom:6px;">BACKPACK</div>
        <div class="bw-inv-grid" id="inv-backpack-grid"></div>

        ${
          isCreative
            ? `
          <div style="font-size:0.82rem;font-weight:800;color:#166534;margin:16px 0 4px;">
            CREATIVE BLOCK CATALOG (Click to equip)
          </div>
          <div class="bw-catalog-grid" id="inv-creative-catalog"></div>
        `
            : ""
        }
      </div>
    `;

    overlay.querySelector("#inv-done").addEventListener("click", () => this.closeModalsAndResume());

    const bindSlotGrid = (gridEl, area, items) => {
      items.forEach((slot, idx) => {
        const el = document.createElement("div");
        el.className = "bw-inv-slot";
        el.draggable = slot.block_id !== 0;
        if (this.swapSelection && this.swapSelection.area === area && this.swapSelection.idx === idx) {
          el.classList.add("selected-swap");
        }
        const icon = slot.block_id ? this.icons.get(slot.block_id) : "";
        const def = slot.block_id ? getBlockDef(slot.block_id) : null;
        el.title = def ? def.name : "Empty Slot";
        el.innerHTML = `
          ${icon ? `<img src="${icon}" alt="" />` : ""}
          ${slot.block_id && !isCreative ? `<span class="bw-slot-count">${slot.count}</span>` : ""}
        `;

        el.addEventListener("dragstart", (e) => {
          e.dataTransfer.setData("text/plain", JSON.stringify({ area, idx }));
        });
        el.addEventListener("dragover", (e) => e.preventDefault());
        el.addEventListener("drop", (e) => {
          e.preventDefault();
          try {
            const src = JSON.parse(e.dataTransfer.getData("text/plain"));
            this.inventory.swapSlots(src.area, src.idx, area, idx);
            this.callbacks.onInventoryChange();
            this.renderHotbar();
            this.renderOverlay();
          } catch {
            // ignore bad drag data
          }
        });

        el.addEventListener("click", () => {
          if (!this.swapSelection) {
            this.swapSelection = { area, idx };
            this.renderOverlay();
          } else {
            this.inventory.swapSlots(this.swapSelection.area, this.swapSelection.idx, area, idx);
            this.swapSelection = null;
            this.callbacks.onInventoryChange();
            this.renderHotbar();
            this.renderOverlay();
          }
        });

        gridEl.appendChild(el);
      });
    };

    bindSlotGrid(overlay.querySelector("#inv-hotbar-grid"), "hotbar", this.inventory.hotbar);
    bindSlotGrid(overlay.querySelector("#inv-backpack-grid"), "backpack", this.inventory.backpack);

    const catEl = overlay.querySelector("#inv-creative-catalog");
    if (catEl) {
      for (const block of allBlocks) {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "bw-catalog-item";
        item.innerHTML = `
          <img src="${this.icons.get(block.id)}" alt="" />
          <span>${escapeHtml(block.name)}</span>
        `;
        item.addEventListener("click", () => {
          this.inventory.addItem(block.id, 99);
          this.callbacks.onInventoryChange();
          this.renderHotbar();
          this.renderOverlay();
        });
        catEl.appendChild(item);
      }
    }
  }

  _renderCraftingPanel(overlay) {
    const isCreative = this.inventory.gameMode === "creative";
    overlay.innerHTML = `
      <div class="bw-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <div>
            <h2 style="margin:0;font-size:1.4rem;font-weight:900;">Crafting Workshop</h2>
            <p style="margin:2px 0 0;color:#64748b;font-size:0.86rem;">
              Turn gathered wood, stone, sand, and clay into building blocks and decorations!
            </p>
          </div>
          <button class="btn btn-primary btn-sm" id="craft-done">Done</button>
        </div>
        <div id="craft-list"></div>
      </div>
    `;
    overlay.querySelector("#craft-done").addEventListener("click", () => this.closeModalsAndResume());

    const listEl = overlay.querySelector("#craft-list");
    for (const recipe of CRAFTING_RECIPES) {
      const craftable = canCraftRecipe(recipe, this.inventory);
      const outDef = getBlockDef(recipe.result.blockId);
      const row = document.createElement("div");
      row.className = "bw-craft-row";

      const ingHtml = recipe.ingredients
        .map((ing) => {
          const def = getBlockDef(ing.blockId);
          const have = this.inventory.countItem(ing.blockId);
          const ok = isCreative || have >= ing.count;
          return `
            <span class="bw-ing-chip ${ok ? "" : "missing"}">
              <img src="${this.icons.get(ing.blockId)}" alt="" />
              ${ing.count}× ${escapeHtml(def.name)} ${isCreative ? "" : `(${have})`}
            </span>
          `;
        })
        .join(" + ");

      row.innerHTML = `
        <div>
          <div style="font-weight:900;margin-bottom:6px;">${escapeHtml(recipe.name)}</div>
          <div class="bw-craft-ingredients">${ingHtml}</div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="bw-ing-chip" style="border-color:#86efac;background:#f0fdf4;">
            <img src="${this.icons.get(recipe.result.blockId)}" alt="" />
            → ${recipe.result.count}× ${escapeHtml(outDef.name)}
          </span>
          <button class="btn ${craftable ? "btn-primary" : "btn-secondary"} btn-sm" ${
            craftable ? "" : "disabled style='opacity:0.5;cursor:not-allowed;'"
          } data-craft-btn>Craft</button>
        </div>
      `;

      row.querySelector("[data-craft-btn]").addEventListener("click", () => {
        if (executeCraftRecipe(recipe, this.inventory)) {
          this.callbacks.onCraftSuccess();
          this.renderHotbar();
          this.renderOverlay();
        }
      });

      listEl.appendChild(row);
    }
  }

  _renderMissionsPanel(overlay) {
    const missions = this.missionManager.getMissionList();
    overlay.innerHTML = `
      <div class="bw-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <div>
            <h2 style="margin:0;font-size:1.4rem;font-weight:900;">Missions & Badges</h2>
            <p style="margin:2px 0 0;color:#64748b;font-size:0.86rem;">Optional fun goals to inspire your building and exploring!</p>
          </div>
          <button class="btn btn-primary btn-sm" id="mis-done">Done</button>
        </div>
        <div id="missions-list"></div>
      </div>
    `;
    overlay.querySelector("#mis-done").addEventListener("click", () => this.closeModalsAndResume());

    const listEl = overlay.querySelector("#missions-list");
    for (const m of missions) {
      const card = document.createElement("div");
      card.className = "bw-craft-row";
      card.style.borderColor = m.done ? "#86efac" : "#e2e8f0";
      card.style.background = m.done ? "#f0fdf4" : "#f8fafc";
      card.innerHTML = `
        <div>
          <div style="font-weight:900;">${m.done ? "🏆" : "⭐"} ${escapeHtml(m.title)}</div>
          <div style="font-size:0.86rem;color:#475569;margin-top:2px;">${escapeHtml(m.description)}</div>
        </div>
        <div style="text-align:right;">
          <span class="pill ${m.done ? "pill-green" : "pill-sky"}">
            ${m.done ? `Badge: ${escapeHtml(m.badgeTitle)}` : `${m.current} / ${m.target}`}
          </span>
        </div>
      `;
      listEl.appendChild(card);
    }
  }

  _renderSettingsPanel(overlay) {
    const s = this.settings;
    overlay.innerHTML = `
      <div class="bw-panel bw-panel-narrow">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <h2 style="margin:0;font-size:1.4rem;font-weight:900;">Game Settings</h2>
          <button class="btn btn-secondary btn-sm" id="set-back">← Back</button>
        </div>
        <div class="bw-menu-stack">
          <div class="field">
            <label for="st-gfx">Graphics Quality</label>
            <select id="st-gfx">
              <option value="low" ${s.graphics_quality === "low" ? "selected" : ""}>Low (Best for older laptops)</option>
              <option value="medium" ${s.graphics_quality === "medium" ? "selected" : ""}>Medium (Soft light + shadows)</option>
              <option value="high" ${s.graphics_quality === "high" ? "selected" : ""}>High (Cinematic shadows)</option>
            </select>
          </div>
          <div class="field">
            <label for="st-rd">Render Distance (<span id="st-rd-val">${s.render_distance}</span> chunks)</label>
            <input id="st-rd" type="range" min="2" max="6" value="${s.render_distance}" />
          </div>
          <div class="field">
            <label for="st-sens">Mouse Sensitivity (<span id="st-sens-val">${s.mouse_sensitivity.toFixed(1)}</span>)</label>
            <input id="st-sens" type="range" min="0.3" max="2.5" step="0.1" value="${s.mouse_sensitivity}" />
          </div>
          <div class="field">
            <label for="st-vol">Sound Volume (<span id="st-vol-val">${Math.round(s.sound_volume * 100)}%</span>)</label>
            <input id="st-vol" type="range" min="0" max="1" step="0.05" value="${s.sound_volume}" />
          </div>
          <label style="display:flex;align-items:center;gap:10px;font-weight:800;">
            <input id="st-amb" type="checkbox" ${s.ambient_sound ? "checked" : ""} />
            Play Peaceful Nature Sounds
          </label>
          <label style="display:flex;align-items:center;gap:10px;font-weight:800;">
            <input id="st-dn" type="checkbox" ${s.day_night_enabled ? "checked" : ""} />
            Day / Night Cycle (uncheck for permanent daytime)
          </label>
          <button class="btn btn-sky btn-sm" id="st-fullscreen">⛶ Toggle Fullscreen</button>
          <button class="btn btn-primary" id="st-apply">Apply & Resume</button>
        </div>
      </div>
    `;

    const rdInput = overlay.querySelector("#st-rd");
    const sensInput = overlay.querySelector("#st-sens");
    const volInput = overlay.querySelector("#st-vol");
    rdInput.addEventListener("input", () => {
      overlay.querySelector("#st-rd-val").textContent = rdInput.value;
    });
    sensInput.addEventListener("input", () => {
      overlay.querySelector("#st-sens-val").textContent = Number(sensInput.value).toFixed(1);
    });
    volInput.addEventListener("input", () => {
      overlay.querySelector("#st-vol-val").textContent = `${Math.round(Number(volInput.value) * 100)}%`;
    });

    overlay.querySelector("#st-fullscreen").addEventListener("click", () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    overlay.querySelector("#set-back").addEventListener("click", () => this.openModal("pause"));
    overlay.querySelector("#st-apply").addEventListener("click", () => {
      this.callbacks.onUpdateSettings({
        graphics_quality: overlay.querySelector("#st-gfx").value,
        render_distance: Number(rdInput.value),
        mouse_sensitivity: Number(sensInput.value),
        sound_volume: Number(volInput.value),
        ambient_sound: overlay.querySelector("#st-amb").checked,
        day_night_enabled: overlay.querySelector("#st-dn").checked
      });
      this.closeModalsAndResume();
    });
  }

  _renderControlsPanel(overlay) {
    overlay.innerHTML = `
      <div class="bw-panel bw-panel-narrow">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <h2 style="margin:0;font-size:1.4rem;font-weight:900;">Controls Guide</h2>
          <button class="btn btn-secondary btn-sm" id="ctl-back">← Back</button>
        </div>
        <div style="background:#f8fafc;border-radius:16px;padding:14px;line-height:1.75;font-size:0.94rem;">
          <strong>W / A / S / D</strong> — Walk forward, left, back, right<br/>
          <strong>Space</strong> — Jump / Swim up in water<br/>
          <strong>Shift</strong> — Walk faster<br/>
          <strong>Mouse Move</strong> — Look around<br/>
          <strong>Left Click</strong> — Remove block<br/>
          <strong>Right Click</strong> — Place selected block<br/>
          <strong>1–9 or Scroll</strong> — Switch hotbar block<br/>
          <strong>E</strong> — Inventory • <strong>C</strong> — Crafting • <strong>M</strong> — Missions<br/>
          <strong>T</strong> — Show or hide the tutorial<br/>
          <strong>Ctrl + S</strong> — Quick Save • <strong>Esc</strong> — Pause Menu
        </div>
        <div style="display:flex;justify-content:space-between;gap:10px;margin-top:16px;">
          <button class="btn btn-sky btn-sm" id="ctl-replay-tut">Replay Tutorial</button>
          <button class="btn btn-primary btn-sm" id="ctl-resume">Resume Playing</button>
        </div>
      </div>
    `;
    overlay.querySelector("#ctl-back").addEventListener("click", () => this.openModal("pause"));
    overlay.querySelector("#ctl-resume").addEventListener("click", () => this.closeModalsAndResume());
    overlay.querySelector("#ctl-replay-tut").addEventListener("click", () => {
      this.callbacks.onReplayTutorial();
      this.closeModalsAndResume();
    });
  }

  dispose() {
    this.root.remove();
  }
}
