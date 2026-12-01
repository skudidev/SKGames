/**
 * Chunk & Voxel World Manager:
 * - Loads/unloads chunks around player
 * - Merges deterministic base terrain with server-persisted block deltas
 * - Tracks dirty modified chunks for autosave & manual save
 */

import * as THREE from "three";
import { api } from "../../../services/api.js";
import { buildChunkGeometries } from "./chunkMesher.js";
import { BLOCK_IDS } from "../blocks/blockRegistry.js";
import {
  CHUNK_DEPTH,
  CHUNK_HEIGHT,
  CHUNK_WIDTH,
  DEEP_SECTION_HEIGHT,
  generateChunkBaseVoxels,
  generateDeepSection,
  voxelIndex
} from "./terrainGenerator.js";

function deepKey(cx, sy, cz) {
  return `${cx},${sy},${cz}`;
}

export function chunkKey(cx, cz) {
  return `${cx},${cz}`;
}

export function worldToChunk(wx, wz) {
  const cx = Math.floor(wx / CHUNK_WIDTH);
  const cz = Math.floor(wz / CHUNK_DEPTH);
  const lx = ((wx % CHUNK_WIDTH) + CHUNK_WIDTH) % CHUNK_WIDTH;
  const lz = ((wz % CHUNK_DEPTH) + CHUNK_DEPTH) % CHUNK_DEPTH;
  return { cx, cz, lx, lz };
}

export class WorldManager {
  constructor({ worldData, scene, opaqueMaterial, transparentMaterial, onDirtyChange }) {
    this.worldId = worldData.world_id;
    this.seed = worldData.seed;
    this.biomePreference = worldData.world_gen?.biome_preference || "balanced";
    this.scene = scene;
    this.opaqueMaterial = opaqueMaterial;
    this.transparentMaterial = transparentMaterial;
    this.onDirtyChange = onDirtyChange || (() => {});

    this.graphicsQuality = worldData.settings?.graphics_quality || "medium";
    this.renderDistance = worldData.settings?.render_distance || 4;

    this.chunks = new Map(); // chunkKey -> { cx, cz, voxels, opaqueMesh, transMesh }
    this.persistedDeltas = new Map(); // chunkKey -> Map<"lx,ly,lz", blockId>
    this.dirtyChunks = new Map(); // chunkKey -> Map<"lx,ly,lz", blockId>
    this.deltasFetched = new Set();
    this.loadingSet = new Set();
    this.rebuildQueue = new Set();
    this.deepSections = new Map();
    this.dirtyDepth = new Map();
    this.depthEdits = new Map();
    this.disposed = false;
  }

  getBlock(wx, wy, wz) {
    const iy = Math.floor(wy);
    if (iy >= CHUNK_HEIGHT) return 0;
    const ix = Math.floor(wx);
    const iz = Math.floor(wz);
    const { cx, cz, lx, lz } = worldToChunk(ix, iz);
    if (iy < 0) {
      const sy = Math.floor(iy / DEEP_SECTION_HEIGHT);
      const localY = iy - sy * DEEP_SECTION_HEIGHT;
      const section = this.deepSections.get(deepKey(cx, sy, cz));
      if (!section) return BLOCK_IDS.STONE;
      return section.voxels[voxelIndex(lx, localY, lz)];
    }
    const chunk = this.chunks.get(chunkKey(cx, cz));
    if (!chunk) return 0;
    return chunk.voxels[voxelIndex(lx, iy, lz)];
  }

  setBlock(wx, wy, wz, blockId) {
    const iy = Math.floor(wy);
    if (iy >= CHUNK_HEIGHT) return false;
    const ix = Math.floor(wx);
    const iz = Math.floor(wz);
    const { cx, cz, lx, lz } = worldToChunk(ix, iz);
    if (iy < 0) return this._setDeepBlock(cx, cz, lx, lz, iy, blockId);
    const key = chunkKey(cx, cz);
    const chunk = this.chunks.get(key);
    if (!chunk) return false;

    const idx = voxelIndex(lx, iy, lz);
    const prev = chunk.voxels[idx];
    if (prev === blockId) return false;

    chunk.voxels[idx] = blockId;

    // Track delta for server persistence
    const localKey = `${lx},${iy},${lz}`;
    if (!this.persistedDeltas.has(key)) this.persistedDeltas.set(key, new Map());
    this.persistedDeltas.get(key).set(localKey, blockId);

    if (!this.dirtyChunks.has(key)) this.dirtyChunks.set(key, new Map());
    this.dirtyChunks.get(key).set(localKey, blockId);
    this.onDirtyChange();

    // Queue rebuild for this chunk and edge neighbors if on border
    this.rebuildQueue.add(key);
    if (lx === 0) this.rebuildQueue.add(chunkKey(cx - 1, cz));
    if (lx === CHUNK_WIDTH - 1) this.rebuildQueue.add(chunkKey(cx + 1, cz));
    if (lz === 0) this.rebuildQueue.add(chunkKey(cx, cz - 1));
    if (lz === CHUNK_DEPTH - 1) this.rebuildQueue.add(chunkKey(cx, cz + 1));
    if (iy === 0) {
      this._spawnDeep(cx, -1, cz);
      this.rebuildQueue.add(deepKey(cx, -1, cz));
    }

    return true;
  }

