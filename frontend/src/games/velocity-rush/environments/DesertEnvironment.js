/**
 * Environment 4: Golden Desert Rally
 * Wind-rippled sand dunes (FBM), stratified canyon mesas, natural rock arch,
 * multi-arm saguaro cacti & sandstone boulders.
 */

import * as THREE from "three";
import { createTrackAwareGround, fbm2D, hash2, isFarFromTrack } from "./EnvironmentHelpers.js";

export function buildDesertEnvironment({ spline, trackSpec, graphicsQuality = "medium" }) {
  const group = new THREE.Group();
  const disposables = [];

  const ground = createTrackAwareGround({
    spline,
    trackWidth: trackSpec.trackWidth,
    segments: graphicsQuality === "low" ? 64 : 96,
    detailKind: "sand",
    heightFn: (x, z, dist) => {
      const dune = (fbm2D(x * 0.011, z * 0.011, 601, 4) - 0.42) * 16;
      const ripple = Math.sin(x * 0.045 + z * 0.025) * 1.4;
      return dune + ripple + Math.max(0, (dist - 55) * 0.16);
    },
    colorFn: (_x, y) =>
      y > 10 ? [0.76, 0.42, 0.25] : [0.91, 0.76, 0.46],
    roughness: 0.94
  });
  group.add(ground.mesh);
  disposables.push(ground);

  // Stratified 2-Tier Sandstone Canyon Mesas
  const mesaBaseGeo = new THREE.CylinderGeometry(10, 14, 14, 8);
  const mesaTopGeo = new THREE.CylinderGeometry(6.5, 9, 8, 8);
  const mesaMat1 = new THREE.MeshStandardMaterial({
    color: 0xb94e2c,
    roughness: 0.88,
    metalness: 0.08,
    envMapIntensity: 0.45
  });
  const mesaMat2 = new THREE.MeshStandardMaterial({
    color: 0xd97342,
    roughness: 0.84,
    metalness: 0.06,
    envMapIntensity: 0.5
  });
  disposables.push(mesaBaseGeo, mesaTopGeo, mesaMat1, mesaMat2);

  const mesaCount = graphicsQuality === "low" ? 18 : 30;
  let mPlaced = 0;
  for (let i = 0; i < 110 && mPlaced < mesaCount; i++) {
    const mx = -210 + hash2(i, 7, 301) * 610;
    const mz = -300 + hash2(i, 8, 302) * 620;
    if (!isFarFromTrack(mx, mz, spline, 30)) continue;
    const s = 0.8 + hash2(i, 9, 303) * 1.4;

    const mesaGroup = new THREE.Group();
    const base = new THREE.Mesh(mesaBaseGeo, mesaMat1);
    base.position.y = 6;
    const top = new THREE.Mesh(mesaTopGeo, mesaMat2);
    top.position.y = 16;
    mesaGroup.add(base, top);
    mesaGroup.scale.set(s, 0.8 + hash2(i, 10, 304) * 0.8, s);
    mesaGroup.position.set(mx, 0, mz);
    mesaGroup.rotation.y = hash2(i, 11, 305) * Math.PI;
    group.add(mesaGroup);
    mPlaced += 1;
  }

  // Iconic Natural Sandstone Arch spanning a scenic straight
  const archFrame = spline.getFrameAtT(0.45);
  const rockArchGeo = new THREE.TorusGeometry(trackSpec.trackWidth * 0.85, 2.8, 8, 18, Math.PI);
  const rockArch = new THREE.Mesh(rockArchGeo, mesaMat1);
  rockArch.position.set(archFrame.position.x, archFrame.position.y - 1.2, archFrame.position.z);
  rockArch.rotation.y = Math.atan2(archFrame.tangent.x, archFrame.tangent.z);
  group.add(rockArch);
  disposables.push(rockArchGeo);

  // Saguaro Cacti with Arms (Instanced trunks + arms)
  const cactusCount = graphicsQuality === "low" ? 55 : 115;
  const trunkGeo = new THREE.CylinderGeometry(0.3, 0.36, 3.8, 8);
  const armGeo = new THREE.CylinderGeometry(0.2, 0.24, 1.5, 7);
  const cactusMat = new THREE.MeshStandardMaterial({ color: 0x2d7a47, roughness: 0.85 });
  const trunks = new THREE.InstancedMesh(trunkGeo, cactusMat, cactusCount);
  const arms = new THREE.InstancedMesh(armGeo, cactusMat, cactusCount);
  disposables.push(trunkGeo, armGeo, cactusMat);

  const dummy = new THREE.Object3D();
  let cIdx = 0;
  for (let i = 0; i < cactusCount * 3 && cIdx < cactusCount; i++) {
    const cx = -180 + hash2(i, 12, 310) * 560;
    const cz = -270 + hash2(i, 13, 311) * 580;
    if (!isFarFromTrack(cx, cz, spline, 17)) continue;
    const s = 0.75 + hash2(i, 14, 312) * 0.75;
    const groundY = (fbm2D(cx * 0.011, cz * 0.011, 601, 4) - 0.42) * 16;

    dummy.scale.setScalar(s);
    dummy.rotation.set(0, hash2(i, 15, 313) * Math.PI, 0);
    dummy.position.set(cx, groundY + 1.8 * s, cz);
    dummy.updateMatrix();
    trunks.setMatrixAt(cIdx, dummy.matrix);

    dummy.position.set(cx + 0.65 * s, groundY + 2.3 * s, cz);
    dummy.rotation.z = -0.35;
    dummy.updateMatrix();
    arms.setMatrixAt(cIdx, dummy.matrix);
    cIdx += 1;
  }
  trunks.count = arms.count = cIdx;
  trunks.instanceMatrix.needsUpdate = true;
  arms.instanceMatrix.needsUpdate = true;
  group.add(trunks, arms);

  return {
    group,
    update() {},
    dispose() {
      for (const d of disposables) d.dispose();
    }
  };
}
