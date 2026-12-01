/**
 * Driveable arcade cars + light traffic for Neon Bay.
 */
import * as THREE from "three";
import { collideCity, CITY } from "../world/City.js";

const PALETTE = [0xef4444, 0x22c55e, 0x3b82f6, 0xf59e0b, 0xa855f7, 0xec4899, 0x06b6d4];

function buildCarMesh(color, sporty = false) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.28,
    metalness: 0.65,
    emissive: color,
    emissiveIntensity: 0.12,
  });
  const dark = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5, metalness: 0.4 });
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x0ea5e9,
    roughness: 0.08,
    metalness: 0.2,
    transmission: 0.35,
    transparent: true,
    opacity: 0.85,
  });
  const neon = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x22d3ee,
    emissiveIntensity: 1.4,
  });

  const body = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.55, sporty ? 4.2 : 3.8), bodyMat);
  body.position.y = 0.55;
  body.castShadow = true;
  g.add(body);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.55, 1.6), glass);
  cabin.position.set(0, 1.05, sporty ? -0.15 : -0.1);
  g.add(cabin);

  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.12, 1.1), bodyMat);
  hood.position.set(0, 0.78, 1.15);
  g.add(hood);

  const wheelGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.28, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheels = [];
  for (const [x, z] of [
    [-0.95, 1.25],
    [0.95, 1.25],
    [-0.95, -1.25],
    [0.95, -1.25],
  ]) {
    const w = new THREE.Mesh(wheelGeo, dark);
    w.position.set(x, 0.38, z);
    g.add(w);
    wheels.push(w);
  }

  const lightL = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.16, 0.1), neon);
  const lightR = lightL.clone();
  lightL.position.set(-0.65, 0.55, sporty ? 2.1 : 1.9);
  lightR.position.set(0.65, 0.55, sporty ? 2.1 : 1.9);
  g.add(lightL, lightR);

  const tail = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 0.12, 0.08),
    new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.9 })
  );
  tail.position.set(0, 0.55, sporty ? -2.1 : -1.9);
  g.add(tail);

  if (sporty) {
    const spoiler = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 0.45), dark);
    spoiler.position.set(0, 1.15, -1.85);
    g.add(spoiler);
  }

  g.userData.wheels = wheels;
  g.userData.bodyMat = bodyMat;
  return g;
}

export class Vehicle {
  constructor(scene, { x, z, yaw = 0, color, playerCar = false }) {
    this.mesh = buildCarMesh(color ?? PALETTE[Math.floor(Math.random() * PALETTE.length)], playerCar);
    this.mesh.position.set(x, 0, z);
    this.yaw = yaw;
    this.mesh.rotation.y = yaw;
    this.speed = 0;
    this.maxSpeed = playerCar ? 38 : 14 + Math.random() * 8;
    this.accel = playerCar ? 28 : 10;
    this.turnRate = playerCar ? 1.65 : 1.2;
    this.playerCar = playerCar;
    this.occupied = false;
    scene.add(this.mesh);
  }

  get position() {
    return this.mesh.position;
  }

  updateDrive(dt, input, buildings) {
    const throttle = -input.moveZ;
    const steer = -input.moveX;
    const boost = input.boost ? 1.35 : 1;

    if (Math.abs(throttle) > 0.05) {
      this.speed += throttle * this.accel * boost * dt;
    } else {
      this.speed *= Math.pow(0.15, dt);
    }
    this.speed = THREE.MathUtils.clamp(this.speed, -this.maxSpeed * 0.35, this.maxSpeed * boost);

    const steerFactor = THREE.MathUtils.clamp(Math.abs(this.speed) / 12, 0.25, 1);
    if (Math.abs(this.speed) > 0.4) {
      this.yaw += steer * this.turnRate * steerFactor * Math.sign(this.speed || 1) * dt;
    }

    const nx = this.mesh.position.x + Math.sin(this.yaw) * this.speed * dt;
    const nz = this.mesh.position.z + Math.cos(this.yaw) * this.speed * dt;
    const c = collideCity(buildings, nx, nz, 1.15);
    if (Math.hypot(c.x - nx, c.z - nz) > 0.01) {
      this.speed *= 0.35;
    }
    this.mesh.position.x = c.x;
    this.mesh.position.z = c.z;
    this.mesh.rotation.y = this.yaw;
    this.mesh.rotation.z = THREE.MathUtils.lerp(this.mesh.rotation.z, -steer * 0.05, 0.1);
    this.mesh.position.y = 0;

    const spin = this.speed * dt * 2.2;
    for (const w of this.mesh.userData.wheels || []) w.rotation.x += spin;
  }

  updateTraffic(dt, buildings, t) {
    if (this.occupied) return;
    this.speed = THREE.MathUtils.lerp(this.speed, this.maxSpeed * 0.55, 0.02);
    this.yaw += Math.sin(t * 0.3 + this.mesh.position.x * 0.01) * 0.15 * dt;
    const nx = this.mesh.position.x + Math.sin(this.yaw) * this.speed * dt;
    const nz = this.mesh.position.z + Math.cos(this.yaw) * this.speed * dt;
    const c = collideCity(buildings, nx, nz, 1.2);
    if (Math.hypot(c.x - nx, c.z - nz) > 0.02) {
      this.yaw += Math.PI * 0.5;
      this.speed *= 0.3;
    }
    this.mesh.position.x = c.x;
    this.mesh.position.z = c.z;
    this.mesh.rotation.y = this.yaw;
  }
}

export function spawnFleet(scene, roadCenters, count = 18) {
  const cars = [];
  const used = new Set();
  for (let i = 0; i < count && roadCenters.length; i++) {
    let idx = Math.floor(Math.random() * roadCenters.length);
    let tries = 0;
    while (used.has(idx) && tries++ < 20) idx = Math.floor(Math.random() * roadCenters.length);
    used.add(idx);
    const r = roadCenters[idx];
    const yaw = r.axis === "x" ? Math.PI / 2 : 0;
    cars.push(
      new Vehicle(scene, {
        x: r.x + (Math.random() - 0.5) * 4,
        z: r.z + (Math.random() - 0.5) * 4,
        yaw: yaw + (Math.random() > 0.5 ? Math.PI : 0),
        color: PALETTE[i % PALETTE.length],
      })
    );
  }
  // Player starter cars near spawn
  const starters = [
    new Vehicle(scene, { x: 4, z: 12, yaw: 0, color: 0xef4444, playerCar: true }),
    new Vehicle(scene, { x: -5, z: 14, yaw: Math.PI * 0.1, color: 0x22d3ee, playerCar: true }),
    new Vehicle(scene, { x: 8, z: -6, yaw: -0.4, color: 0xa855f7, playerCar: true }),
    new Vehicle(scene, {
      x: -CITY.size * 0.15,
      z: CITY.size * 0.2,
      yaw: 1.2,
      color: 0xf59e0b,
      playerCar: true,
    }),
  ];
  return [...starters, ...cars];
}

export function nearestVehicle(vehicles, pos, maxDist = 4.5) {
  let best = null;
  let bestD = maxDist;
  for (const v of vehicles) {
    if (v.occupied) continue;
    const d = Math.hypot(v.position.x - pos.x, v.position.z - pos.z);
    if (d < bestD) {
      bestD = d;
      best = v;
    }
  }
  return best;
}