  _setDeepBlock(cx, cz, lx, lz, worldY, blockId) {
    const sy = Math.floor(worldY / DEEP_SECTION_HEIGHT);
    const localY = worldY - sy * DEEP_SECTION_HEIGHT;
    this._spawnDeep(cx, sy, cz);
    const key = deepKey(cx, sy, cz);
    const section = this.deepSections.get(key);
    if (!section) return false;
    const idx = voxelIndex(lx, localY, lz);
    if (section.voxels[idx] === blockId) return false;
    section.voxels[idx] = blockId;

    const localKey = `${lx},${localY},${lz}`;
    const columnKey = chunkKey(cx, cz);
    if (!this.depthEdits.has(columnKey)) this.depthEdits.set(columnKey, new Map());
    const columnEdits = this.depthEdits.get(columnKey);
    const syKey = String(sy);
    if (!columnEdits.has(syKey)) columnEdits.set(syKey, new Map());
    columnEdits.get(syKey).set(localKey, blockId);

    if (!this.dirtyDepth.has(key)) this.dirtyDepth.set(key, new Map());
    this.dirtyDepth.get(key).set(localKey, blockId);
    this.onDirtyChange();

    this.rebuildQueue.add(key);
    if (lx === 0) this.rebuildQueue.add(deepKey(cx - 1, sy, cz));
    if (lx === CHUNK_WIDTH - 1) this.rebuildQueue.add(deepKey(cx + 1, sy, cz));
    if (lz === 0) this.rebuildQueue.add(deepKey(cx, sy, cz - 1));
    if (lz === CHUNK_DEPTH - 1) this.rebuildQueue.add(deepKey(cx, sy, cz + 1));
    if (localY === 0) this.rebuildQueue.add(deepKey(cx, sy - 1, cz));
    if (localY === DEEP_SECTION_HEIGHT - 1) {
      if (sy === -1) this.rebuildQueue.add(chunkKey(cx, cz));
      else this.rebuildQueue.add(deepKey(cx, sy + 1, cz));
    }
    return true;
  }

  /**
   * Generate missing terrain immediately so the player can keep walking
   * without falling into chunks that have not finished loading.
   */
  ensureTerrainAround(playerX, playerZ, radius = 2, playerY = 40) {
    if (this.disposed) return;
    const { cx: pcx, cz: pcz } = worldToChunk(Math.floor(playerX), Math.floor(playerZ));
    const r = Math.max(1, radius);
    for (let dz = -r; dz <= r; dz++) {
      for (let dx = -r; dx <= r; dx++) {
        this._spawnChunk(pcx + dx, pcz + dz);
      }
    }
    this.ensureDepthAround(playerX, playerY, playerZ, r);
  }

  ensureDepthAround(playerX, playerY, playerZ, radius = 2) {
    if (this.disposed) return;
    this._focusDepthY = playerY;
    const { cx: pcx, cz: pcz } = worldToChunk(Math.floor(playerX), Math.floor(playerZ));
    const playerSection = playerY >= 0 ? -1 : Math.floor(playerY / DEEP_SECTION_HEIGHT);
    // Keep a couple of sections under the player so digging never hits a floor.
    const lowest = playerY > 16 ? -2 : playerSection - 2;
    const highest = playerY > 16 ? -1 : Math.min(-1, playerSection + 1);
    const reach = Math.max(1, radius);
    for (let sy = lowest; sy <= highest; sy++) {
      for (let dz = -reach; dz <= reach; dz++) {
        for (let dx = -reach; dx <= reach; dx++) {
          this._spawnDeep(pcx + dx, sy, pcz + dz);
        }
      }
    }
  }

