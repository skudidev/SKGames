/**
 * Environment 1: Neon City Circuit
 * Stepped architectural skyscrapers with podiums, reflective curtain-wall towers,
 * elevated bridge support piers, curved streetlights & urban boulevard greenery.
 */

import * as THREE from "three";
import { createTrackAwareGround, hash2, isFarFromTrack } from "./EnvironmentHelpers.js";

function createFacadeTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#1e293b";
  ctx.fillRect(0, 0, 256, 512);

  // Horizontal concrete spandrel bands + sunlit/lit curtain glass panes
  for (let y = 10; y < 500; y += 22) {
    ctx.fillStyle = "#334155";
    ctx.fillRect(0, y - 4, 256, 4);
    for (let x = 10; x < 244; x += 22) {
      const r = hash2(x, y, 77);
      if (r > 0.72) ctx.fillStyle = "#fef08a";
      else if (r > 0.45) ctx.fillStyle = "#7dd3fc";
      else if (r > 0.2) ctx.fillStyle = "#3b82f6";
      else ctx.fillStyle = "#0f172a";
      ctx.fillRect(x, y, 16, 14);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function buildCityEnvironment({ spline, trackSpec, graphicsQuality = "medium" }) {
  const group = new THREE.Group();
  const disposables = [];
  const animated = [];

  const ground = createTrackAwareGround({
    spline,
    trackWidth: trackSpec.trackWidth,
    segments: graphicsQuality === "low" ? 56 : 84,
    detailKind: "concrete",
    heightFn: () => -0.35,
    colorFn: (_x, _y, _z, dist) =>
      dist < 28 ? [0.28, 0.31, 0.36] : [0.2, 0.26, 0.24],
    roughness: 0.9
  });
  group.add(ground.mesh);
  disposables.push(ground);

  const facadeTex = createFacadeTexture();
  const towerMat = new THREE.MeshStandardMaterial({
    map: facadeTex,
    emissive: 0x1e3a5f,
    emissiveMap: facadeTex,
    emissiveIntensity: 0.48,
    roughness: 0.25,
    metalness: 0.55
  });
  const glassTowerMat = new THREE.MeshPhysicalMaterial({
    color: 0x0284c7,
    emissive: 0x0369a1,
    emissiveIntensity: 0.22,
    roughness: 0.1,
    metalness: 0.8,
    clearcoat: 0.9
  });
  const podiumMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.72, metalness: 0.2 });
  disposables.push(facadeTex, towerMat, glassTowerMat, podiumMat);

  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  const spireGeo = new THREE.CylinderGeometry(0.12, 0.3, 1, 8);
  disposables.push(boxGeo, spireGeo);

  const countLimit = graphicsQuality === "low" ? 60 : graphicsQuality === "medium" ? 105 : 145;
  let placed = 0;

  for (let gx = -125; gx <= 315 && placed < countLimit; gx += 40) {
    for (let gz = -280; gz <= 290 && placed < countLimit; gz += 40) {
      const jx = gx + (hash2(gx, gz, 11) - 0.5) * 14;
      const jz = gz + (hash2(gx, gz, 22) - 0.5) * 14;
      if (!isFarFromTrack(jx, jz, spline, 22)) continue;

      const w = 13 + hash2(gx, gz, 33) * 12;
      const d = 13 + hash2(gx, gz, 44) * 12;
      const h = 26 + hash2(gx, gz, 55) * 70;
      const isGlass = hash2(gx, gz, 66) > 0.65;

      // Architectural Podium Base
      const podiumH = 6;
      const podium = new THREE.Mesh(boxGeo, podiumMat);
      podium.scale.set(w * 1.12, podiumH, d * 1.12);
      podium.position.set(jx, podiumH / 2 - 0.4, jz);
      group.add(podium);

      // Main Tower Shaft
      const shaft = new THREE.Mesh(boxGeo, isGlass ? glassTowerMat : towerMat);
      shaft.scale.set(w, h, d);
      shaft.position.set(jx, h / 2 - 0.4, jz);
      shaft.castShadow = graphicsQuality === "high";
      group.add(shaft);

      // Stepped Upper Setback Crown + Spire
      if (h > 44) {
        const upperH = 11;
        const crown = new THREE.Mesh(boxGeo, isGlass ? glassTowerMat : towerMat);
        crown.scale.set(w * 0.68, upperH, d * 0.68);
        crown.position.set(jx, h + upperH / 2 - 0.4, jz);
        group.add(crown);

        const spire = new THREE.Mesh(spireGeo, podiumMat);
        spire.scale.set(1, 10, 1);
        spire.position.set(jx, h + upperH + 4.5, jz);
        group.add(spire);
      }

      // Glowing Rooftop Trim
      const capGeo = new THREE.BoxGeometry(w * 0.72, 0.55, d * 0.72);
      const capMat = new THREE.MeshBasicMaterial({
        color: isGlass ? 0x38bdf8 : hash2(gx, gz, 77) > 0.5 ? 0xf472b6 : 0xfacc15
      });
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.set(jx, (h > 44 ? h + 11 : h) - 0.3, jz);
      group.add(cap);
      disposables.push(capGeo, capMat);
      if (h > 65) animated.push({ mesh: cap, phase: placed * 0.6 });

      placed += 1;
    }
  }

  // Concrete Bridge Support Piers beneath elevated track sections (y > 2.2)
  const pierGeo = new THREE.BoxGeometry(2.4, 1, 2.4);
  for (let i = 0; i < spline.samples.length; i += 14) {
    const s = spline.samples[i];
    if (s.position.y > 2.0) {
      const pierH = s.position.y + 0.6;
      const pier = new THREE.Mesh(pierGeo, podiumMat);
      pier.scale.y = pierH;
      pier.position.set(s.position.x, pierH / 2 - 0.5, s.position.z);
      group.add(pier);
    }
  }
  disposables.push(pierGeo);

  // Boulevard Curved Streetlights
  const poleGeo = new THREE.CylinderGeometry(0.11, 0.16, 6.4, 8);
  const armGeo = new THREE.BoxGeometry(1.6, 0.1, 0.12);
  const bulbGeo = new THREE.BoxGeometry(0.7, 0.14, 0.32);
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.75, roughness: 0.3 });
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  disposables.push(poleGeo, armGeo, bulbGeo, poleMat, bulbMat);

  const step = graphicsQuality === "low" ? 28 : 16;
  let lightBudget = graphicsQuality === "high" ? 18 : graphicsQuality === "medium" ? 10 : 0;
  for (let i = 0; i < spline.samples.length; i += step) {
    const s = spline.samples[i];
    const side = (i / step) % 2 === 0 ? 1 : -1;
    const lx = s.position.x + s.right.x * side * (trackSpec.trackWidth * 0.5 + 4.1);
    const lz = s.position.z + s.right.z * side * (trackSpec.trackWidth * 0.5 + 4.1);

    const lampGroup = new THREE.Group();
    lampGroup.position.set(lx, s.position.y, lz);
    lampGroup.rotation.y = Math.atan2(s.right.x * -side, s.right.z * -side);

    const pole = new THREE.Mesh(poleGeo, poleMat);
    pole.position.y = 3.2;
    const arm = new THREE.Mesh(armGeo, poleMat);
    arm.position.set(0, 6.3, 0.75);
    arm.rotation.y = Math.PI / 2;
    const bulb = new THREE.Mesh(bulbGeo, bulbMat);
    bulb.position.set(0, 6.2, 1.35);
    lampGroup.add(pole, arm, bulb);

    if (lightBudget > 0 && i % (step * 3) === 0) {
      const glow = new THREE.PointLight(0xffe08a, 1.35, 28, 2);
      glow.position.set(0, 6.1, 1.35);
      lampGroup.add(glow);
      lightBudget -= 1;
    }
    group.add(lampGroup);
  }

  return {
    group,
    update(time) {
      for (const item of animated) {
        item.mesh.scale.y = 0.7 + Math.sin(time * 2.5 + item.phase) * 0.3;
      }
    },
    dispose() {
      for (const d of disposables) d.dispose();
    }
  };
}
