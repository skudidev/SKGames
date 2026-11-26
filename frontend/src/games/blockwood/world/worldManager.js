/**
 * Chunk & Voxel World Manager:
 * - Loads/unloads chunks around player
 * - Merges deterministic base terrain with server-persisted block deltas
 * - Tracks dirty modified chunks for autosave & manual save
 */

import * as THREE from "three";
import { api } from "../../../services/api.js";
import { buildChunkGeometries } from "./chunkMesher.js";
import {
  CHUNK_DEPTH,
  CHUNK_HEIGHT,
  CHUNK_WIDTH,
  generateChunkBaseVoxels,
  getWorldChunkBounds,
  voxelIndex
} from "./terrainGenerator.js";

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
    this.worldSize = worldData.world_gen?.world_size || "standard";
    this.bounds = getWorldChunkBounds(this.worldSize);
    this.scene = scene;
    this.opaqueMaterial = opaqueMaterial;
    this.transparentMaterial = transparentMaterial;
    this.onDirtyChange = onDirtyChange || (() => {});

    this.graphicsQuality = worldData.settings?.graphics_quality || "medium";
    this.renderDistance = worldData.settings?.render_distance || 4;

    this.chunks = new Map(); // chunkKey -> { cx, cz, voxels, deltas: Map, opaqueMesh, transMesh, loadedFromServer }
    this.persistedDeltas = new Map(); // chunkKey -> Map<"lx,ly,lz", blockId>
    this.dirtyChunks = new Map(); // chunkKey -> Map<"lx,ly,lz", blockId>
    this.loadingSet = new Set();
    this.rebuildQueue = new Set();
    this.disposed = false;
  }

  isChunkInBounds(cx, cz) {
    return (
      cx >= this.bounds.minChunk &&
      cx <= this.bounds.maxChunk &&
      cz >= this.bounds.minChunk &&
      cz <= this.bounds.maxChunk
    );
  }

  getWorldBlockBounds() {
    return {
      minX: this.bounds.minChunk * CHUNK_WIDTH + 1,
      maxX: (this.bounds.maxChunk + 1) * CHUNK_WIDTH - 2,
      minZ: this.bounds.minChunk * CHUNK_DEPTH + 1,
      maxZ: (this.bounds.maxChunk + 1) * CHUNK_DEPTH - 2
    };
  }

  getBlock(wx, wy, wz) {
    const iy = Math.floor(wy);
    if (iy < 0 || iy >= CHUNK_HEIGHT) return 0;
    const ix = Math.floor(wx);
    const iz = Math.floor(wz);
    const { cx, cz, lx, lz } = worldToChunk(ix, iz);
    const chunk = this.chunks.get(chunkKey(cx, cz));
    if (!chunk) return 0;
    return chunk.voxels[voxelIndex(lx, iy, lz)];
  }

  setBlock(wx, wy, wz, blockId) {
    const iy = Math.floor(wy);
    if (iy < 1 || iy >= CHUNK_HEIGHT - 1) return false;
    const ix = Math.floor(wx);
    const iz = Math.floor(wz);
    const { cx, cz, lx, lz } = worldToChunk(ix, iz);
    if (!this.isChunkInBounds(cx, cz)) return false;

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

    return true;
  }

  async ensureChunksAround(playerX, playerZ, onProgress) {
    const { cx: pcx, cz: pcz } = worldToChunk(Math.floor(playerX), Math.floor(playerZ));
    const r = this.renderDistance;

    // Unload distant chunks
    const unloadRadius = r + 2;
    for (const [key, chunk] of this.chunks.entries()) {
      if (Math.abs(chunk.cx - pcx) > unloadRadius || Math.abs(chunk.cz - pcz) > unloadRadius) {
        this._disposeChunkMeshes(chunk);
        this.chunks.delete(key);
      }
    }

    // Build spiral-ordered list of needed chunks
    const needed = [];
    for (let dz = -r; dz <= r; dz++) {
      for (let dx = -r; dx <= r; dx++) {
        const cx = pcx + dx;
        const cz = pcz + dz;
        if (!this.isChunkInBounds(cx, cz)) continue;
        const key = chunkKey(cx, cz);
        if (!this.chunks.has(key) && !this.loadingSet.has(key)) {
          needed.push({ cx, cz, dist: dx * dx + dz * dz });
        }
      }
    }
    needed.sort((a, b) => a.dist - b.dist);

    if (needed.length === 0) {
      this.flushRebuildQueue(4);
      return;
    }

    let completed = 0;
    // Load in small concurrent batches for smoothness
    const batchSize = 4;
    for (let i = 0; i < needed.length; i += batchSize) {
      if (this.disposed) return;
      const batch = needed.slice(i, i + batchSize);
      await Promise.all(
        batch.map(async ({ cx, cz }) => {
          await this._loadSingleChunk(cx, cz);
          completed += 1;
          if (onProgress) onProgress(completed, needed.length);
        })
      );
      this.flushRebuildQueue(8);
    }
  }

  async _loadSingleChunk(cx, cz) {
    const key = chunkKey(cx, cz);
    if (this.chunks.has(key) || this.loadingSet.has(key)) return;
    this.loadingSet.add(key);

    try {
      const voxels = generateChunkBaseVoxels(cx, cz, this.seed, this.biomePreference);

      // Apply in-memory cached deltas first, and fetch server deltas if not yet fetched
      let deltaMap = this.persistedDeltas.get(key);
      if (!deltaMap) {
        deltaMap = new Map();
        try {
          const serverChunk = await api.getChunk(this.worldId, cx, cz);
          if (serverChunk?.changes) {
            for (const [k, bid] of Object.entries(serverChunk.changes)) {
              deltaMap.set(k, bid);
            }
          }
        } catch {
          // If offline briefly, render base terrain cleanly without crashing
        }
        this.persistedDeltas.set(key, deltaMap);
      }

      for (const [localKey, bid] of deltaMap.entries()) {
        const [lx, ly, lz] = localKey.split(",").map(Number);
        if (lx >= 0 && lx < CHUNK_WIDTH && ly >= 0 && ly < CHUNK_HEIGHT && lz >= 0 && lz < CHUNK_DEPTH) {
          voxels[voxelIndex(lx, ly, lz)] = bid;
        }
      }

      if (this.disposed) return;

      this.chunks.set(key, {
        cx,
        cz,
        voxels,
        opaqueMesh: null,
        transMesh: null
      });

      this.rebuildQueue.add(key);
      // Rebuild adjacent chunks so shared boundary faces cull properly
      for (const [nx, nz] of [
        [cx - 1, cz],
        [cx + 1, cz],
        [cx, cz - 1],
        [cx, cz + 1]
      ]) {
        const nk = chunkKey(nx, nz);
        if (this.chunks.has(nk)) this.rebuildQueue.add(nk);
      }
    } finally {
      this.loadingSet.delete(key);
    }
  }

  flushRebuildQueue(maxPerFrame = 4) {
    if (this.disposed || this.rebuildQueue.size === 0) return;
    let built = 0;
    for (const key of this.rebuildQueue) {
      if (built >= maxPerFrame) break;
      this.rebuildQueue.delete(key);
      const chunk = this.chunks.get(key);
      if (!chunk) continue;
      this._buildChunkMeshes(chunk);
      built += 1;
    }
  }

  rebuildAllLoadedChunks() {
    for (const key of this.chunks.keys()) {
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
      mesh.castShadow = this.graphicsQuality === "high";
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
    const out = [];
    for (const [key, changesMap] of this.dirtyChunks.entries()) {
      if (changesMap.size === 0) continue;
      const [cx, cz] = key.split(",").map(Number);
      const changesObj = {};
      for (const [localKey, bid] of changesMap.entries()) {
        changesObj[localKey] = bid;
      }
      out.push({ chunk_x: cx, chunk_z: cz, changes: changesObj });
    }
    return out;
  }

  acknowledgeSavedChunks(savedChunkList) {
    for (const item of savedChunkList) {
      const key = chunkKey(item.chunk_x, item.chunk_z);
      const dirtyMap = this.dirtyChunks.get(key);
      if (!dirtyMap) continue;
      for (const [localKey, savedBid] of Object.entries(item.changes)) {
        if (dirtyMap.get(localKey) === savedBid) {
          dirtyMap.delete(localKey);
        }
      }
      if (dirtyMap.size === 0) {
        this.dirtyChunks.delete(key);
      }
    }
  }

  hasDirtyChunks() {
    return this.dirtyChunks.size > 0;
  }

  dispose() {
    this.disposed = true;
    for (const chunk of this.chunks.values()) {
      this._disposeChunkMeshes(chunk);
    }
    this.chunks.clear();
    this.rebuildQueue.clear();
  }
}
