/**
 * Deterministic Seeded Procedural Terrain & Biome Generator for Blockwood.
 * Pure JS module (safe for Node tests and Web Workers / main thread).
 */

import { BLOCK_IDS } from "../blocks/blockRegistry.js";
import { fbm2D, hashCoords2D, valueNoise3D } from "./noise.js";

export const CHUNK_WIDTH = 16;
export const CHUNK_HEIGHT = 80;
export const CHUNK_DEPTH = 16;
export const SEA_LEVEL = 24;
export const DEEP_SECTION_HEIGHT = 32;

export function voxelIndex(lx, ly, lz) {
  return lx + lz * CHUNK_WIDTH + ly * CHUNK_WIDTH * CHUNK_DEPTH;
}

export function getBiomeAt(wx, wz, seed, biomePreference = "balanced") {
  if (biomePreference === "desert") {
    const hill = fbm2D(wx * 0.015, wz * 0.015, seed + 17, 3);
    return hill > 0.72 ? "mountain" : "desert";
  }
  if (biomePreference === "snowy") {
    const hill = fbm2D(wx * 0.018, wz * 0.018, seed + 29, 3);
    return hill > 0.68 ? "mountain" : "snowy";
  }
  if (biomePreference === "forest") {
    const m = fbm2D(wx * 0.01, wz * 0.01, seed + 41, 2);
    return m > 0.55 ? "forest" : "meadow";
  }
  if (biomePreference === "meadow") {
    const m = fbm2D(wx * 0.012, wz * 0.012, seed + 53, 2);
    return m > 0.76 ? "forest" : "meadow";
  }

  const temp = fbm2D(wx * 0.0065, wz * 0.0065, seed + 101, 3);
  const moist = fbm2D(wx * 0.0065, wz * 0.0065, seed + 202, 3);
  const ridge = fbm2D(wx * 0.011, wz * 0.011, seed + 303, 3);

  if (ridge > 0.71) return "mountain";
  if (temp > 0.63 && moist < 0.48) return "desert";
  if (temp < 0.36) return "snowy";
  if (moist > 0.56) return "forest";
  return "meadow";
}

/** Walkable tunnels plus wider rooms. The same function is used above and below y=0. */
export function isCaveAir(wx, wy, wz, seed) {
  const band = 0.088 + Math.min(0.045, Math.max(0, 8 - wy) * 0.00045);
  const wormA = valueNoise3D(wx * 0.078, wy * 0.1, wz * 0.078, seed + 9100);
  const wormB = valueNoise3D(wx * 0.078 + 37, wy * 0.1, wz * 0.078, seed + 4600);
  if (Math.abs(wormA - 0.5) < band && Math.abs(wormB - 0.5) < band) return true;
  const cavern = valueNoise3D(wx * 0.03, wy * 0.038, wz * 0.03, seed + 2200);
  return cavern > 0.66;
}

export function getSurfaceHeight(wx, wz, seed, biomePreference = "balanced") {
  const baseNoise = fbm2D(wx * 0.014, wz * 0.014, seed + 501, 4, 0.5, 2.0);
  const detailNoise = fbm2D(wx * 0.045, wz * 0.045, seed + 601, 2);
  const riverVal = Math.abs(fbm2D(wx * 0.0085, wz * 0.0085, seed + 701, 3) - 0.5);
  const biome = getBiomeAt(wx, wz, seed, biomePreference);

  let height = 27 + (baseNoise - 0.5) * 16 + (detailNoise - 0.5) * 4;

  if (biomePreference === "islands") {
    height -= 6.5;
  }

  if (biome === "meadow") {
    height = 26 + (baseNoise - 0.5) * 7 + (detailNoise - 0.5) * 2;
  } else if (biome === "desert") {
    height = 26 + (baseNoise - 0.45) * 11;
  } else if (biome === "mountain") {
    height += 12 + Math.max(0, baseNoise - 0.5) * 24;
  } else if (biome === "snowy") {
    height += 5;
  }

  // Carve gentle river channels
  if (riverVal < 0.036 && biome !== "mountain") {
    const riverDepth = (1 - riverVal / 0.036) * 7;
    height -= riverDepth;
  }

  return Math.max(6, Math.min(CHUNK_HEIGHT - 14, Math.round(height)));
}

