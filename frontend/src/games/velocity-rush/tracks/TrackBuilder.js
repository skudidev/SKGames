/**
 * Realistic Procedural 3D Track Mesh Builder:
 * - Detailed asphalt/sand/snow road texture with subtle racing-groove tire wear & markings
 * - Continuous steel W-beam guardrails + posts along both shoulders
 * - Realistic Start/Finish Gantry with Velocity Rush banner & starting grid boxes
 * - Glowing checkpoint gates
 */

import * as THREE from "three";

function createRoadTexture(surface) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  const base =
    surface === "sand"
      ? "#c49654"
      : surface === "snow"
      ? "#d8e6f4"
      : "#2a303a";
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 1024);

  // Subtle darker twin tire-track racing grooves on asphalt
  if (surface === "asphalt") {
    const grooveL = ctx.createLinearGradient(90, 0, 210, 0);
    grooveL.addColorStop(0, "rgba(0,0,0,0)");
    grooveL.addColorStop(0.5, "rgba(0,0,0,0.2)");
    grooveL.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grooveL;
    ctx.fillRect(90, 0, 120, 1024);

    const grooveR = ctx.createLinearGradient(302, 0, 422, 0);
    grooveR.addColorStop(0, "rgba(0,0,0,0)");
    grooveR.addColorStop(0.5, "rgba(0,0,0,0.2)");
    grooveR.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grooveR;
    ctx.fillRect(302, 0, 120, 1024);
  }

  // Fine aggregate mineral grain
  for (let i = 0; i < 6500; i++) {
    const x = (i * 197) % 512;
    const y = (i * 577) % 1024;
    ctx.fillStyle =
      surface === "snow"
        ? i % 2 === 0
          ? "rgba(255,255,255,0.4)"
          : "rgba(148,163,184,0.16)"
        : surface === "sand"
        ? i % 2 === 0
          ? "rgba(130,82,30,0.2)"
          : "rgba(255,244,214,0.12)"
        : i % 2 === 0
        ? "rgba(255,255,255,0.06)"
        : "rgba(0,0,0,0.16)";
    ctx.fillRect(x, y, 2, 2);
  }

  // Crisp edge boundary stripes
  ctx.fillStyle = surface === "snow" ? "#38bdf8" : "#f8fafc";
  ctx.fillRect(16, 0, 12, 1024);
  ctx.fillRect(484, 0, 12, 1024);

  // Center dashed line
  ctx.fillStyle = surface === "snow" ? "#0ea5e9" : "#facc15";
  for (let y = 24; y < 1024; y += 128) {
    ctx.fillRect(250, y, 12, 68);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createCheckerTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  const size = 16;
  for (let y = 0; y < 64; y += size) {
    for (let x = 0; x < 256; x += size) {
      const dark = ((x / size) + (y / size)) % 2 === 0;
      ctx.fillStyle = dark ? "#0f172a" : "#ffffff";
      ctx.fillRect(x, y, size, size);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGantryBannerTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0, "#0f172a");
  grad.addColorStop(0.5, "#1e3a8a");
  grad.addColorStop(1, "#0f172a");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 128);

  // Top/Bottom racing stripes
  ctx.fillStyle = "#38bdf8";
  ctx.fillRect(0, 6, 512, 6);
  ctx.fillStyle = "#facc15";
  ctx.fillRect(0, 116, 512, 6);

  ctx.fillStyle = "#ffffff";
  ctx.font = "900 42px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("VELOCITY RUSH", 256, 66);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildTrackGeometryGroup(trackSpec, spline, checkpoints, finishLine) {
  const group = new THREE.Group();
  const disposables = [];

  const samples = spline.samples;
  const n = samples.length;
  const halfW = trackSpec.trackWidth / 2;
  const shoulderW = halfW + 3.2;
  const railDist = shoulderW + 0.15;

  // 1. Road Surface Ribbon & Shoulder Curb Ribbon
  const roadPos = [];
  const roadUvs = [];
  const roadIdx = [];

  const curbPos = [];
  const curbColors = [];
  const curbIdx = [];

  // Continuous Guardrail Ribbon (extruded along both sides)
  const railPos = [];
  const railIdx = [];

  for (let i = 0; i <= n; i++) {
    const s = samples[i % n];
    const p = s.position;
    const r = s.right;
    const vCoord = (i / n) * (spline.totalLength / 16);

    roadPos.push(p.x - r.x * halfW, p.y + 0.04, p.z - r.z * halfW);
    roadPos.push(p.x + r.x * halfW, p.y + 0.04, p.z + r.z * halfW);
    roadUvs.push(0, vCoord, 1, vCoord);

    curbPos.push(p.x - r.x * shoulderW, p.y - 0.02, p.z - r.z * shoulderW);
    curbPos.push(p.x + r.x * shoulderW, p.y - 0.02, p.z + r.z * shoulderW);

    const stripe = Math.floor(i / 4) % 2 === 0;
    const c1 = stripe ? [0.86, 0.22, 0.22] : [0.94, 0.95, 0.97];
    curbColors.push(c1[0], c1[1], c1[2], c1[0], c1[1], c1[2]);

    // Left and right steel guardrail beam strips (vertical faces from y+0.42 to y+0.88)
    railPos.push(p.x - r.x * railDist, p.y + 0.42, p.z - r.z * railDist);
    railPos.push(p.x - r.x * railDist, p.y + 0.88, p.z - r.z * railDist);
    railPos.push(p.x + r.x * railDist, p.y + 0.42, p.z + r.z * railDist);
    railPos.push(p.x + r.x * railDist, p.y + 0.88, p.z + r.z * railDist);

    if (i < n) {
      const b = i * 2;
      roadIdx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      curbIdx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);

      const rb = i * 4;
      // Left rail (vertices 0,1)
      railIdx.push(rb, rb + 1, rb + 4, rb + 1, rb + 5, rb + 4);
      // Right rail (vertices 2,3)
      railIdx.push(rb + 2, rb + 6, rb + 3, rb + 3, rb + 6, rb + 7);
    }
  }

  const roadGeo = new THREE.BufferGeometry();
  roadGeo.setAttribute("position", new THREE.Float32BufferAttribute(roadPos, 3));
  roadGeo.setAttribute("uv", new THREE.Float32BufferAttribute(roadUvs, 2));
  roadGeo.setIndex(roadIdx);
  roadGeo.computeVertexNormals();

  const roadTex = createRoadTexture(trackSpec.surface);
  const roadMat = new THREE.MeshPhysicalMaterial({
    map: roadTex,
    roughness: trackSpec.surface === "snow" ? 0.38 : trackSpec.surface === "sand" ? 0.82 : 0.55,
    metalness: trackSpec.surface === "asphalt" ? 0.18 : 0.06,
    clearcoat: trackSpec.surface === "asphalt" ? 0.35 : 0.08,
    clearcoatRoughness: 0.28,
    envMapIntensity: 0.85
  });
  const roadMesh = new THREE.Mesh(roadGeo, roadMat);
  roadMesh.receiveShadow = true;
  group.add(roadMesh);
  disposables.push(roadGeo, roadTex, roadMat);

  const curbGeo = new THREE.BufferGeometry();
  curbGeo.setAttribute("position", new THREE.Float32BufferAttribute(curbPos, 3));
  curbGeo.setAttribute("color", new THREE.Float32BufferAttribute(curbColors, 3));
  curbGeo.setIndex(curbIdx);
  curbGeo.computeVertexNormals();
  const curbMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78 });
  const curbMesh = new THREE.Mesh(curbGeo, curbMat);
  curbMesh.receiveShadow = true;
  group.add(curbMesh);
  disposables.push(curbGeo, curbMat);

  const railGeo = new THREE.BufferGeometry();
  railGeo.setAttribute("position", new THREE.Float32BufferAttribute(railPos, 3));
  railGeo.setIndex(railIdx);
  railGeo.computeVertexNormals();
  const railMat = new THREE.MeshPhysicalMaterial({
    color: 0xd6dee8,
    metalness: 0.88,
    roughness: 0.22,
    clearcoat: 0.55,
    clearcoatRoughness: 0.2,
    envMapIntensity: 1.1,
    side: THREE.DoubleSide
  });
  group.add(new THREE.Mesh(railGeo, railMat));
  disposables.push(railGeo, railMat);

  // 2. Instanced Steel Support Posts along Guardrail
  const postStep = 6;
  const postCount = Math.floor(n / postStep) * 2;
  const postGeo = new THREE.BoxGeometry(0.2, 0.95, 0.2);
  const postMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.6, roughness: 0.35 });
  const postsInstanced = new THREE.InstancedMesh(postGeo, postMat, postCount);
  const dummy = new THREE.Object3D();
  let pIdx = 0;
  for (let i = 0; i < n; i += postStep) {
    const s = samples[i];
    for (const side of [-1, 1]) {
      if (pIdx >= postCount) break;
      dummy.position.set(
        s.position.x + s.right.x * side * (railDist + 0.12),
        s.position.y + 0.45,
        s.position.z + s.right.z * side * (railDist + 0.12)
      );
      dummy.rotation.y = Math.atan2(s.tangent.x, s.tangent.z);
      dummy.updateMatrix();
      postsInstanced.setMatrixAt(pIdx++, dummy.matrix);
    }
  }
  postsInstanced.instanceMatrix.needsUpdate = true;
  group.add(postsInstanced);
  disposables.push(postGeo, postMat);

  // 3. Starting Grid Paint Boxes behind Start Line
  const gridLineGeo = new THREE.PlaneGeometry(2.5, 0.22);
  gridLineGeo.rotateX(-Math.PI / 2);
  const gridLineMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.75 });
  for (let slot = 0; slot < 10; slot++) {
    const row = Math.floor(slot / 2);
    const col = slot % 2 === 0 ? -1 : 1;
    const distBehind = 6 + row * 7.5;
    const t = (((-distBehind / spline.totalLength) % 1) + 1) % 1;
    const f = spline.getFrameAtT(t);
    const marker = new THREE.Mesh(gridLineGeo, gridLineMat);
    marker.position.set(
      f.position.x + f.right.x * col * 3.0,
      f.position.y + 0.06,
      f.position.z + f.right.z * col * 3.0
    );
    marker.rotation.y = Math.atan2(-f.tangent.x, -f.tangent.z);
    group.add(marker);
  }
  disposables.push(gridLineGeo, gridLineMat);

  // 4. Realistic Overhead Start / Finish Gantry
  const finishGroup = new THREE.Group();
  finishGroup.position.set(finishLine.position.x, finishLine.position.y + 0.065, finishLine.position.z);
  finishGroup.rotation.y = Math.atan2(-finishLine.tangent.x, -finishLine.tangent.z);

  const checkerTex = createCheckerTexture();
  checkerTex.repeat.set(3, 1);
  const stripGeo = new THREE.PlaneGeometry(trackSpec.trackWidth, 3.0);
  stripGeo.rotateX(-Math.PI / 2);
  const stripMat = new THREE.MeshBasicMaterial({ map: checkerTex });
  finishGroup.add(new THREE.Mesh(stripGeo, stripMat));

  const towerMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.78, roughness: 0.28 });
  const pillarGeo = new THREE.BoxGeometry(0.7, 7.6, 0.7);
  for (const sx of [-halfW - 0.9, halfW + 0.9]) {
    const pil = new THREE.Mesh(pillarGeo, towerMat);
    pil.position.set(sx, 3.8, 0);
    pil.castShadow = true;
    finishGroup.add(pil);
  }

  const bannerTex = createGantryBannerTexture();
  const bannerGeo = new THREE.BoxGeometry(trackSpec.trackWidth + 2.4, 1.65, 0.85);
  const bannerSideMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.3 });
  const bannerFaceMat = new THREE.MeshBasicMaterial({ map: bannerTex });
  const banner = new THREE.Mesh(bannerGeo, [
    bannerSideMat,
    bannerSideMat,
    bannerSideMat,
    bannerSideMat,
    bannerFaceMat,
    bannerFaceMat
  ]);
  banner.position.set(0, 6.9, 0);
  finishGroup.add(banner);

  // Race gantry signal pods
  const podGeo = new THREE.BoxGeometry(2.8, 0.52, 0.2);
  const pod = new THREE.Mesh(podGeo, towerMat);
  pod.position.set(0, 5.75, 0.45);
  finishGroup.add(pod);
  const lightGeo = new THREE.CircleGeometry(0.14, 12);
  const lightMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });
  for (const lx of [-0.9, -0.3, 0.3, 0.9]) {
    const l = new THREE.Mesh(lightGeo, lightMat);
    l.position.set(lx, 5.75, 0.56);
    finishGroup.add(l);
  }

  group.add(finishGroup);
  disposables.push(
    checkerTex,
    stripGeo,
    stripMat,
    towerMat,
    pillarGeo,
    bannerTex,
    bannerGeo,
    bannerSideMat,
    bannerFaceMat,
    podGeo,
    lightGeo,
    lightMat
  );

  // 5. Sleek Checkpoint Markers
  const cpGeo = new THREE.CylinderGeometry(0.2, 0.26, 3.0, 12);
  const cpMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.7,
    metalness: 0.5
  });
  for (const cp of checkpoints) {
    for (const side of [-1, 1]) {
      const pylon = new THREE.Mesh(cpGeo, cpMat);
      pylon.position.set(
        cp.position.x + cp.right.x * side * (halfW + 0.65),
        cp.position.y + 1.5,
        cp.position.z + cp.right.z * side * (halfW + 0.65)
      );
      group.add(pylon);
    }
  }
  disposables.push(cpGeo, cpMat);

  return {
    group,
    dispose() {
      for (const d of disposables) d.dispose();
    }
  };
}
