/**
 * Tile AABB helpers for Palace Runner.
 * Actor.y is FEET (bottom). Body occupies [y - h, y).
 * Actor.vx / vy are pixels per second.
 */

export const TILE = 48;
export const ROOM_W = 16;
export const ROOM_H = 10;

export function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function solidAt(map, tx, ty, gatesOpen) {
  if (ty < 0 || ty >= map.length || tx < 0 || tx >= map[0].length) return true;
  const c = map[ty][tx];
  if (c === "#" || c === "=" || c === "L") return true;
  if (c === "G" && !gatesOpen.has(`${tx},${ty}`)) return true;
  return false;
}

export function resolveActor(actor, map, gatesOpen, dt = 1 / 60) {
  const w = actor.w;
  const h = actor.h;

  // --- Horizontal (body only — exclude the exact feet line so floor isn't a wall) ---
  actor.x += actor.vx * dt;
  {
    const top = Math.floor((actor.y - h + 1) / TILE);
    const bottom = Math.floor((actor.y - 1) / TILE);
    const left = Math.floor(actor.x / TILE);
    const right = Math.floor((actor.x + w - 1) / TILE);
    for (let ty = top; ty <= bottom; ty++) {
      for (let tx = left; tx <= right; tx++) {
        if (!solidAt(map, tx, ty, gatesOpen)) continue;
        const tileLeft = tx * TILE;
        const tileRight = tileLeft + TILE;
        if (actor.vx > 0) actor.x = tileLeft - w;
        else if (actor.vx < 0) actor.x = tileRight;
        actor.vx = 0;
      }
    }
  }

  // --- Vertical ---
  actor.y += actor.vy * dt;
  actor.onGround = false;
  actor.canHang = false;

  const left = Math.floor(actor.x / TILE);
  const right = Math.floor((actor.x + w - 1) / TILE);

  if (actor.vy < 0) {
    // Head bump — top of body
    const headRow = Math.floor((actor.y - h) / TILE);
    for (let tx = left; tx <= right; tx++) {
      if (!solidAt(map, tx, headRow, gatesOpen)) continue;
      actor.y = (headRow + 1) * TILE + h;
      actor.vy = 0;
      break;
    }
  } else {
    // Feet land on any solid whose top is at or above current feet
    const feetRow = Math.floor(actor.y / TILE);
    for (let tx = left; tx <= right; tx++) {
      if (!solidAt(map, tx, feetRow, gatesOpen)) continue;
      actor.y = feetRow * TILE;
      actor.vy = 0;
      actor.onGround = true;
      break;
    }
  }

  // Extra ground probe: if nearly resting, stick to floor under feet
  if (!actor.onGround && actor.vy >= 0) {
    const probeRow = Math.floor((actor.y + 2) / TILE);
    for (let tx = left; tx <= right; tx++) {
      if (!solidAt(map, tx, probeRow, gatesOpen)) continue;
      actor.y = probeRow * TILE;
      actor.vy = 0;
      actor.onGround = true;
      break;
    }
  }

  // Ledge hang probe
  if (!actor.onGround && actor.vy >= 0) {
    const face = actor.facing >= 0 ? 1 : -1;
    const handX = face > 0 ? actor.x + w + 2 : actor.x - 2;
    const handY = actor.y - h + 10;
    const hx = Math.floor(handX / TILE);
    const hy = Math.floor(handY / TILE);
    const aboveEmpty = !solidAt(map, hx, hy - 1, gatesOpen);
    const ledgeSolid = solidAt(map, hx, hy, gatesOpen);
    if (ledgeSolid && aboveEmpty) {
      actor.canHang = true;
      actor.hangTile = { x: hx, y: hy };
    }
  }
}
