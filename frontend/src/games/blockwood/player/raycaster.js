/**
 * Fast 3D DDA (Amanatides & Woo) Voxel Raycaster.
 * Pure JS module (zero Three.js dependency).
 */

import { getBlockDef } from "../blocks/blockRegistry.js";

export function raycastVoxel(origin, direction, maxDistance, getBlockFn) {
  let x = Math.floor(origin.x);
  let y = Math.floor(origin.y);
  let z = Math.floor(origin.z);

  const dx = direction.x;
  const dy = direction.y;
  const dz = direction.z;

  const stepX = dx > 0 ? 1 : dx < 0 ? -1 : 0;
  const stepY = dy > 0 ? 1 : dy < 0 ? -1 : 0;
  const stepZ = dz > 0 ? 1 : dz < 0 ? -1 : 0;

  const tDeltaX = dx !== 0 ? Math.abs(1 / dx) : Infinity;
  const tDeltaY = dy !== 0 ? Math.abs(1 / dy) : Infinity;
  const tDeltaZ = dz !== 0 ? Math.abs(1 / dz) : Infinity;

  let tMaxX =
    dx > 0
      ? (x + 1 - origin.x) * tDeltaX
      : dx < 0
      ? (origin.x - x) * tDeltaX
      : Infinity;
  let tMaxY =
    dy > 0
      ? (y + 1 - origin.y) * tDeltaY
      : dy < 0
      ? (origin.y - y) * tDeltaY
      : Infinity;
  let tMaxZ =
    dz > 0
      ? (z + 1 - origin.z) * tDeltaZ
      : dz < 0
      ? (origin.z - z) * tDeltaZ
      : Infinity;

  let nx = 0;
  let ny = 0;
  let nz = 0;
  let t = 0;

  while (t <= maxDistance) {
    const bid = getBlockFn(x, y, z);
    if (bid !== 0) {
      const def = getBlockDef(bid);
      // Targetable blocks include solids and decor flowers/mushrooms, skip water
      if (bid !== 6 && def.shape !== "none") {
        return {
          hit: true,
          blockId: bid,
          blockPos: { x, y, z },
          normal: { x: nx, y: ny, z: nz },
          placePos: { x: x + nx, y: y + ny, z: z + nz },
          distance: t
        };
      }
    }

    if (tMaxX < tMaxY) {
      if (tMaxX < tMaxZ) {
        t = tMaxX;
        x += stepX;
        tMaxX += tDeltaX;
        nx = -stepX;
        ny = 0;
        nz = 0;
      } else {
        t = tMaxZ;
        z += stepZ;
        tMaxZ += tDeltaZ;
        nx = 0;
        ny = 0;
        nz = -stepZ;
      }
    } else {
      if (tMaxY < tMaxZ) {
        t = tMaxY;
        y += stepY;
        tMaxY += tDeltaY;
        nx = 0;
        ny = -stepY;
        nz = 0;
      } else {
        t = tMaxZ;
        z += stepZ;
        tMaxZ += tDeltaZ;
        nx = 0;
        ny = 0;
        nz = -stepZ;
      }
    }
  }

  return { hit: false };
}