function shouldPlaceTree(wx, wz, seed, biome) {
  if (biome !== "forest" && biome !== "meadow" && biome !== "snowy") return null;
  const threshold = biome === "forest" ? 0.962 : biome === "snowy" ? 0.985 : 0.992;
  const r = hashCoords2D(wx, wz, seed + 888);
  if (r < threshold) return null;

  // Ensure spacing from immediate 4 neighbors so trunks don't fuse awkwardly
  for (let dx = -2; dx <= 2; dx++) {
    for (let dz = -2; dz <= 2; dz++) {
      if (dx === 0 && dz === 0) continue;
      if (hashCoords2D(wx + dx, wz + dz, seed + 888) > r) {
        return null;
      }
    }
  }
  return biome === "snowy" || (biome === "forest" && hashCoords2D(wx, wz, seed + 999) > 0.68)
    ? "pine"
    : "oak";
}

function placeOakTree(voxels, lx, baseY, lz) {
  const trunkH = 4;
  for (let y = 1; y <= trunkH; y++) {
    if (baseY + y < CHUNK_HEIGHT) {
      voxels[voxelIndex(lx, baseY + y, lz)] = BLOCK_IDS.OAK_WOOD;
    }
  }
  for (let dy = 3; dy <= 5; dy++) {
    const radius = dy === 5 ? 1 : 2;
    for (let dx = -radius; dx <= radius; dx++) {
      for (let dz = -radius; dz <= radius; dz++) {
        if (Math.abs(dx) === 2 && Math.abs(dz) === 2 && dy === 4) continue;
        const tx = lx + dx;
        const tz = lz + dz;
        const ty = baseY + dy;
        if (tx >= 0 && tx < CHUNK_WIDTH && tz >= 0 && tz < CHUNK_DEPTH && ty < CHUNK_HEIGHT) {
          if (voxels[voxelIndex(tx, ty, tz)] === BLOCK_IDS.AIR) {
            voxels[voxelIndex(tx, ty, tz)] = BLOCK_IDS.OAK_LEAVES;
          }
        }
      }
    }
  }
}

function placePineTree(voxels, lx, baseY, lz) {
  const trunkH = 5;
  for (let y = 1; y <= trunkH; y++) {
    if (baseY + y < CHUNK_HEIGHT) {
      voxels[voxelIndex(lx, baseY + y, lz)] = BLOCK_IDS.PINE_WOOD;
    }
  }
  const layers = [
    { dy: 2, r: 2 },
    { dy: 3, r: 2 },
    { dy: 4, r: 1 },
    { dy: 5, r: 1 },
    { dy: 6, r: 0 }
  ];
  for (const layer of layers) {
    for (let dx = -layer.r; dx <= layer.r; dx++) {
      for (let dz = -layer.r; dz <= layer.r; dz++) {
        if (layer.r === 2 && Math.abs(dx) === 2 && Math.abs(dz) === 2) continue;
        const tx = lx + dx;
        const tz = lz + dz;
        const ty = baseY + layer.dy;
        if (tx >= 0 && tx < CHUNK_WIDTH && tz >= 0 && tz < CHUNK_DEPTH && ty < CHUNK_HEIGHT) {
          if (voxels[voxelIndex(tx, ty, tz)] === BLOCK_IDS.AIR) {
            voxels[voxelIndex(tx, ty, tz)] = BLOCK_IDS.PINE_LEAVES;
          }
        }
      }
    }
  }
}

