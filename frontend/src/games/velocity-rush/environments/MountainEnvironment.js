/**
 * Environment 2: Alpine Mountain Run
 * Multi-octave FBM alpine peaks with natural snowline & granite strata,
 * 3-tiered evergreen pine forests, rocky boulders, bridge piers & stone tunnel portals.
 */

import * as THREE from "three";
import { createTrackAwareGround, fbm2D, hash2, isFarFromTrack } from "./EnvironmentHelpers.js";

export function buildMountainEnvironment({ spline, trackSpec, graphicsQuality = "medium" }) {
  const group = new THREE.Group();
  const disposables = [];

  const ground = createTrackAwareGround({
    spline,
    trackWidth: trackSpec.trackWidth,
    segments: graphicsQuality === "low" ? 68 : 104,
    detailKind: "grass",
    heightFn: (x, z, dist) => {
      const f = fbm2D(x * 0.009, z * 0.009, 211, 4);
      const ridge = 1 - Math.abs(fbm2D(x * 0.006, z * 0.006, 313, 3) * 2 - 1);
      const rim = Math.max(0, (dist - 36) * 0.38);
      return (f - 0.35) * 26 + ridge * 24 + Math.min(68, rim);
    },
    colorFn: (_x, y) => {
      if (y > 28) return [0.94, 0.96, 0.99]; // Snowcap
      if (y > 19) return [0.48, 0.52, 0.56]; // Alpine granite
      if (y > 10) return [0.24, 0.48, 0.25]; // High meadow
      return [0.19, 0.45, 0.21]; // Valley pine grass
    }
  });
  group.add(ground.mesh);
  disposables.push(ground);

  // 3-Tiered Layered Pine Trees (realistic evergreen silhouettes)
  const treeCount = graphicsQuality === "low" ? 95 : graphicsQuality === "medium" ? 175 : 240;
  const trunkGeo = new THREE.CylinderGeometry(0.24, 0.38, 3.0, 7);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.95 });
  const tier1Geo = new THREE.ConeGeometry(2.3, 3.6, 8);
  const tier2Geo = new THREE.ConeGeometry(1.8, 3.2, 8);
  const tier3Geo = new THREE.ConeGeometry(1.2, 2.8, 8);
  const pineMat = new THREE.MeshStandardMaterial({
    color: 0x176338,
    roughness: 0.82,
    envMapIntensity: 0.35
  });

  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
  const t1 = new THREE.InstancedMesh(tier1Geo, pineMat, treeCount);
  const t2 = new THREE.InstancedMesh(tier2Geo, pineMat, treeCount);
  const t3 = new THREE.InstancedMesh(tier3Geo, pineMat, treeCount);
  disposables.push(trunkGeo, trunkMat, tier1Geo, tier2Geo, tier3Geo, pineMat);

  const dummy = new THREE.Object3D();
  let tIdx = 0;
  for (let i = 0; i < treeCount * 3 && tIdx < treeCount; i++) {
    const rx = -180 + hash2(i, 1, 101) * 560;
    const rz = -280 + hash2(i, 2, 102) * 580;
    if (!isFarFromTrack(rx, rz, spline, 18)) continue;

    const f = fbm2D(rx * 0.009, rz * 0.009, 211, 4);
    const baseY = (f - 0.35) * 26 + 6;
    if (baseY > 22) continue;

    const scale = 0.85 + hash2(i, 3, 103) * 0.85;
    dummy.scale.setScalar(scale);

    dummy.position.set(rx, baseY + 1.5 * scale, rz);
    dummy.updateMatrix();
    trunks.setMatrixAt(tIdx, dummy.matrix);

    dummy.position.set(rx, baseY + 4.0 * scale, rz);
    dummy.updateMatrix();
    t1.setMatrixAt(tIdx, dummy.matrix);

    dummy.position.set(rx, baseY + 6.0 * scale, rz);
    dummy.updateMatrix();
    t2.setMatrixAt(tIdx, dummy.matrix);

    dummy.position.set(rx, baseY + 7.9 * scale, rz);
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

  // Granite Boulders along Mountain Roadside
  const rockGeo = new THREE.DodecahedronGeometry(2.2, 1);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.92 });
  const rocks = new THREE.InstancedMesh(rockGeo, rockMat, 48);
  let rIdx = 0;
  for (let i = 0; i < 160 && rIdx < 48; i++) {
    const rx = -160 + hash2(i, 4, 151) * 520;
    const rz = -260 + hash2(i, 5, 152) * 540;
    if (!isFarFromTrack(rx, rz, spline, 15)) continue;
    if (isFarFromTrack(rx, rz, spline, 34)) continue;
    dummy.position.set(rx, 4 + hash2(i, 6, 153) * 6, rz);
    dummy.rotation.set(hash2(i, 7, 154) * 3, hash2(i, 8, 155) * 3, 0);
    dummy.scale.set(0.7 + hash2(i, 9, 156), 0.55 + hash2(i, 10, 157) * 0.6, 0.8);
    dummy.updateMatrix();
    rocks.setMatrixAt(rIdx++, dummy.matrix);
  }
  rocks.count = rIdx;
  rocks.instanceMatrix.needsUpdate = true;
  group.add(rocks);
  disposables.push(rockGeo, rockMat);

  // Stone Mountain Tunnel Portals with Warm Amber Interior Lights
  const archGeo = new THREE.TorusGeometry(trackSpec.trackWidth * 0.68, 2.5, 10, 20, Math.PI);
  const lampGeo = new THREE.BoxGeometry(0.8, 0.35, 1.8);
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  disposables.push(archGeo, lampGeo, lampMat);

  for (const tVal of [0.33, 0.365, 0.4]) {
    const f = spline.getFrameAtT(tVal);
    const arch = new THREE.Mesh(archGeo, rockMat);
    arch.position.set(f.position.x, f.position.y - 0.5, f.position.z);
    arch.rotation.y = Math.atan2(f.tangent.x, f.tangent.z);
    group.add(arch);

    const lamp = new THREE.Mesh(lampGeo, lampMat);
    lamp.position.set(f.position.x, f.position.y + trackSpec.trackWidth * 0.52, f.position.z);
    lamp.rotation.y = Math.atan2(f.tangent.x, f.tangent.z);
    group.add(lamp);
  }

  return {
    group,
    update() {},
    dispose() {
      for (const d of disposables) d.dispose();
    }
  };
}
