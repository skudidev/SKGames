/**
 * Deterministic seeded PRNG and 2D value/gradient noise for procedural worlds.
 * Pure JS module (zero browser globals).
 */

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashCoords2D(x, z, seed) {
  let n = Math.imul(x | 0, 374761393) + Math.imul(z | 0, 668265263) + Math.imul(seed | 0, 1442695041);
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

export function hashCoords3D(x, y, z, seed) {
  let n =
    Math.imul(x | 0, 374761393) +
    Math.imul(y | 0, 668265263) +
    Math.imul(z | 0, 1274126177) +
    Math.imul(seed | 0, 1442695041);
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function fade(t) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function valueNoise2D(x, z, seed) {
  const xi = Math.floor(x);
  const zi = Math.floor(z);
  const xf = x - xi;
  const zf = z - zi;

  const u = fade(xf);
  const v = fade(zf);

  const v00 = hashCoords2D(xi, zi, seed);
  const v10 = hashCoords2D(xi + 1, zi, seed);
  const v01 = hashCoords2D(xi, zi + 1, seed);
  const v11 = hashCoords2D(xi + 1, zi + 1, seed);

  return lerp(lerp(v00, v10, u), lerp(v01, v11, u), v);
}

export function valueNoise3D(x, y, z, seed) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const zi = Math.floor(z);
  const u = fade(x - xi);
  const v = fade(y - yi);
  const w = fade(z - zi);

  const sample = (dx, dy, dz) => hashCoords3D(xi + dx, yi + dy, zi + dz, seed);
  const x00 = lerp(sample(0, 0, 0), sample(1, 0, 0), u);
  const x10 = lerp(sample(0, 1, 0), sample(1, 1, 0), u);
  const x01 = lerp(sample(0, 0, 1), sample(1, 0, 1), u);
  const x11 = lerp(sample(0, 1, 1), sample(1, 1, 1), u);
  return lerp(lerp(x00, x10, v), lerp(x01, x11, v), w);
}

export function fbm2D(x, z, seed, octaves = 4, persistence = 0.5, lacunarity = 2.0) {
  let total = 0;
  let amplitude = 1;
  let frequency = 1;
  let maxVal = 0;

  for (let i = 0; i < octaves; i++) {
    total += valueNoise2D(x * frequency, z * frequency, seed + i * 1013) * amplitude;
    maxVal += amplitude;
    amplitude *= persistence;
    frequency *= lacunarity;
  }

  return total / maxVal;
}