export function generateChunkBaseVoxels(chunkX, chunkZ, seed, biomePreference = "balanced") {
  const voxels = new Uint8Array(CHUNK_WIDTH * CHUNK_HEIGHT * CHUNK_DEPTH);

  const surfaceHeights = new Int16Array(CHUNK_WIDTH * CHUNK_DEPTH);
  const biomes = new Array(CHUNK_WIDTH * CHUNK_DEPTH);

  for (let lz = 0; lz < CHUNK_DEPTH; lz++) {
    for (let lx = 0; lx < CHUNK_WIDTH; lx++) {
      const wx = chunkX * CHUNK_WIDTH + lx;
      const wz = chunkZ * CHUNK_DEPTH + lz;
      const biome = getBiomeAt(wx, wz, seed, biomePreference);
      const h = getSurfaceHeight(wx, wz, seed, biomePreference);
      surfaceHeights[lx + lz * CHUNK_WIDTH] = h;
      biomes[lx + lz * CHUNK_WIDTH] = biome;

      for (let ly = 0; ly <= h; ly++) {
        let block = BLOCK_IDS.STONE;
        if (ly === h) {
          if (h <= SEA_LEVEL + 1) {
            block = biome === "snowy" ? BLOCK_IDS.SNOW : BLOCK_IDS.SAND;
          } else if (biome === "desert") {
            block = BLOCK_IDS.SAND;
          } else if (biome === "snowy" || (biome === "mountain" && h > 42)) {
            block = BLOCK_IDS.SNOW;
          } else if (biome === "mountain" && h > 34) {
            block = BLOCK_IDS.STONE;
          } else {
            block = BLOCK_IDS.GRASS;
          }
        } else if (ly >= h - 3) {
          if (biome === "desert" || h <= SEA_LEVEL + 1) {
            block = ly === h - 3 && h <= SEA_LEVEL ? BLOCK_IDS.CLAY : BLOCK_IDS.SAND;
          } else if (biome === "mountain" && h > 34) {
            block = BLOCK_IDS.STONE;
          } else {
            block = BLOCK_IDS.DIRT;
          }
        }
        voxels[voxelIndex(lx, ly, lz)] = block;
      }

      // Keep a dirt cap so meadows stay solid, and carve the stone beneath it.
      const caveCeiling = h <= SEA_LEVEL ? Math.max(1, h - 2) : Math.max(1, h - 4);
      for (let ly = 0; ly < caveCeiling; ly++) {
        if (!isCaveAir(wx, ly, wz, seed)) continue;
        voxels[voxelIndex(lx, ly, lz)] = BLOCK_IDS.AIR;
        if (ly > 0 && voxels[voxelIndex(lx, ly - 1, lz)] === BLOCK_IDS.STONE) {
          const gem = hashCoords2D(wx, wz + ly * 17, seed + 5150);
          if (gem > 0.985) voxels[voxelIndex(lx, ly - 1, lz)] = BLOCK_IDS.STAR_CRYSTAL;
          else if (gem > 0.955) voxels[voxelIndex(lx, ly - 1, lz)] = BLOCK_IDS.COBBLESTONE;
        }
      }

      // Occasional sinkhole so a tunnel can open onto the surface.
      if (h > SEA_LEVEL + 1 && hashCoords2D(wx, wz, seed + 3331) > 0.993) {
        for (let ly = caveCeiling - 1; ly >= Math.max(1, h - 16); ly--) {
          if (!isCaveAir(wx, ly, wz, seed)) continue;
          for (let cy = ly; cy <= h; cy++) {
            voxels[voxelIndex(lx, cy, lz)] = BLOCK_IDS.AIR;
          }
          break;
        }
      }

      // Fill water up to sea level
      if (h < SEA_LEVEL) {
        for (let ly = h + 1; ly <= SEA_LEVEL; ly++) {
          voxels[voxelIndex(lx, ly, lz)] = BLOCK_IDS.WATER;
        }
      }
    }
  }

  // Second pass: trees (including overhanging canopies from nearby coordinates), flowers, rocks
  for (let lz = -2; lz < CHUNK_DEPTH + 2; lz++) {
    for (let lx = -2; lx < CHUNK_WIDTH + 2; lx++) {
      const wx = chunkX * CHUNK_WIDTH + lx;
      const wz = chunkZ * CHUNK_DEPTH + lz;
      const biome = getBiomeAt(wx, wz, seed, biomePreference);
      const h = getSurfaceHeight(wx, wz, seed, biomePreference);

      if (h <= SEA_LEVEL + 1) continue;
      if (
        lx >= 0 &&
        lx < CHUNK_WIDTH &&
        lz >= 0 &&
        lz < CHUNK_DEPTH &&
        voxels[voxelIndex(lx, h, lz)] === BLOCK_IDS.AIR
      ) {
        continue;
      }

      const treeType = shouldPlaceTree(wx, wz, seed, biome);
      if (treeType === "oak") {
        placeOakTree(voxels, lx, h, lz);
      } else if (treeType === "pine") {
        placePineTree(voxels, lx, h, lz);
      } else if (lx >= 0 && lx < CHUNK_WIDTH && lz >= 0 && lz < CHUNK_DEPTH) {
        const decoRand = hashCoords2D(wx, wz, seed + 1451);
        if ((biome === "meadow" || biome === "forest") && decoRand > 0.945 && h + 1 < CHUNK_HEIGHT) {
          if (decoRand > 0.985 && biome === "forest") {
            voxels[voxelIndex(lx, h + 1, lz)] = BLOCK_IDS.MUSHROOM;
          } else if (decoRand > 0.965) {
            voxels[voxelIndex(lx, h + 1, lz)] = BLOCK_IDS.FLOWER_YELLOW;
          } else {
            voxels[voxelIndex(lx, h + 1, lz)] = BLOCK_IDS.FLOWER_RED;
          }
        } else if (
          (biome === "desert" || biome === "mountain") &&
          decoRand > 0.986 &&
          h + 1 < CHUNK_HEIGHT
        ) {
          voxels[voxelIndex(lx, h + 1, lz)] = BLOCK_IDS.COBBLESTONE;
        }
      }
    }
  }

  return voxels;
}

