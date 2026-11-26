/**
 * Server Save Controller:
 * - Tracks revision number for optimistic concurrency
 * - 25-second autosave + manual save
 * - Keeps pending changes in memory during transient disconnects (never fakes Saved)
 */

import { api } from "../../../services/api.js";

export class SaveController {
  constructor({
    worldId,
    initialRevision,
    buildSavePayload,
    worldManager,
    onStatusChange,
    onConflict
  }) {
    this.worldId = worldId;
    this.revision = initialRevision;
    this.buildSavePayload = buildSavePayload;
    this.worldManager = worldManager;
    this.onStatusChange = onStatusChange || (() => {});
    this.onConflict = onConflict || (() => {});

    this.hasUnsavedMeta = false;
    this.isSaving = false;
    this.status = "saved"; // saved | unsaved | saving | error
    this.lastError = "";
    this._timer = null;
    this._disposed = false;
  }

  startAutosave(intervalMs = 25000) {
    this.stopAutosave();
    this._timer = setInterval(() => {
      if (this.hasPendingChanges()) {
        this.saveNow({ isAutosave: true });
      }
    }, intervalMs);
  }

  stopAutosave() {
    if (this._timer) {
      clearInterval(this._timer);
      this._timer = null;
    }
  }

  markDirty() {
    this.hasUnsavedMeta = true;
    if (!this.isSaving) {
      this._setStatus("unsaved");
    }
  }

  hasPendingChanges() {
    return this.hasUnsavedMeta || this.worldManager.hasDirtyChunks();
  }

  _setStatus(status, detail = "") {
    this.status = status;
    this.lastError = detail;
    this.onStatusChange(status, detail);
  }

  async saveNow({ force = false, isAutosave = false } = {}) {
    if (this._disposed || this.isSaving) return false;
    if (!force && !this.hasPendingChanges()) {
      this._setStatus("saved");
      return true;
    }

    this.isSaving = true;
    this._setStatus("saving");

    const dirtyChunks = this.worldManager.collectDirtyChunksPayload();
    const meta = this.buildSavePayload();

    try {
      const result = await api.saveWorld(this.worldId, {
        expected_revision: this.revision,
        ...meta,
        chunks: dirtyChunks
      });

      this.revision = result.revision;
      this.worldManager.acknowledgeSavedChunks(dirtyChunks);
      this.hasUnsavedMeta = this.worldManager.hasDirtyChunks();

      this._setStatus(this.hasUnsavedMeta ? "unsaved" : "saved");
      return true;
    } catch (err) {
      if (err.status === 409) {
        this._setStatus("error", "Revision conflict");
        this.onConflict(err.payload || {});
        return false;
      }
      // Keep dirty chunks in memory and retry on next autosave / manual save
      const msg = isAutosave ? "Offline — will retry" : err.message || "Save failed";
      this._setStatus("error", msg);
      return false;
    } finally {
      this.isSaving = false;
    }
  }

  dispose() {
    this._disposed = true;
    this.stopAutosave();
  }
}