  async ensureChunksAround(playerX, playerZ, onProgress) {
    const { cx: pcx, cz: pcz } = worldToChunk(Math.floor(playerX), Math.floor(playerZ));
    const r = this.renderDistance;

    // Unload distant chunks. Edits stay in persistedDeltas and are reapplied on return.
    const unloadRadius = r + 2;
    for (const [key, chunk] of this.chunks.entries()) {
      if (Math.abs(chunk.cx - pcx) > unloadRadius || Math.abs(chunk.cz - pcz) > unloadRadius) {
        this._disposeChunkMeshes(chunk);
        this.chunks.delete(key);
      }
    }
    const focusY = this._focusDepthY ?? 40;
    const focusSection = Math.floor(focusY / DEEP_SECTION_HEIGHT);
    for (const [key, section] of this.deepSections.entries()) {
      const farHoriz = Math.abs(section.cx - pcx) > unloadRadius || Math.abs(section.cz - pcz) > unloadRadius;
      const farDown = Math.abs(section.sy - Math.min(-1, focusSection)) > 4;
      if (farHoriz || farDown) {
        this._disposeChunkMeshes(section);
        this.deepSections.delete(key);
      }
    }

    const needed = [];
    for (let dz = -r; dz <= r; dz++) {
      for (let dx = -r; dx <= r; dx++) {
        const cx = pcx + dx;
        const cz = pcz + dz;
        this._spawnChunk(cx, cz);
        const key = chunkKey(cx, cz);
        if (!this.deltasFetched.has(key) && !this.loadingSet.has(key)) {
          needed.push({ cx, cz, dist: dx * dx + dz * dz });
        }
      }
    }
    needed.sort((a, b) => a.dist - b.dist);
    this.flushRebuildQueue(onProgress ? 999 : 6);

    if (needed.length === 0) return;

    let completed = 0;
    const batchSize = 4;
    for (let i = 0; i < needed.length; i += batchSize) {
      if (this.disposed) return;
      const batch = needed.slice(i, i + batchSize);
      await Promise.all(
        batch.map(async ({ cx, cz }) => {
          await this._fetchChunkDeltas(cx, cz);
          completed += 1;
          if (onProgress) onProgress(completed, needed.length);
        })
      );
      this.flushRebuildQueue(onProgress ? 999 : 6);
    }
  }

  _spawnChunk(cx, cz) {
    const key = chunkKey(cx, cz);
    if (this.chunks.has(key)) return this.chunks.get(key);

    const voxels = generateChunkBaseVoxels(cx, cz, this.seed, this.biomePreference);
    const deltaMap = this.persistedDeltas.get(key);
    if (deltaMap) {
      for (const [localKey, bid] of deltaMap.entries()) {
        this._writeVoxel(voxels, localKey, bid);
      }
    }

    const chunk = {
      cx,
      cz,
      voxels,
      opaqueMesh: null,
      transMesh: null
    };
    this.chunks.set(key, chunk);
    this.rebuildQueue.add(key);
    for (const [nx, nz] of [
      [cx - 1, cz],
      [cx + 1, cz],
      [cx, cz - 1],
      [cx, cz + 1]
    ]) {
      if (this.chunks.has(chunkKey(nx, nz))) this.rebuildQueue.add(chunkKey(nx, nz));
    }
    return chunk;
  }

  _spawnDeep(cx, sy, cz) {
    if (sy >= 0) return null;
    const key = deepKey(cx, sy, cz);
    if (this.deepSections.has(key)) return this.deepSections.get(key);

    const voxels = generateDeepSection(cx, sy, cz, this.seed);
    const columnKey = chunkKey(cx, cz);
    const saved = this.depthEdits.get(columnKey)?.get(String(sy));
    if (saved) {
      for (const [localKey, bid] of saved.entries()) {
        this._writeVoxel(voxels, localKey, bid, DEEP_SECTION_HEIGHT);
      }
    }

    const section = {
      cx,
      sy,
      cz,
      baseY: sy * DEEP_SECTION_HEIGHT,
      voxels,
      opaqueMesh: null,
      transMesh: null
    };
    this.deepSections.set(key, section);
    this.rebuildQueue.add(key);
    return section;
  }

