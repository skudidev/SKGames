/**
 * Environment 6: Snow Valley Challenge
 * Multi-octave FBM alpine snowdrifts, reflective frozen ice lake,
 * snow-laden 3-tier fir trees & warm timber ski chalets.
 */

import * as THREE from "three";
import { createTrackAwareGround, fbm2D, hash2, isFarFromTrack } from "./EnvironmentHelpers.js";

export function buildSnowEnvironment({ spline, trackSpec, graphicsQuality = "medium" }) {
  const group = new THREE.Group();
  const disposables = [];

  const ground = createTrackAwareGround({
    spline,
    trackWidth: trackSpec.trackWidth,
    segments: graphicsQuality === "low" ? 64 : 96,
    detailKind: "snow",
    heightFn: (x, z, dist) => {
      const centerDist = Math.hypot(x - 105, z - 10);
      if (centerDist < 88 && dist > 16) return -1.8;
      const hill = (fbm2D(x * 0.01, z * 0.01, 801, 4) - 0.38) * 20;
      return hill + Math.max(0, (dist - 38) * 0.28);
    },
    colorFn: (_x, y) => {
      if (y < 0.2) return [0.72, 0.87, 0.98];
      if (y > 22) return [0.78, 0.84, 0.9];
      return [0.94, 0.97, 1.0];
    },
    roughness: 0.6
  });
  group.add(ground.mesh);
  disposables.push(ground);

  // Reflective Frozen Ice Lake
  const iceGeo = new THREE.CircleGeometry(92, 40);
  iceGeo.rotateX(-Math.PI / 2);
  const iceMat = new THREE.MeshPhysicalMaterial({
    color: 0xcff4ff,
    roughness: 0.05,
    metalness: 0.32,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.45
  });
  const ice = new THREE.Mesh(iceGeo, iceMat);
  ice.position.set(105, 0.1, 10);
  group.add(ice);
  disposables.push(iceGeo, iceMat);

  // 3-Tier Snow-Laden Fir Trees
  const treeCount = graphicsQuality === "low" ? 85 : 160;
  const trunkGeo = new THREE.CylinderGeometry(0.24, 0.38, 3.0, 7);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3d24, roughness: 0.92 });
  const tier1Geo = new THREE.ConeGeometry(2.3, 3.5, 8);
  const tier2Geo = new THREE.ConeGeometry(1.75, 3.1, 8);
  const tier3Geo = new THREE.ConeGeometry(1.15, 2.7, 8);
  const snowTreeMat = new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.72 });

  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
  const t1 = new THREE.InstancedMesh(tier1Geo, snowTreeMat, treeCount);
  const t2 = new THREE.InstancedMesh(tier2Geo, snowTreeMat, treeCount);
  const t3 = new THREE.InstancedMesh(tier3Geo, snowTreeMat, treeCount);
  disposables.push(trunkGeo, trunkMat, tier1Geo, tier2Geo, tier3Geo, snowTreeMat);

  const dummy = new THREE.Object3D();
  let tIdx = 0;
  for (let i = 0; i < treeCount * 3 && tIdx < treeCount; i++) {
    const rx = -180 + hash2(i, 18, 501) * 560;
    const rz = -280 + hash2(i, 19, 502) * 580;
    if (Math.hypot(rx - 105, rz - 10) < 94) continue;
    if (!isFarFromTrack(rx, rz, spline, 18)) continue;

    const s = 0.8 + hash2(i, 20, 503) * 0.85;
    const by = Math.max(0.5, (fbm2D(rx * 0.01, rz * 0.01, 801, 4) - 0.38) * 18);

    dummy.scale.setScalar(s);
    dummy.position.set(rx, by + 1.4 * s, rz);
    dummy.updateMatrix();
    trunks.setMatrixAt(tIdx, dummy.matrix);

    dummy.position.set(rx, by + 3.8 * s, rz);
    dummy.updateMatrix();
    t1.setMatrixAt(tIdx, dummy.matrix);

    dummy.position.set(rx, by + 5.7 * s, rz);
    dummy.updateMatrix();
    t2.setMatrixAt(tIdx, dummy.matrix);

    dummy.position.set(rx, by + 7.5 * s, rz);
    dummy.updateMatrix();
    t3.setMatrixAt(tIdx, dummy.matrix);
    tIdx += 1;
  }
  trunks.count = t1.count = t2.count = t3.count = tIdx;
  trunks.instanceMatrix.needsUpdate = true;
  t1.instanceMatrix.needsUpdate = true;
  t2.instanceMatrix.needsUpdate = true;
  t3.instanceMatrix.needsUpdate = true;
  group.add(trunks, t1, t2, t3);

  // Cozy Timber Winter Ski Lodges with Warm Glowing Windows
  const lodgeGeo = new THREE.BoxGeometry(6.8, 3.8, 5.4);
  const lodgeMat = new THREE.MeshStandardMaterial({ color: 0x7c4d2b, roughness: 0.88 });
  const winGeo = new THREE.BoxGeometry(1.6, 1.2, 5.5);
  const winMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const roofGeo = new THREE.ConeGeometry(5.4, 2.9, 4);
  roofGeo.rotateY(Math.PI / 4);
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 });
  disposables.push(lodgeGeo, lodgeMat, winGeo, winMat, roofGeo, roofMat);

  for (const [lx, lz] of [
    [-42, -55],
    [255, 25],
    [135, 265]
  ]) {
    if (!isFarFromTrack(lx, lz, spline, 16)) continue;
    const body = new THREE.Mesh(lodgeGeo, lodgeMat);
    body.position.set(lx, 2.0, lz);
    const win = new THREE.Mesh(winGeo, winMat);
    win.position.set(lx, 2.2, lz);
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.position.set(lx, 5.2, lz);
    group.add(body, win, roof);
  }

  return {
    group,
    update() {},
    dispose() {
      for (const d of disposables) d.dispose();
    }
  };
}
