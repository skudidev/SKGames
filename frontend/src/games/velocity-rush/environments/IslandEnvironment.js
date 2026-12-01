/**
 * Environment 5: Tropical Island Speedway
 * Rippled turquoise ocean lagoon, sandy beaches, lush island hills,
 * curved multi-frond swaying palm trees & coastal boulders.
 */

import * as THREE from "three";
import {
  createTrackAwareGround,
  createWaterNormalTexture,
  fbm2D,
  hash2,
  isFarFromTrack
} from "./EnvironmentHelpers.js";

export function buildIslandEnvironment({ spline, trackSpec, graphicsQuality = "medium" }) {
  const group = new THREE.Group();
  const disposables = [];
  const palmCrowns = [];

  const ground = createTrackAwareGround({
    spline,
    trackWidth: trackSpec.trackWidth,
    segments: graphicsQuality === "low" ? 64 : 96,
    detailKind: "sand",
    heightFn: (x, z, dist) => {
      if (dist > 46) return -4.2;
      const hill = (fbm2D(x * 0.015, z * 0.015, 701, 3) - 0.35) * 6;
      return Math.max(-0.2, hill + 0.5);
    },
    colorFn: (_x, y) =>
      y < 0.75 ? [0.95, 0.87, 0.63] : [0.2, 0.66, 0.32]
  });
  group.add(ground.mesh);
  disposables.push(ground);

  // Rippled Turquoise Lagoon Ocean
  const waterNormal = createWaterNormalTexture();
  const oceanGeo = new THREE.PlaneGeometry(1150, 1150);
  oceanGeo.rotateX(-Math.PI / 2);
  oceanGeo.translate(95, -0.22, 15);
  const oceanMat = new THREE.MeshPhysicalMaterial({
    color: 0x14b8a6,
    normalMap: waterNormal,
    normalScale: new THREE.Vector2(0.62, 0.62),
    roughness: 0.06,
    metalness: 0.22,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.4,
    transparent: true,
    opacity: 0.93
  });
  group.add(new THREE.Mesh(oceanGeo, oceanMat));
  disposables.push(waterNormal, oceanGeo, oceanMat);

  // Curved Multi-Frond Palm Trees
  const segGeo = new THREE.CylinderGeometry(0.2, 0.3, 2.2, 7);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x8b5a34, roughness: 0.92 });
  const frondGeo = new THREE.BoxGeometry(0.55, 0.08, 3.2);
  const frondMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.75 });
  disposables.push(segGeo, trunkMat, frondGeo, frondMat);

  const palmLimit = graphicsQuality === "low" ? 36 : 68;
  let placed = 0;
  for (let i = 0; i < 280 && placed < palmLimit; i++) {
    const px = -120 + hash2(i, 15, 401) * 440;
    const pz = -260 + hash2(i, 16, 402) * 540;
    if (!isFarFromTrack(px, pz, spline, 16)) continue;
    if (isFarFromTrack(px, pz, spline, 40)) continue;

    const palm = new THREE.Group();
    const lean = (hash2(i, 17, 403) - 0.5) * 0.25;

    const s1 = new THREE.Mesh(segGeo, trunkMat);
    s1.position.y = 1.1;
    s1.rotation.z = lean * 0.6;
    const s2 = new THREE.Mesh(segGeo, trunkMat);
    s2.position.set(-lean * 0.9, 3.1, 0);
    s2.rotation.z = lean * 1.2;
    const s3 = new THREE.Mesh(segGeo, trunkMat);
    s3.position.set(-lean * 2.2, 5.0, 0);
    s3.rotation.z = lean * 1.8;

    const crown = new THREE.Group();
    crown.position.set(-lean * 2.8, 6.0, 0);
    for (let f = 0; f < 6; f++) {
      const frond = new THREE.Mesh(frondGeo, frondMat);
      const a = (f / 6) * Math.PI * 2;
      frond.rotation.y = a;
      frond.rotation.x = 0.28;
      frond.position.set(Math.sin(a) * 1.4, -0.2, Math.cos(a) * 1.4);
      crown.add(frond);
    }

    palm.add(s1, s2, s3, crown);
    palm.position.set(px, 0.2, pz);
    group.add(palm);
    palmCrowns.push({ mesh: crown, phase: i * 0.5 });
    placed += 1;
  }

  return {
    group,
    update(time) {
      waterNormal.offset.x = time * 0.025;
      waterNormal.offset.y = -time * 0.015;
      for (const c of palmCrowns) {
        c.mesh.rotation.z = Math.sin(time * 1.5 + c.phase) * 0.07;
      }
    },
    dispose() {
      for (const d of disposables) d.dispose();
    }
  };
}
