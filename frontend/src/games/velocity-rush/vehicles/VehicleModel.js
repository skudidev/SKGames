/**
 * Realistic Sculpted 3D Procedural Vehicle Builder (12 Original Fictional Cars).
 * Forward direction is -Z.
 *
 * Uses multi-station lofted curved cross-sections for:
 *  - Aerodynamic sculpted body hull (tapered nose, flared wheel haunches, pinched waist, curved hood crown)
 *  - Tapered greenhouse cabin (curved windshield, side windows, rear fastback glass, A/B/C pillars, painted roof)
 *  - Multi-element LED headlights (housing + DRL strip + projector lenses) & LED taillights
 *  - Rounded LatheGeometry treaded tires, alloy rims, brake rotors, red calipers & wheel arches
 *  - Sculpted front splitter, honeycomb grille, side skirts, mirrors, rear diffuser, spoilers & exhausts
 */

import * as THREE from "three";
import { getVehicleSpec } from "./VehicleRegistry.js";
import { mergeCustomization } from "./VehicleCustomization.js";
import { createVehicleMaterials } from "./VehicleMaterials.js";

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function buildLoftedMesh(stations, ringPointsFn, halfL, halfW, material, { capEnds = true } = {}) {
  const positions = [];
  const uvs = [];
  const indices = [];

  const ringCount = ringPointsFn(stations[0]).length;

  for (let sIdx = 0; sIdx < stations.length; sIdx++) {
    const st = stations[sIdx];
    const pts = ringPointsFn(st);
    for (let rIdx = 0; rIdx < ringCount; rIdx++) {
      const p = pts[rIdx];
      positions.push(p[0], p[1], p[2]);
      const u = Math.max(0, Math.min(1, (p[0] + halfW) / (halfW * 2)));
      const v = Math.max(0, Math.min(1, 1 - (p[2] + halfL) / (halfL * 2)));
      uvs.push(u, v);
    }
  }

  for (let sIdx = 0; sIdx < stations.length - 1; sIdx++) {
    const rowA = sIdx * ringCount;
    const rowB = (sIdx + 1) * ringCount;
    for (let r = 0; r < ringCount; r++) {
      const rNext = (r + 1) % ringCount;
      const a = rowA + r;
      const b = rowA + rNext;
      const c = rowB + rNext;
      const d = rowB + r;
      // Outward-facing CCW winding around body cross-section (+X -> +Y -> -X) along +Z
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  if (capEnds) {
    // Front cap (station 0, facing -Z)
    const fPts = ringPointsFn(stations[0]);
    let fcx = 0, fcy = 0, fcz = 0;
    for (const p of fPts) { fcx += p[0]; fcy += p[1]; fcz += p[2]; }
    const fCenterIdx = positions.length / 3;
    positions.push(fcx / ringCount, fcy / ringCount, fcz / ringCount - 0.04);
    uvs.push(0.5, 1.0);
    for (let r = 0; r < ringCount; r++) {
      const rNext = (r + 1) % ringCount;
      indices.push(fCenterIdx, rNext, r);
    }

    // Rear cap (last station, facing +Z)
    const lastRow = (stations.length - 1) * ringCount;
    const rPts = ringPointsFn(stations[stations.length - 1]);
    let rcx = 0, rcy = 0, rcz = 0;
    for (const p of rPts) { rcx += p[0]; rcy += p[1]; rcz += p[2]; }
    const rCenterIdx = positions.length / 3;
    positions.push(rcx / ringCount, rcy / ringCount, rcz / ringCount + 0.03);
    uvs.push(0.5, 0.0);
    for (let r = 0; r < ringCount; r++) {
      const rNext = (r + 1) % ringCount;
      indices.push(rCenterIdx, lastRow + r, lastRow + rNext);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function buildSculptedBodyHull(spec, paintMat) {
  const b = spec.blueprint;
  const halfL = b.length / 2;
  const halfW = b.width / 2;
  const cl = b.clearance;
  const beltBase = cl + (spec.vehicleClass === "offroad" ? 0.56 : 0.44);
  const noseLow = cl + (spec.vehicleClass === "offroad" ? 0.44 : 0.22 + (1 - b.noseSlope) * 0.16);
  const wheelZFront = -halfL + 0.78;
  const wheelZRear = halfL - 0.78;

  const numStations = 20;
  const stations = [];
  for (let i = 0; i <= numStations; i++) {
    const t = i / numStations; // 0 = front tip (-halfL), 1 = rear tail (+halfL)
    const z = -halfL + t * b.length;

    // Aerodynamic plan-view width envelope (tapered nose, flared front/rear fenders, pinched waist)
    const frontTaper = 0.74 + 0.26 * smoothstep(0.0, 0.16, t);
    const rearTaper = 0.86 + 0.14 * (1 - smoothstep(0.84, 1.0, t));
    const frontHaunch = Math.exp(-((z - wheelZFront) ** 2) / 0.28) * (0.04 + b.archFlare * 0.4);
    const rearHaunch = Math.exp(-((z - wheelZRear) ** 2) / 0.34) * (0.06 + b.archFlare * 0.55);
    const waistPinch = spec.vehicleClass === "supercar" ? -Math.exp(-((z - 0.05) ** 2) / 0.45) * 0.055 : 0;
    const w = halfW * Math.min(1.09, frontTaper * rearTaper + frontHaunch + rearHaunch + waistPinch);

    // Subtle wheel-well tuck on the lower rocker so alloy wheels & brake calipers sit cleanly proud
    const wellTuck =
      (Math.exp(-((z - wheelZFront) ** 2) / 0.15) + Math.exp(-((z - wheelZRear) ** 2) / 0.15)) *
      0.16;

    // Side elevation profile (sleek rising beltline + hood power bulge + rear diffuser rake)
    const hoodRise = smoothstep(0.0, 0.32, t);
    const rearDeckRise = smoothstep(0.55, 0.96, t) * 0.06;
    const beltY = noseLow + (beltBase - noseLow) * hoodRise + rearDeckRise;

    const frontChinLift = (1 - smoothstep(0.0, 0.08, t)) * 0.04;
    const rearDiffuserRake = smoothstep(0.84, 1.0, t) * 0.08;
    const botY = cl + frontChinLift + rearDiffuserRake;

    const crown = spec.vehicleClass === "offroad" ? 0.05 : 0.085 * smoothstep(0.02, 0.25, t);
    stations.push({ z, w, wellTuck, botY, beltY, crown });
  }

  return buildLoftedMesh(
    stations,
    (st) => [
      [st.w * (0.82 - st.wellTuck), st.botY, st.z],
      [st.w * (0.94 - st.wellTuck * 0.9), st.botY + 0.1, st.z],
      [st.w * (0.99 - st.wellTuck * 0.5), st.botY + (st.beltY - st.botY) * 0.56, st.z],
      [st.w * 0.93, st.beltY - 0.03, st.z],
      [st.w * 0.72, st.beltY + st.crown * 0.65, st.z],
      [0, st.beltY + st.crown, st.z],
      [-st.w * 0.72, st.beltY + st.crown * 0.65, st.z],
      [-st.w * 0.93, st.beltY - 0.03, st.z],
      [-st.w * (0.99 - st.wellTuck * 0.5), st.botY + (st.beltY - st.botY) * 0.56, st.z],
      [-st.w * (0.94 - st.wellTuck * 0.9), st.botY + 0.1, st.z],
      [-st.w * (0.82 - st.wellTuck), st.botY, st.z]
    ],
    halfL,
    halfW,
    paintMat,
    { capEnds: true }
  );
}

function buildSculptedCabin(spec, mats) {
  const group = new THREE.Group();
  const b = spec.blueprint;
  const halfL = b.length / 2;
  const halfW = b.width / 2;
  const cl = b.clearance;
  const beltBase = cl + (spec.vehicleClass === "offroad" ? 0.56 : 0.44);

  const zStart = b.cabinStart - 0.34;
  const zFrontHeader = b.cabinStart + 0.28;
  const zRearHeader = b.cabinEnd - 0.38;
  const zEnd = b.cabinEnd + 0.12;
  const baseW = halfW * 0.84;
  const roofW = halfW * (spec.vehicleClass === "offroad" ? 0.74 : 0.66);
  const topY = b.roofHeight;
  const botY = beltBase + 0.02;

  // Tinted Glass Greenhouse Loft (smoothly curved fastback & windshield)
  const stations = [
    { z: zStart, w: baseW * 0.94, y: botY, roofOffset: 0 },
    { z: zFrontHeader, w: roofW, y: topY - 0.015, roofOffset: 0.03 },
    { z: (zFrontHeader + zRearHeader) * 0.5, w: roofW * 0.99, y: topY, roofOffset: 0.04 },
    { z: zRearHeader, w: roofW * 0.95, y: topY - 0.02, roofOffset: 0.03 },
    { z: zEnd, w: baseW * 0.88, y: botY + 0.02, roofOffset: 0 }
  ];

  const glassMesh = buildLoftedMesh(
    stations,
    (st) => [
      [st.w, botY - 0.03, st.z],
      [st.w * 0.96, st.y - 0.04, st.z],
      [st.w * 0.55, st.y + st.roofOffset, st.z],
      [0, st.y + st.roofOffset * 1.2, st.z],
      [-st.w * 0.55, st.y + st.roofOffset, st.z],
      [-st.w * 0.96, st.y - 0.04, st.z],
      [-st.w, botY - 0.03, st.z]
    ],
    halfL,
    halfW,
    mats.glassMat,
    { capEnds: true }
  );
  group.add(glassMesh);

  // Painted Roof Cap (unless roadster / full glass-canopy EV)
  if (b.roofFeature !== "roadster-bars" && b.roofFeature !== "glass-canopy") {
    const roofStations = [
      { z: zFrontHeader - 0.02, w: roofW * 0.98, y: topY - 0.01 },
      { z: (zFrontHeader + zRearHeader) * 0.5, w: roofW * 0.97, y: topY + 0.015 },
      { z: zRearHeader + 0.02, w: roofW * 0.94, y: topY - 0.01 }
    ];
    const roofCap = buildLoftedMesh(
      roofStations,
      (st) => [
        [st.w, st.y - 0.03, st.z],
        [st.w * 0.6, st.y + 0.035, st.z],
        [0, st.y + 0.05, st.z],
        [-st.w * 0.6, st.y + 0.035, st.z],
        [-st.w, st.y - 0.03, st.z]
      ],
      halfL,
      halfW,
      mats.paintMat,
      { capEnds: true }
    );
    group.add(roofCap);
  }

  // Sculpted A-Pillars & C-Pillars oriented along exact 3D corner vectors (flush with glass)
  const upZ = new THREE.Vector3(0, 0, 1);
  for (const sx of [-1, 1]) {
    const aBot = new THREE.Vector3(sx * baseW * 0.94, botY, zStart);
    const aTop = new THREE.Vector3(sx * roofW * 0.96, topY - 0.02, zFrontHeader);
    const aDir = new THREE.Vector3().subVectors(aTop, aBot);
    const aPillar = new THREE.Mesh(
      new THREE.BoxGeometry(0.045, 0.045, aDir.length()),
      mats.trimMat
    );
    aPillar.position.addVectors(aBot, aTop).multiplyScalar(0.5);
    aPillar.quaternion.setFromUnitVectors(upZ, aDir.normalize());
    group.add(aPillar);

    const cBot = new THREE.Vector3(sx * baseW * 0.88, botY + 0.01, zEnd);
    const cTop = new THREE.Vector3(sx * roofW * 0.94, topY - 0.02, zRearHeader);
    const cDir = new THREE.Vector3().subVectors(cTop, cBot);
    const cPillar = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.05, cDir.length()),
      mats.trimMat
    );
    cPillar.position.addVectors(cBot, cTop).multiplyScalar(0.5);
    cPillar.quaternion.setFromUnitVectors(upZ, cDir.normalize());
    group.add(cPillar);
  }

  return group;
}

function buildRealisticWheel(radius, width, rimStyle, mats) {
  const wheelGroup = new THREE.Group();

  // 1. Rounded LatheGeometry Tire with sculpted sidewall & shoulder curve
  const innerR = radius * 0.62;
  const halfW = width * 0.5;
  const pts = [
    new THREE.Vector2(innerR, -halfW * 0.88),
    new THREE.Vector2(radius * 0.84, -halfW),
    new THREE.Vector2(radius * 0.97, -halfW * 0.92),
    new THREE.Vector2(radius, -halfW * 0.68),
    new THREE.Vector2(radius, halfW * 0.68),
    new THREE.Vector2(radius * 0.97, halfW * 0.92),
    new THREE.Vector2(radius * 0.84, halfW),
    new THREE.Vector2(innerR, halfW * 0.88)
  ];
  const tireGeo = new THREE.LatheGeometry(pts, 28);
  tireGeo.rotateZ(Math.PI / 2);
  const tire = new THREE.Mesh(tireGeo, mats.tireMat);
  tire.castShadow = true;
  wheelGroup.add(tire);

  // 2. Inner Alloy Barrel + Brake Rotor Disc & Red Caliper
  const barrelGeo = new THREE.CylinderGeometry(innerR, innerR, width * 0.88, 22, 1, true);
  barrelGeo.rotateZ(Math.PI / 2);
  wheelGroup.add(new THREE.Mesh(barrelGeo, mats.trimMat));

  const rotorGeo = new THREE.CylinderGeometry(innerR * 0.78, innerR * 0.78, 0.04, 20);
  rotorGeo.rotateZ(Math.PI / 2);
  wheelGroup.add(new THREE.Mesh(rotorGeo, mats.brakeDiscMat));

  const caliperGeo = new THREE.BoxGeometry(0.08, innerR * 0.52, innerR * 0.34);
  const caliper = new THREE.Mesh(caliperGeo, mats.caliperMat);
  caliper.position.set(0, innerR * 0.32, innerR * 0.38);
  wheelGroup.add(caliper);

  // 3. Outer & Inner Rim Spokes + Center Lock Nut
  for (const side of [-1, 1]) {
    const xOff = side * (halfW * 0.82);
    const lipGeo = new THREE.TorusGeometry(innerR * 0.96, 0.022, 8, 24);
    lipGeo.rotateY(Math.PI / 2);
    const lip = new THREE.Mesh(lipGeo, mats.rimMat);
    lip.position.x = xOff;
    wheelGroup.add(lip);

    const hubGeo = new THREE.CylinderGeometry(innerR * 0.28, innerR * 0.32, 0.045, 14);
    hubGeo.rotateZ(Math.PI / 2);
    const hub = new THREE.Mesh(hubGeo, mats.rimMat);
    hub.position.x = xOff;
    wheelGroup.add(hub);

    if (rimStyle === "aero-disc") {
      const discGeo = new THREE.CylinderGeometry(innerR * 0.93, innerR * 0.93, 0.02, 22);
      discGeo.rotateZ(Math.PI / 2);
      const disc = new THREE.Mesh(discGeo, mats.rimMat);
      disc.position.x = xOff;
      wheelGroup.add(disc);
    } else {
      const spokeCount =
        rimStyle === "mesh" ? 10 : rimStyle === "turbine" ? 7 : rimStyle === "rally" ? 6 : 5;
      const spokeGeo = new THREE.BoxGeometry(
        0.025,
        innerR * 0.94,
        rimStyle === "rally" ? 0.065 : 0.036
      );
      for (let s = 0; s < spokeCount; s++) {
        const spoke = new THREE.Mesh(spokeGeo, mats.rimMat);
        const angle = (s / spokeCount) * Math.PI * 2;
        spoke.position.set(
          xOff,
          Math.cos(angle) * innerR * 0.48,
          Math.sin(angle) * innerR * 0.48
        );
        spoke.rotation.x = -angle + (rimStyle === "turbine" ? 0.28 : 0);
        wheelGroup.add(spoke);
      }
    }
  }

  return wheelGroup;
}

function buildSpoiler(style, b, mats) {
  if (!style || style === "stock") return null;
  const group = new THREE.Group();
  const rearZ = b.length / 2 - 0.24;
  const baseY = b.clearance + (b.roofHeight - b.clearance) * 0.56;

  if (style === "ducktail") {
    const lip = new THREE.Mesh(new THREE.BoxGeometry(b.width * 0.74, 0.13, 0.2), mats.baseSolidMat);
    lip.position.set(0, baseY + 0.06, rearZ + 0.08);
    lip.rotation.x = -0.35;
    group.add(lip);
  } else if (style === "sport") {
    const pylonGeo = new THREE.BoxGeometry(0.055, 0.2, 0.18);
    for (const sx of [-0.42, 0.42]) {
      const p = new THREE.Mesh(pylonGeo, mats.trimMat);
      p.position.set(sx, baseY + 0.1, rearZ);
      group.add(p);
    }
    const wing = new THREE.Mesh(new THREE.BoxGeometry(b.width * 0.84, 0.048, 0.26), mats.baseSolidMat);
    wing.position.set(0, baseY + 0.21, rearZ + 0.04);
    wing.rotation.x = 0.08;
    group.add(wing);
  } else if (style === "gt-wing") {
    const pylonGeo = new THREE.BoxGeometry(0.05, 0.32, 0.22);
    for (const sx of [-0.48, 0.48]) {
      const p = new THREE.Mesh(pylonGeo, mats.trimMat);
      p.position.set(sx, baseY + 0.16, rearZ);
      p.rotation.x = 0.15;
      group.add(p);
    }
    const wing = new THREE.Mesh(new THREE.BoxGeometry(b.width * 0.96, 0.05, 0.32), mats.trimMat);
    wing.position.set(0, baseY + 0.33, rearZ + 0.06);
    wing.rotation.x = 0.12;
    group.add(wing);
    const endplateGeo = new THREE.BoxGeometry(0.035, 0.2, 0.38);
    for (const sx of [-b.width * 0.48, b.width * 0.48]) {
      const ep = new THREE.Mesh(endplateGeo, mats.accentMat);
      ep.position.set(sx, baseY + 0.32, rearZ + 0.06);
      group.add(ep);
    }
  }
  return group;
}

export function buildProceduralVehicle(carId, customInput = null) {
  const spec = getVehicleSpec(carId);
  const customization = mergeCustomization(spec.id, customInput);
  const mats = createVehicleMaterials(customization);
  const b = spec.blueprint;
  const halfL = b.length / 2;
  const halfW = b.width / 2;
  const beltBase = b.clearance + (spec.vehicleClass === "offroad" ? 0.56 : 0.44);

  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  // 1. Sculpted Aerodynamic Body Hull
  bodyGroup.add(buildSculptedBodyHull(spec, mats.paintMat));

  // 2. Sculpted Greenhouse Cabin + Pillars
  bodyGroup.add(buildSculptedCabin(spec, mats));

  // 3. Front Aero Splitter, Side Skirts, Grille & Rear Diffuser
  const splitter = new THREE.Mesh(
    new THREE.BoxGeometry(b.width * 0.88, 0.055, 0.32),
    mats.trimMat
  );
  splitter.position.set(0, b.clearance + 0.025, -halfL + 0.06);
  bodyGroup.add(splitter);

  const skirtGeo = new THREE.BoxGeometry(0.08, 0.075, b.length * 0.48);
  for (const sx of [-halfW * 0.92, halfW * 0.92]) {
    const sk = new THREE.Mesh(skirtGeo, mats.trimMat);
    sk.position.set(sx, b.clearance + 0.04, 0);
    bodyGroup.add(sk);
  }

  const grille = new THREE.Mesh(
    new THREE.BoxGeometry(b.width * 0.54, 0.14, 0.08),
    mats.grilleMat
  );
  grille.position.set(0, b.clearance + 0.15, -halfL - 0.02);
  bodyGroup.add(grille);

  const diffuser = new THREE.Mesh(
    new THREE.BoxGeometry(b.width * 0.72, 0.14, 0.18),
    mats.trimMat
  );
  diffuser.position.set(0, b.clearance + 0.12, halfL - 0.04);
  bodyGroup.add(diffuser);

  // Diffuser vertical strakes
  const strakeGeo = new THREE.BoxGeometry(0.03, 0.12, 0.16);
  for (const sx of [-0.28, -0.1, 0.1, 0.28]) {
    const st = new THREE.Mesh(strakeGeo, mats.trimMat);
    st.position.set(sx, b.clearance + 0.1, halfL + 0.01);
    bodyGroup.add(st);
  }

  // 4. Sculpted Wing Mirrors on Angled Stalks
  const mirrorArmGeo = new THREE.BoxGeometry(0.16, 0.04, 0.06);
  const mirrorCapGeo = new THREE.SphereGeometry(0.075, 10, 8);
  mirrorCapGeo.scale(1.1, 0.75, 1.35);
  for (const sx of [-1, 1]) {
    const arm = new THREE.Mesh(mirrorArmGeo, mats.trimMat);
    arm.position.set(sx * (halfW * 0.86), beltBase + 0.04, b.cabinStart - 0.1);
    arm.rotation.z = sx * 0.25;
    const cap = new THREE.Mesh(mirrorCapGeo, mats.baseSolidMat);
    cap.position.set(sx * (halfW * 0.97), beltBase + 0.07, b.cabinStart - 0.08);
    bodyGroup.add(arm, cap);
  }

  // 5. Multi-Element LED Headlights (housing + DRL lightbar + projector)
  const hlY = b.clearance + (spec.vehicleClass === "offroad" ? 0.39 : 0.24);
  const hlZ = -halfL + 0.04;
  if (b.headlightStyle === "light-strip") {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(b.width * 0.76, 0.045, 0.08), mats.headlightMat);
    strip.position.set(0, hlY, hlZ);
    bodyGroup.add(strip);
  } else {
    const housingGeo = new THREE.BoxGeometry(0.32, 0.1, 0.12);
    const drlGeo = new THREE.BoxGeometry(0.28, 0.03, 0.13);
    const lensGeo = new THREE.SphereGeometry(0.042, 10, 8);
    for (const sx of [-halfW * 0.56, halfW * 0.56]) {
      const h = new THREE.Mesh(housingGeo, mats.grilleMat);
      h.position.set(sx, hlY, hlZ);
      h.rotation.y = sx < 0 ? 0.22 : -0.22;
      const drl = new THREE.Mesh(drlGeo, mats.headlightMat);
      drl.position.set(sx, hlY - 0.025, hlZ - 0.01);
      drl.rotation.y = sx < 0 ? 0.22 : -0.22;
      const lens = new THREE.Mesh(lensGeo, mats.headlightMat);
      lens.position.set(sx, hlY + 0.01, hlZ - 0.02);
      bodyGroup.add(h, drl, lens);
    }
  }

  // 6. Sculpted LED Taillight Bar + Brake Lamps
  const tlY = b.clearance + (spec.vehicleClass === "offroad" ? 0.44 : 0.34);
  const tlZ = halfL + 0.01;
  const tailBacking = new THREE.Mesh(
    new THREE.BoxGeometry(b.width * 0.76, 0.11, 0.06),
    mats.grilleMat
  );
  tailBacking.position.set(0, tlY, tlZ - 0.01);
  bodyGroup.add(tailBacking);

  const tailGeo = new THREE.BoxGeometry(0.36, 0.055, 0.06);
  for (const sx of [-halfW * 0.52, halfW * 0.52]) {
    const tl = new THREE.Mesh(tailGeo, mats.taillightMat);
    tl.position.set(sx, tlY, tlZ + 0.005);
    bodyGroup.add(tl);
  }
  const centerBar = new THREE.Mesh(
    new THREE.BoxGeometry(b.width * 0.58, 0.022, 0.055),
    mats.taillightMat
  );
  centerBar.position.set(0, tlY, tlZ + 0.004);
  bodyGroup.add(centerBar);

  // 7. Signature Model Details (Hood scoops, Roof light bars, Shark fins, Roadster rollbars)
  const cabinCenterZ = (b.cabinStart + b.cabinEnd) / 2;
  if (b.roofFeature === "light-bar") {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(b.width * 0.66, 0.06, 0.12), mats.trimMat);
    bar.position.set(0, b.roofHeight + 0.05, b.cabinStart + 0.26);
    bodyGroup.add(bar);
    for (let i = -1.5; i <= 1.5; i += 1) {
      const pod = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.075, 0.07), mats.headlightMat);
      pod.position.set(i * 0.26, b.roofHeight + 0.07, b.cabinStart + 0.2);
      bodyGroup.add(pod);
    }
  } else if (b.roofFeature === "intake-scoop" || b.roofFeature === "hood-scoop") {
    const scoop = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.09, 0.52), mats.trimMat);
    const zPos = b.roofFeature === "intake-scoop" ? cabinCenterZ + 0.1 : -halfL * 0.44;
    const yPos = b.roofFeature === "intake-scoop" ? b.roofHeight + 0.05 : beltBase + 0.04;
    scoop.position.set(0, yPos, zPos);
    bodyGroup.add(scoop);
  } else if (b.roofFeature === "fin") {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.55), mats.accentMat);
    fin.position.set(0, b.roofHeight + 0.06, b.cabinEnd - 0.18);
    bodyGroup.add(fin);
  } else if (b.roofFeature === "spare-rack") {
    const rack = new THREE.Mesh(new THREE.BoxGeometry(b.width * 0.64, 0.06, 0.68), mats.trimMat);
    rack.position.set(0, b.roofHeight + 0.05, cabinCenterZ + 0.05);
    bodyGroup.add(rack);
  } else if (b.roofFeature === "roadster-bars") {
    const rollGeo = new THREE.TorusGeometry(0.15, 0.032, 8, 14, Math.PI);
    for (const sx of [-0.32, 0.32]) {
      const bar = new THREE.Mesh(rollGeo, mats.chromeMat);
      bar.position.set(sx, b.roofHeight - 0.05, b.cabinEnd - 0.14);
      bodyGroup.add(bar);
    }
  }

  // 8. Rear Spoiler
  const spoiler = buildSpoiler(customization.spoiler, b, mats);
  if (spoiler) bodyGroup.add(spoiler);

  // 9. Chrome Exhaust Pipes or Illuminated EV Diffuser
  if (b.exhaustType === "ev-diffuser") {
    const diff = new THREE.Mesh(new THREE.BoxGeometry(b.width * 0.54, 0.045, 0.08), mats.accentMat);
    diff.position.set(0, b.clearance + 0.09, halfL + 0.02);
    bodyGroup.add(diff);
  } else {
    const pipeGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.16, 12, 1, true);
    pipeGeo.rotateX(Math.PI / 2);
    const offsets =
      b.exhaustType === "quad" || b.exhaustType === "quad-high"
        ? [-0.48, -0.34, 0.34, 0.48]
        : b.exhaustType === "center-twin" || b.exhaustType === "center-hex"
        ? [-0.09, 0.09]
        : [-0.42, 0.42];
    for (const ox of offsets) {
      const pipe = new THREE.Mesh(pipeGeo, mats.chromeMat);
      pipe.position.set(ox, b.clearance + 0.09, halfL + 0.03);
      bodyGroup.add(pipe);
    }
  }

  // 10. Sculpted Fender Flares & 4 Realistic Wheels
  const wheelZFront = -halfL + 0.78;
  const wheelZRear = halfL - 0.78;
  const wheelX = halfW - b.wheelWidth * 0.14;
  const wheelY = b.wheelRadius;

  const archGeo = new THREE.TorusGeometry(
    b.wheelRadius + 0.055,
    0.04 + b.archFlare * 0.16,
    8,
    18,
    Math.PI
  );
  archGeo.rotateY(Math.PI / 2);

  const frontWheelPivots = [];
  const allWheels = [];
  const wheelConfigs = [
    { x: -wheelX, z: wheelZFront, front: true },
    { x: wheelX, z: wheelZFront, front: true },
    { x: -wheelX, z: wheelZRear, front: false },
    { x: wheelX, z: wheelZRear, front: false }
  ];

  for (const wc of wheelConfigs) {
    const arch = new THREE.Mesh(archGeo, mats.trimMat);
    arch.position.set(wc.x * 1.03, wheelY, wc.z);
    bodyGroup.add(arch);

    const steerPivot = new THREE.Group();
    steerPivot.position.set(wc.x, wheelY, wc.z);
    const wheelMesh = buildRealisticWheel(b.wheelRadius, b.wheelWidth, customization.rim_style, mats);
    steerPivot.add(wheelMesh);
    root.add(steerPivot);

    allWheels.push(wheelMesh);
    if (wc.front) frontWheelPivots.push(steerPivot);
  }

  return {
    root,
    bodyGroup,
    allWheels,
    frontWheelPivots,
    taillightMat: mats.taillightMat,
    headlightMat: mats.headlightMat,
    setSteeringAngle(angle) {
      for (const p of frontWheelPivots) {
        p.rotation.y = angle;
      }
    },
    spinWheels(deltaAngle) {
      for (const w of allWheels) {
        w.rotation.x -= deltaAngle;
      }
    },
    setSuspensionLean({ pitch = 0, roll = 0 }) {
      bodyGroup.rotation.x = pitch;
      bodyGroup.rotation.z = roll;
    },
    setBraking(isBraking) {
      mats.taillightMat.emissiveIntensity = isBraking ? 3.2 : 1.15;
    },
    dispose() {
      root.traverse((obj) => {
        if (obj.isMesh && obj.geometry) {
          obj.geometry.dispose();
        }
      });
      mats.dispose();
    }
  };
}
