/**
 * Environment 3: Crystal Lake Circuit
 * Lush multi-octave lakeside hills, reflective rippled lake water, wooden boat piers,
 * detailed alpine cottages with chimneys & porches, and animated sailboats.
 */

import * as THREE from "three";
import {
  createTrackAwareGround,
  createWaterNormalTexture,
  fbm2D,
  hash2,
  isFarFromTrack
} from "./EnvironmentHelpers.js";

export function buildLakeEnvironment({ spline, trackSpec, graphicsQuality = "medium" }) {
  const group = new THREE.Group();
  const disposables = [];

  const ground = createTrackAwareGround({
    spline,
    trackWidth: trackSpec.trackWidth,
    segments: graphicsQuality === "low" ? 64 : 96,
    detailKind: "grass",
    heightFn: (x, z, dist) => {
      const centerDist = Math.hypot(x - 105, z - 10);
      if (centerDist < 98 && dist > 16) return -3.8;
      const hill = (fbm2D(x * 0.011, z * 0.011, 401, 4) - 0.4) * 16;
      return hill + Math.max(0, (dist - 50) * 0.16);
    },
    colorFn: (_x, y) => {
      if (y < 0.35) return [0.78, 0.71, 0.52]; // Sandy shoreline
      if (y > 9) return [0.22, 0.52, 0.25];
      return [0.25, 0.62, 0.28];
    }
  });
  group.add(ground.mesh);
  disposables.push(ground);

  // Realistic Reflective Rippled Lake Water
  const waterNormal = createWaterNormalTexture();
  const waterGeo = new THREE.PlaneGeometry(940, 940);
  waterGeo.rotateX(-Math.PI / 2);
  waterGeo.translate(95, 0.12, 15);
  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x0284c7,
    normalMap: waterNormal,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughness: 0.05,
    metalness: 0.28,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    reflectivity: 1.0,
    envMapIntensity: 1.35,
    transparent: true,
    opacity: 0.92
  });
  const water = new THREE.Mesh(waterGeo, waterMat);
  group.add(water);
  disposables.push(waterNormal, waterGeo, waterMat);

  // Deciduous Lakeside Trees (2-cluster organic crowns + textured trunks)
  const treeCount = graphicsQuality === "low" ? 75 : 145;
  const trunkGeo = new THREE.CylinderGeometry(0.24, 0.36, 3.2, 7);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.92 });
  const crownGeo = new THREE.IcosahedronGeometry(2.3, 1);
  const crownMat = new THREE.MeshStandardMaterial({ color: 0x268943, roughness: 0.86 });
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
  const crowns = new THREE.InstancedMesh(crownGeo, crownMat, treeCount);
  disposables.push(trunkGeo, trunkMat, crownGeo, crownMat);

  const dummy = new THREE.Object3D();
  let tIdx = 0;
  for (let i = 0; i < treeCount * 3 && tIdx < treeCount; i++) {
    const rx = -170 + hash2(i, 4, 201) * 540;
    const rz = -260 + hash2(i, 5, 202) * 560;
    if (Math.hypot(rx - 105, rz - 10) < 102) continue;
    if (!isFarFromTrack(rx, rz, spline, 17)) continue;
    const s = 0.8 + hash2(i, 6, 203) * 0.75;
    const baseY = (fbm2D(rx * 0.011, rz * 0.011, 401, 4) - 0.4) * 14;
    dummy.scale.setScalar(s);
    dummy.position.set(rx, Math.max(0.5, baseY) + 1.5 * s, rz);
    dummy.updateMatrix();
    trunks.setMatrixAt(tIdx, dummy.matrix);
    dummy.position.set(rx, Math.max(0.5, baseY) + 4.1 * s, rz);
    dummy.updateMatrix();
    crowns.setMatrixAt(tIdx, dummy.matrix);
    tIdx += 1;
  }
  trunks.count = crowns.count = tIdx;
  trunks.instanceMatrix.needsUpdate = true;
  crowns.instanceMatrix.needsUpdate = true;
  group.add(trunks, crowns);

  // Detailed Lakeside Cottages (timber trim, pitched roof, glowing windows, chimney) & Wooden Pier
  const wallGeo = new THREE.BoxGeometry(6.4, 3.6, 5.2);
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xf5ecd8, roughness: 0.85 });
  const roofGeo = new THREE.ConeGeometry(5.1, 2.9, 4);
  roofGeo.rotateY(Math.PI / 4);
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.8 });
  const winGeo = new THREE.BoxGeometry(1.3, 1.1, 5.3);
  const winMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const chimGeo = new THREE.BoxGeometry(0.9, 2.2, 0.9);
  disposables.push(wallGeo, wallMat, roofGeo, roofMat, winGeo, winMat, chimGeo);

  for (const [cx, cz] of [
    [-40, -60],
    [-46, -38],
    [258, 35],
    [130, 265]
  ]) {
    if (!isFarFromTrack(cx, cz, spline, 16)) continue;
    const chalet = new THREE.Group();
    const w = new THREE.Mesh(wallGeo, wallMat);
    w.position.y = 1.8;
    const win = new THREE.Mesh(winGeo, winMat);
    win.position.y = 2.0;
    const r = new THREE.Mesh(roofGeo, roofMat);
    r.position.y = 4.9;
    const ch = new THREE.Mesh(chimGeo, roofMat);
    ch.position.set(1.6, 5.2, 0);
    chalet.add(w, win, r, ch);
    chalet.position.set(cx, 0.6, cz);
    group.add(chalet);
  }

  // Wooden Pier into Crystal Lake
  const pierGeo = new THREE.BoxGeometry(4.2, 0.4, 14);
  const pier = new THREE.Mesh(pierGeo, trunkMat);
  pier.position.set(22, 0.65, 10);
  group.add(pier);
  disposables.push(pierGeo);

  // Two Animated Sailboats
  const boats = [];
  const hullGeo = new THREE.BoxGeometry(2.8, 0.85, 6.2);
  const hullMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 });
  const mastGeo = new THREE.CylinderGeometry(0.08, 0.1, 6.2, 8);
  const sailGeo = new THREE.ConeGeometry(2.3, 5.4, 3);
  const sailMat1 = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.6 });
  const sailMat2 = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.6 });
  disposables.push(hullGeo, hullMat, mastGeo, sailGeo, sailMat1, sailMat2);

  [0, Math.PI].forEach((phase, idx) => {
    const boat = new THREE.Group();
    const hull = new THREE.Mesh(hullGeo, hullMat);
    const mast = new THREE.Mesh(mastGeo, trunkMat);
    mast.position.y = 3.1;
    const sail = new THREE.Mesh(sailGeo, idx === 0 ? sailMat1 : sailMat2);
    sail.position.y = 3.3;
    boat.add(hull, mast, sail);
    group.add(boat);
    boats.push({ mesh: boat, phase, radiusX: 34 + idx * 14, radiusZ: 24 + idx * 10 });
  });

  return {
    group,
    update(time) {
      waterNormal.offset.x = time * 0.02;
      waterNormal.offset.y = time * 0.015;
      for (const b of boats) {
        const a = time * 0.18 + b.phase;
        b.mesh.position.set(105 + Math.cos(a) * b.radiusX, 0.4, 10 + Math.sin(a) * b.radiusZ);
        b.mesh.rotation.y = -a;
      }
    },
    dispose() {
      for (const d of disposables) d.dispose();
    }
  };
}
