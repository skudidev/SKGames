/**
 * Shared Procedural Terrain, Multi-Octave FBM Noise, Water & Surface Detail Helpers
 * for Realistic Velocity Rush 3D Environments.
 */

import * as THREE from "three";

export function hash2(x, z, seed = 1337) {
  let n = Math.imul(x | 0, 374761393) + Math.imul(z | 0, 668265263) + Math.imul(seed | 0, 1442695041);
  n = (n ^ (n >>> 13)) | 0;
  n = Math.imul(n, 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function fade(t) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

export function noise2D(x, z, seed = 101) {
  const xi = Math.floor(x);
  const zi = Math.floor(z);
  const xf = x - xi;
  const zf = z - zi;
  const u = fade(xf);
  const v = fade(zf);
  const a = hash2(xi, zi, seed);
  const b = hash2(xi + 1, zi, seed);
  const c = hash2(xi, zi + 1, seed);
  const d = hash2(xi + 1, zi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export function fbm2D(x, z, seed = 101, octaves = 4) {
  let sum = 0;
  let amp = 0.5;
  let freq = 1.0;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    sum += noise2D(x * freq, z * freq, seed + i * 977) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.05;
  }
  return sum / norm;
}

export function createTerrainDetailTexture(kind = "grass") {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#e6e6e6";
  ctx.fillRect(0, 0, 256, 256);

  if (kind === "sand") {
    // Wind-blown desert sand ripples
    for (let y = 0; y < 256; y += 6) {
      ctx.fillStyle = y % 12 === 0 ? "rgba(255,255,255,0.22)" : "rgba(120,75,20,0.14)";
      ctx.fillRect(0, y, 256, 3);
    }
  } else if (kind === "snow") {
    for (let i = 0; i < 2200; i++) {
      const x = (i * 173) % 256;
      const y = (i * 389) % 256;
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.35)" : "rgba(148,185,225,0.18)";
      ctx.fillRect(x, y, 3, 2);
    }
  } else {
    // Organic grass / soil / stone grain
    for (let i = 0; i < 4200; i++) {
      const x = (i * 199) % 256;
      const y = (i * 467) % 256;
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.14)";
      ctx.fillRect(x, y, 2, 2);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(36, 36);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createWaterNormalTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "rgb(128,128,255)";
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 4) {
    for (let x = 0; x < 256; x += 8) {
      const v = Math.sin(x * 0.08 + y * 0.05) * 28;
      ctx.fillStyle = `rgb(${Math.round(128 + v)},${Math.round(128 - v * 0.6)},245)`;
      ctx.fillRect(x, y, 8, 4);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(22, 22);
  return tex;
}

export function createTrackAwareGround({
  spline,
  trackWidth,
  size = 940,
  segments = 96,
  detailKind = "grass",
  heightFn,
  colorFn,
  roughness = 0.88,
  metalness = 0.02
}) {
  const geo = new THREE.PlaneGeometry(size, size, segments, segments);
  geo.rotateX(-Math.PI / 2);
  geo.translate(95, 0, 15);

  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const samples = spline.samples;
  const sampleStep = 3;
  const safeClearance = trackWidth * 0.5 + 4.4;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);

    let minDistSq = Infinity;
    let nearestY = 0;
    for (let s = 0; s < samples.length; s += sampleStep) {
      const sp = samples[s].position;
      const dx = x - sp.x;
      const dz = z - sp.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < minDistSq) {
        minDistSq = d2;
        nearestY = sp.y;
      }
    }

    const dist = Math.sqrt(minDistSq);
    const rawH = heightFn(x, z, dist);
    let finalY = rawH;
    if (dist < safeClearance + 24) {
      const roadFloor = nearestY - 0.45;
      const blend = Math.max(0, Math.min(1, (dist - safeClearance) / 24));
      const smooth = blend * blend * (3 - 2 * blend);
      finalY = roadFloor + (rawH - roadFloor) * smooth;
      if (dist < safeClearance) {
        finalY = Math.min(finalY, roadFloor);
      }
    }

    pos.setY(i, finalY);
    const [r, g, b] = colorFn(x, finalY, z, dist);
    colors[i * 3] = r;
    colors[i * 3 + 1] = g;
    colors[i * 3 + 2] = b;
  }

  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const detailTex = createTerrainDetailTexture(detailKind);
  const mat = new THREE.MeshStandardMaterial({
    map: detailTex,
    vertexColors: true,
    roughness,
    metalness,
    envMapIntensity: 0.55
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;

  return {
    mesh,
    dispose() {
      geo.dispose();
      detailTex.dispose();
      mat.dispose();
    }
  };
}

export function isFarFromTrack(x, z, spline, minDist) {
  const minD2 = minDist * minDist;
  const samples = spline.samples;
  for (let i = 0; i < samples.length; i += 3) {
    const p = samples[i].position;
    const dx = x - p.x;
    const dz = z - p.z;
    if (dx * dx + dz * dz < minD2) return false;
  }
  return true;
}