export function generateDeepSection(chunkX, sectionY, chunkZ, seed) {
  const voxels = new Uint8Array(CHUNK_WIDTH * DEEP_SECTION_HEIGHT * CHUNK_DEPTH);
  const baseY = sectionY * DEEP_SECTION_HEIGHT;

  for (let lz = 0; lz < CHUNK_DEPTH; lz++) {
    for (let lx = 0; lx < CHUNK_WIDTH; lx++) {
      const wx = chunkX * CHUNK_WIDTH + lx;
      const wz = chunkZ * CHUNK_DEPTH + lz;
      for (let ly = 0; ly < DEEP_SECTION_HEIGHT; ly++) {
        const wy = baseY + ly;
        if (isCaveAir(wx, wy, wz, seed)) {
          if (ly > 0 && voxels[voxelIndex(lx, ly - 1, lz)] === BLOCK_IDS.STONE) {
            const gem = hashCoords2D(wx + wy, wz, seed + 8088);
            if (gem > 0.982) voxels[voxelIndex(lx, ly - 1, lz)] = BLOCK_IDS.STAR_CRYSTAL;
            else if (gem > 0.95) voxels[voxelIndex(lx, ly - 1, lz)] = BLOCK_IDS.CLAY;
          }
          continue;
        }

        const sprinkle = hashCoords2D(wx, wz + wy * 13, seed + 77);
        const depth = -wy;
        let block = BLOCK_IDS.STONE;
        if (depth > 20 && sprinkle > 0.988) block = BLOCK_IDS.COBBLESTONE;
        else if (depth > 40 && sprinkle > 0.974) block = BLOCK_IDS.CLAY;
        voxels[voxelIndex(lx, ly, lz)] = block;
      }
    }
  }
  return voxels;
}

export function findSafeSpawnPoint(seed, biomePreference = "balanced") {
  // Search outward from (8, 8) for dry land above sea level
  for (let r = 0; r <= 48; r += 4) {
    for (let dx = -r; dx <= r; dx += 4) {
      for (let dz = -r; dz <= r; dz += 4) {
        const wx = 8 + dx;
        const wz = 8 + dz;
        const h = getSurfaceHeight(wx, wz, seed, biomePreference);
        if (h > SEA_LEVEL + 1 && h < CHUNK_HEIGHT - 10 && !isCaveAir(wx, h - 1, wz, seed)) {
          return { x: wx + 0.5, y: h + 2.2, z: wz + 0.5 };
        }
      }
    }
  }
  return { x: 8.5, y: 40, z: 8.5 };
}