  _mergeServerDepth(cx, cz, serverDepth) {
    const columnKey = chunkKey(cx, cz);
    if (!this.depthEdits.has(columnKey)) this.depthEdits.set(columnKey, new Map());
    const column = this.depthEdits.get(columnKey);
    for (const [syKey, edits] of Object.entries(serverDepth)) {
      if (!column.has(syKey)) column.set(syKey, new Map());
      const layer = column.get(syKey);
      const sy = Number(syKey);
      const section = this.deepSections.get(deepKey(cx, sy, cz));
      let changed = false;
      for (const [localKey, bid] of Object.entries(edits)) {
        if (layer.has(localKey)) continue;
        layer.set(localKey, Number(bid));
        if (section) {
          this._writeVoxel(section.voxels, localKey, Number(bid), DEEP_SECTION_HEIGHT);
          changed = true;
        }
      }
      if (changed) this.rebuildQueue.add(deepKey(cx, sy, cz));
    }
  }

  _writeVoxel(voxels, localKey, bid, maxY = CHUNK_HEIGHT) {
    const [lx, ly, lz] = localKey.split(",").map(Number);
    if (lx >= 0 && lx < CHUNK_WIDTH && ly >= 0 && ly < maxY && lz >= 0 && lz < CHUNK_DEPTH) {
      voxels[voxelIndex(lx, ly, lz)] = bid;
    }
  }

  async _fetchChunkDeltas(cx, cz) {
    const key = chunkKey(cx, cz);
    if (this.deltasFetched.has(key) || this.loadingSet.has(key)) return;
    this.loadingSet.add(key);

    const serverMap = new Map();
    let serverDepth = null;
    try {
      const serverChunk = await api.getChunk(this.worldId, cx, cz);
      if (serverChunk?.changes) {
        for (const [k, bid] of Object.entries(serverChunk.changes)) {
          serverMap.set(k, bid);
        }
      }
      if (serverChunk?.depth_edits) serverDepth = serverChunk.depth_edits;
    } catch {
      // Keep the generated terrain if the save server is briefly unreachable.
    } finally {
      this.loadingSet.delete(key);
    }

    if (this.disposed) return;
    this.deltasFetched.add(key);
    if (serverDepth) this._mergeServerDepth(cx, cz, serverDepth);

    const existing = this.persistedDeltas.get(key);
    const chunk = this.chunks.get(key);
    if (existing) {
      let changed = false;
      for (const [localKey, bid] of serverMap.entries()) {
        if (existing.has(localKey)) continue;
        existing.set(localKey, bid);
        if (chunk) {
          this._writeVoxel(chunk.voxels, localKey, bid);
          changed = true;
        }
      }
      if (changed) this.rebuildQueue.add(key);
      return;
    }

    this.persistedDeltas.set(key, serverMap);
    if (chunk && serverMap.size > 0) {
      for (const [localKey, bid] of serverMap.entries()) {
        this._writeVoxel(chunk.voxels, localKey, bid);
      }
      this.rebuildQueue.add(key);
    }
  }

  flushRebuildQueue(maxPerFrame = 4) {
    if (this.disposed || this.rebuildQueue.size === 0) return;
    let built = 0;
    for (const key of this.rebuildQueue) {
      if (built >= maxPerFrame) break;
      this.rebuildQueue.delete(key);
      const chunk = this.chunks.get(key);
      if (chunk) {
        this._buildChunkMeshes(chunk);
        built += 1;
        continue;
      }
      const section = this.deepSections.get(key);
      if (!section) continue;
      this._buildDeepMeshes(section);
      built += 1;
    }
  }

  rebuildAllLoadedChunks() {
    for (const key of this.chunks.keys()) {
      this.rebuildQueue.add(key);
    }
    this.flushRebuildQueue(999);
    for (const key of this.deepSections.keys()) {
      this.rebuildQueue.add(key);
    }
    this.flushRebuildQueue(999);
  }

  _buildChunkMeshes(chunk) {
    this._disposeChunkMeshes(chunk);

    const { opaqueGeometry, transparentGeometry } = buildChunkGeometries(
      chunk.cx,
      chunk.cz,
      chunk.voxels,
      (wx, wy, wz) => this.getBlock(wx, wy, wz),
      this.graphicsQuality
    );

    const ox = chunk.cx * CHUNK_WIDTH;
    const oz = chunk.cz * CHUNK_DEPTH;

    if (opaqueGeometry) {
      const mesh = new THREE.Mesh(opaqueGeometry, this.opaqueMaterial);
      mesh.position.set(ox, 0, oz);
      mesh.receiveShadow = true;
      mesh.castShadow = this.graphicsQuality !== "low";
      this.scene.add(mesh);
      chunk.opaqueMesh = mesh;
    }

    if (transparentGeometry) {
      const mesh = new THREE.Mesh(transparentGeometry, this.transparentMaterial);
      mesh.position.set(ox, 0, oz);
      this.scene.add(mesh);
      chunk.transMesh = mesh;
    }
  }

