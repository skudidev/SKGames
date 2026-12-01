/**
 * Procedural Neon Bay city — roads, skyscrapers, parks, neon signs, streetlights.
 */
import * as THREE from "three";

function hash(x, z, salt = 0) {
  const n = Math.sin(x * 127.1 + z * 311.7 + salt * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

function makeWindowTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, 128, 256);
  for (let y = 8; y < 248; y += 14) {
    for (let x = 6; x < 122; x += 12) {
      const lit = Math.random() > 0.38;
      if (lit) {
        const warm = Math.random() > 0.55;
        ctx.fillStyle = warm ? "#fde68a" : "#7dd3fc";
        ctx.globalAlpha = 0.55 + Math.random() * 0.45;
      } else {
        ctx.fillStyle = "#1e293b";
        ctx.globalAlpha = 1;
      }
      ctx.fillRect(x, y, 8, 10);
    }
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function makeRoadTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = "#334155";
  for (let i = 0; i < 40; i++) {
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  ctx.strokeStyle = "#f8fafc";
  ctx.lineWidth = 4;
  ctx.setLineDash([18, 16]);
  ctx.beginPath();
  ctx.moveTo(128, 0);
  ctx.lineTo(128, 256);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 8);
  return tex;
}

export const CITY = {
  size: 220,
  block: 28,
  road: 10,
};

export function buildCity(scene, { quality = "high" } = {}) {
  const root = new THREE.Group();
  root.name = "NeonBayCity";
  const disposables = [];
  const neonLights = [];
  const animated = [];

  // Sky gradient via large dome
  const skyGeo = new THREE.SphereGeometry(480, 32, 16);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE.Color("#0b1026") },
      midColor: { value: new THREE.Color("#1e1b4b") },
      bottomColor: { value: new THREE.Color("#7c2d12") },
      offset: { value: 12 },
      exponent: { value: 0.65 },
    },
    vertexShader: `
      varying vec3 vWorld;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 bottomColor;
      uniform float offset;
      uniform float exponent;
      varying vec3 vWorld;
      void main() {
        float h = normalize(vWorld + vec3(0.0, offset, 0.0)).y;
        float t = max(pow(max(h, 0.0), exponent), 0.0);
        vec3 col = mix(bottomColor, midColor, smoothstep(0.0, 0.45, t));
        col = mix(col, topColor, smoothstep(0.35, 1.0, t));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const sky = new THREE.Mesh(skyGeo, skyMat);
  root.add(sky);
  disposables.push(skyGeo, skyMat);

  scene.fog = new THREE.FogExp2(0x1a1030, 0.0032);
  scene.background = new THREE.Color("#0b1026");

  // Lighting
  const hemi = new THREE.HemisphereLight(0x93c5fd, 0x1e1b4b, 0.55);
  root.add(hemi);
  const sun = new THREE.DirectionalLight(0xffedd5, 1.15);
  sun.position.set(60, 90, 40);
  sun.castShadow = quality === "high";
  if (sun.castShadow) {
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 10;
    sun.shadow.camera.far = 260;
    sun.shadow.camera.left = -140;
    sun.shadow.camera.right = 140;
    sun.shadow.camera.top = 140;
    sun.shadow.camera.bottom = -140;
  }
  root.add(sun);
  const fill = new THREE.DirectionalLight(0x38bdf8, 0.35);
  fill.position.set(-40, 30, -50);
  root.add(fill);

  // Ground / water bay edge
  const groundGeo = new THREE.PlaneGeometry(CITY.size * 2.4, CITY.size * 2.4, 1, 1);
  const groundMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.95,
    metalness: 0.05,
  });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.05;
  ground.receiveShadow = true;
  root.add(ground);
  disposables.push(groundGeo, groundMat);

  const waterGeo = new THREE.PlaneGeometry(CITY.size * 2.6, 70);
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x0e7490,
    roughness: 0.15,
    metalness: 0.65,
    emissive: 0x083344,
    emissiveIntensity: 0.35,
  });
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, -0.4, CITY.size * 0.72);
  root.add(water);
  animated.push({
    update(t) {
      water.position.y = -0.4 + Math.sin(t * 1.2) * 0.05;
      waterMat.emissiveIntensity = 0.3 + Math.sin(t * 2) * 0.08;
    },
  });
  disposables.push(waterGeo, waterMat);

  const windowTex = makeWindowTexture();
  const roadTex = makeRoadTexture();
  disposables.push(windowTex, roadTex);

  const asphalt = new THREE.MeshStandardMaterial({
    map: roadTex,
    roughness: 0.85,
    metalness: 0.1,
  });
  const sidewalk = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9 });
  const parkGrass = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.95 });
  disposables.push(asphalt, sidewalk, parkGrass);

  const buildingMats = [
    new THREE.MeshStandardMaterial({
      map: windowTex,
      color: 0xcbd5e1,
      roughness: 0.45,
      metalness: 0.25,
      emissive: 0x1e3a5f,
      emissiveMap: windowTex,
      emissiveIntensity: 0.55,
    }),
    new THREE.MeshPhysicalMaterial({
      color: 0x0284c7,
      roughness: 0.12,
      metalness: 0.85,
      clearcoat: 0.8,
      emissive: 0x0369a1,
      emissiveIntensity: 0.2,
    }),
    new THREE.MeshStandardMaterial({
      map: windowTex,
      color: 0xf1f5f9,
      roughness: 0.5,
      metalness: 0.15,
      emissive: 0x312e81,
      emissiveMap: windowTex,
      emissiveIntensity: 0.4,
    }),
  ];
  disposables.push(...buildingMats);

  const box = new THREE.BoxGeometry(1, 1, 1);
  disposables.push(box);

  const half = CITY.size / 2;
  const step = CITY.block + CITY.road;
  const buildings = [];
  const parkCenters = [];
  const roadCenters = [];

  for (let gx = -half; gx < half; gx += step) {
    for (let gz = -half; gz < half; gz += step) {
      const cx = gx + CITY.block / 2;
      const cz = gz + CITY.block / 2;
      if (Math.hypot(cx, cz) > half * 0.92) continue;

      // Roads cross at each step edge
      const roadX = new THREE.Mesh(
        new THREE.BoxGeometry(CITY.road, 0.08, CITY.block + CITY.road),
        asphalt
      );
      roadX.position.set(gx + CITY.block + CITY.road / 2, 0.02, cz);
      root.add(roadX);
      const roadZ = new THREE.Mesh(
        new THREE.BoxGeometry(CITY.block + CITY.road, 0.08, CITY.road),
        asphalt
      );
      roadZ.position.set(cx, 0.02, gz + CITY.block + CITY.road / 2);
      root.add(roadZ);
      roadCenters.push(
        { x: gx + CITY.block + CITY.road / 2, z: cz, axis: "z" },
        { x: cx, z: gz + CITY.block + CITY.road / 2, axis: "x" }
      );

      const isPark = hash(gx, gz, 9) > 0.82;
      if (isPark) {
        const park = new THREE.Mesh(
          new THREE.BoxGeometry(CITY.block * 0.86, 0.12, CITY.block * 0.86),
          parkGrass
        );
        park.position.set(cx, 0.06, cz);
        root.add(park);
        parkCenters.push({ x: cx, z: cz });
        // Trees
        for (let t = 0; t < 5; t++) {
          const tree = makeTree(hash(gx, gz, t + 1));
          tree.position.set(
            cx + (hash(gx, gz, 20 + t) - 0.5) * CITY.block * 0.55,
            0,
            cz + (hash(gx, gz, 30 + t) - 0.5) * CITY.block * 0.55
          );
          root.add(tree);
        }
        continue;
      }

      // Sidewalk pad
      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(CITY.block * 0.92, 0.1, CITY.block * 0.92),
        sidewalk
      );
      pad.position.set(cx, 0.05, cz);
      pad.receiveShadow = true;
      root.add(pad);

      const towers = quality === "low" ? 1 : 1 + Math.floor(hash(gx, gz, 3) * 2);
      for (let i = 0; i < towers; i++) {
        const w = 6 + hash(gx, gz, 10 + i) * 8;
        const d = 6 + hash(gx, gz, 20 + i) * 8;
        const h = 10 + hash(gx, gz, 30 + i) * (quality === "high" ? 55 : 38);
        const mat = buildingMats[Math.floor(hash(gx, gz, 40 + i) * buildingMats.length)];
        const mesh = new THREE.Mesh(box, mat);
        const ox = (hash(gx, gz, 50 + i) - 0.5) * (CITY.block - w - 2);
        const oz = (hash(gx, gz, 60 + i) - 0.5) * (CITY.block - d - 2);
        mesh.scale.set(w, h, d);
        mesh.position.set(cx + ox, h / 2, cz + oz);
        mesh.castShadow = quality === "high";
        mesh.receiveShadow = true;
        root.add(mesh);
        buildings.push({ x: mesh.position.x, z: mesh.position.z, w, d, h });

        // Neon sign strip
        if (hash(gx, gz, 70 + i) > 0.45) {
          const neonCol = [0x22d3ee, 0xa855f7, 0xf59e0b, 0xf43f5e][
            Math.floor(hash(gx, gz, 80 + i) * 4)
          ];
          const neon = new THREE.Mesh(
            box,
            new THREE.MeshStandardMaterial({
              color: neonCol,
              emissive: neonCol,
              emissiveIntensity: 1.4,
              roughness: 0.3,
            })
          );
          neon.scale.set(w * 0.7, 0.35, 0.25);
          neon.position.set(cx + ox, Math.min(h * 0.55, 18), cz + oz + d / 2 + 0.2);
          root.add(neon);
          neonLights.push(neon);
          if (quality !== "low") {
            const point = new THREE.PointLight(neonCol, 1.2, 28, 2);
            point.position.copy(neon.position);
            root.add(point);
            animated.push({
              update(t) {
                const pulse = 0.85 + Math.sin(t * 3 + gx * 0.1 + i) * 0.35;
                neon.material.emissiveIntensity = 1.1 + pulse;
                point.intensity = 0.9 + pulse;
              },
            });
          }
        }

        // Roof antenna / crown
        if (h > 28) {
          const crown = new THREE.Mesh(
            box,
            new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.6, roughness: 0.35 })
          );
          crown.scale.set(w * 0.45, 3 + hash(gx, gz, 90 + i) * 6, d * 0.45);
          crown.position.set(cx + ox, h + crown.scale.y / 2, cz + oz);
          root.add(crown);
        }
      }
    }
  }

  // Streetlights along main avenues
  const lightPoleMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.4 });
  const lampMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    emissive: 0xfbbf24,
    emissiveIntensity: 1.6,
  });
  disposables.push(lightPoleMat, lampMat);
  for (let i = -half; i <= half; i += step) {
    for (let j = -half; j <= half; j += 36) {
      if (Math.hypot(i, j) > half * 0.9) continue;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 5.5, 6), lightPoleMat);
      pole.position.set(i + CITY.road / 2, 2.75, j);
      root.add(pole);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 8), lampMat);
      lamp.position.set(i + CITY.road / 2, 5.6, j);
      root.add(lamp);
      if (quality === "high") {
        const pl = new THREE.PointLight(0xfbbf24, 0.7, 22, 2);
        pl.position.copy(lamp.position);
        root.add(pl);
      }
    }
  }

  // Landmark pier / plaza at bay
  const pier = new THREE.Mesh(
    new THREE.BoxGeometry(40, 0.6, 18),
    new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.85 })
  );
  pier.position.set(0, 0.2, half * 0.55);
  root.add(pier);
  const beacon = new THREE.Mesh(
    new THREE.CylinderGeometry(1.2, 1.6, 18, 10),
    new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.8,
    })
  );
  beacon.position.set(0, 9, half * 0.55 + 4);
  root.add(beacon);
  const beaconLight = new THREE.PointLight(0x38bdf8, 2.5, 60, 2);
  beaconLight.position.copy(beacon.position).add(new THREE.Vector3(0, 8, 0));
  root.add(beaconLight);
  animated.push({
    update(t) {
      beacon.material.emissiveIntensity = 0.7 + Math.sin(t * 4) * 0.5;
      beaconLight.intensity = 2 + Math.sin(t * 4) * 1.2;
    },
  });

  // Billboard arches at spawn
  const gateMat = new THREE.MeshStandardMaterial({
    color: 0xa855f7,
    emissive: 0xa855f7,
    emissiveIntensity: 1.2,
  });
  const gate = new THREE.Mesh(new THREE.TorusGeometry(7, 0.35, 8, 32, Math.PI), gateMat);
  gate.rotation.z = Math.PI;
  gate.position.set(0, 0.2, 18);
  root.add(gate);

  scene.add(root);

  return {
    root,
    buildings,
    parkCenters,
    roadCenters,
    pier: { x: 0, z: half * 0.55 },
    spawn: { x: 0, z: 8 },
    neonLights,
    update(t, hype = 0) {
      for (const a of animated) a.update(t);
      const boost = 1 + hype * 0.45;
      for (const n of neonLights) {
        if (n.material) n.material.emissiveIntensity = (1.1 + Math.sin(t * 3) * 0.3) * boost;
      }
      skyMat.uniforms.midColor.value.setHSL(0.72 - hype * 0.08, 0.65, 0.28 + hype * 0.08);
      if (scene.fog) scene.fog.density = 0.0032 - hype * 0.0008;
    },
    dispose() {
      scene.remove(root);
      disposables.forEach((d) => d.dispose?.());
    },
  };
}

function makeTree(seed) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.28, 2.2, 6),
    new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 })
  );
  trunk.position.y = 1.1;
  g.add(trunk);
  const leaf = new THREE.Mesh(
    new THREE.SphereGeometry(1.1 + seed * 0.4, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.85 })
  );
  leaf.position.y = 2.6;
  leaf.scale.y = 0.85;
  g.add(leaf);
  return g;
}

/** Simple axis-aligned building collision for on-foot / cars */
export function collideCity(buildings, x, z, radius = 0.6) {
  let nx = x;
  let nz = z;
  for (const b of buildings) {
    const hw = b.w / 2 + radius;
    const hd = b.d / 2 + radius;
    const dx = nx - b.x;
    const dz = nz - b.z;
    if (Math.abs(dx) < hw && Math.abs(dz) < hd) {
      const px = hw - Math.abs(dx);
      const pz = hd - Math.abs(dz);
      if (px < pz) nx = b.x + Math.sign(dx || 1) * hw;
      else nz = b.z + Math.sign(dz || 1) * hd;
    }
  }
  const lim = CITY.size * 0.95;
  nx = Math.max(-lim, Math.min(lim, nx));
  nz = Math.max(-lim, Math.min(lim, nz));
  return { x: nx, z: nz };
}