  _buildDeepMeshes(section) {
    this._disposeChunkMeshes(section);
    const baseY = section.baseY;
    const { opaqueGeometry, transparentGeometry } = buildChunkGeometries(
      section.cx,
      section.cz,
      section.voxels,
      (wx, wy, wz) => this.getBlock(wx, wy + baseY, wz),
      this.graphicsQuality,
      DEEP_SECTION_HEIGHT
    );
    const ox = section.cx * CHUNK_WIDTH;
    const oz = section.cz * CHUNK_DEPTH;
    if (opaqueGeometry) {
      const mesh = new THREE.Mesh(opaqueGeometry, this.opaqueMaterial);
      mesh.position.set(ox, baseY, oz);
      mesh.receiveShadow = true;
      mesh.castShadow = this.graphicsQuality !== "low";
      this.scene.add(mesh);
      section.opaqueMesh = mesh;
    }
    if (transparentGeometry) {
      const mesh = new THREE.Mesh(transparentGeometry, this.transparentMaterial);
      mesh.position.set(ox, baseY, oz);
      this.scene.add(mesh);
      section.transMesh = mesh;
    }
  }

  _disposeChunkMeshes(chunk) {
    if (chunk.opaqueMesh) {
      this.scene.remove(chunk.opaqueMesh);
      chunk.opaqueMesh.geometry.dispose();
      chunk.opaqueMesh = null;
    }
    if (chunk.transMesh) {
      this.scene.remove(chunk.transMesh);
      chunk.transMesh.geometry.dispose();
      chunk.transMesh = null;
    }
  }

  collectDirtyChunksPayload() {
    const grouped = new Map();
    const ensure = (cx, cz) => {
      const key = chunkKey(cx, cz);
      if (!grouped.has(key)) {
        grouped.set(key, { chunk_x: cx, chunk_z: cz, changes: {}, depth_edits: {} });
      }
      return grouped.get(key);
    };

    for (const [key, changesMap] of this.dirtyChunks.entries()) {
      if (changesMap.size === 0) continue;
      const [cx, cz] = key.split(",").map(Number);
      const row = ensure(cx, cz);
      for (const [localKey, bid] of changesMap.entries()) {
        row.changes[localKey] = bid;
      }
    }

    for (const [key, changesMap] of this.dirtyDepth.entries()) {
      if (changesMap.size === 0) continue;
      const [cx, sy, cz] = key.split(",").map(Number);
      const row = ensure(cx, cz);
      const layer = {};
      for (const [localKey, bid] of changesMap.entries()) {
        layer[localKey] = bid;
      }
      row.depth_edits[String(sy)] = layer;
    }

    return [...grouped.values()].map((row) => {
      if (Object.keys(row.depth_edits).length === 0) {
        return { chunk_x: row.chunk_x, chunk_z: row.chunk_z, changes: row.changes };
      }
      return row;
    });
  }

  acknowledgeSavedChunks(savedChunkList) {
    for (const item of savedChunkList) {
      const key = chunkKey(item.chunk_x, item.chunk_z);
      const dirtyMap = this.dirtyChunks.get(key);
      if (dirtyMap && item.changes) {
        for (const [localKey, savedBid] of Object.entries(item.changes)) {
          if (dirtyMap.get(localKey) === savedBid) dirtyMap.delete(localKey);
        }
        if (dirtyMap.size === 0) this.dirtyChunks.delete(key);
      }
      if (item.depth_edits) {
        for (const [sy, edits] of Object.entries(item.depth_edits)) {
          const dirty = this.dirtyDepth.get(deepKey(item.chunk_x, Number(sy), item.chunk_z));
          if (!dirty) continue;
          for (const [localKey, savedBid] of Object.entries(edits)) {
            if (dirty.get(localKey) === savedBid) dirty.delete(localKey);
          }
          if (dirty.size === 0) this.dirtyDepth.delete(deepKey(item.chunk_x, Number(sy), item.chunk_z));
        }
      }
    }
  }

  hasDirtyChunks() {
    return this.dirtyChunks.size > 0 || this.dirtyDepth.size > 0;
  }

  dispose() {
    this.disposed = true;
    for (const chunk of this.chunks.values()) {
      this._disposeChunkMeshes(chunk);
    }
    for (const section of this.deepSections.values()) {
      this._disposeChunkMeshes(section);
    }
    this.chunks.clear();
    this.deepSections.clear();
    this.rebuildQueue.clear();
  }
}
