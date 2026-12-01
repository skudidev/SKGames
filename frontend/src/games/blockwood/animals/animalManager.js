/**
 * Friendly Non-Hostile Animals for Blockwood:
 * - Rabbits (hopping meadow/snow critters)
 * - Birds (perched/gliding songbirds)
 * - Butterflies (fluttering around grass & flowers)
 * - Turtles (strolling near sand & water)
 */

import * as THREE from "three";
import { getBlockDef } from "../blocks/blockRegistry.js";

function makeBox(w, h, d, color) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0.02 });
  return new THREE.Mesh(geo, mat);
}

function createRabbitMesh() {
  const group = new THREE.Group();
  const body = makeBox(0.46, 0.34, 0.56, 0xf3e8d2);
  body.position.set(0, 0.22, 0);
  const head = makeBox(0.32, 0.28, 0.32, 0xf8f0e2);
  head.position.set(0, 0.44, 0.22);
  const earL = makeBox(0.08, 0.22, 0.08, 0xe8d5b7);
  earL.position.set(-0.09, 0.68, 0.2);
  const earR = earL.clone();
  earR.position.x = 0.09;
  const tail = makeBox(0.14, 0.14, 0.14, 0xffffff);
  tail.position.set(0, 0.22, -0.3);
  const eyeL = makeBox(0.05, 0.05, 0.04, 0x1e293b);
  eyeL.position.set(-0.1, 0.48, 0.38);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.1;
  group.add(body, head, earL, earR, tail, eyeL, eyeR);
  return { group };
}

function createTurtleMesh() {
  const group = new THREE.Group();
  const shell = makeBox(0.56, 0.24, 0.62, 0x2f855a);
  shell.position.set(0, 0.2, 0);
  const shellTop = makeBox(0.42, 0.08, 0.46, 0x48bb78);
  shellTop.position.set(0, 0.34, 0);
  const head = makeBox(0.2, 0.18, 0.22, 0x68d391);
  head.position.set(0, 0.18, 0.38);
  const eyeL = makeBox(0.04, 0.04, 0.04, 0x1e293b);
  eyeL.position.set(-0.07, 0.22, 0.49);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.07;
  group.add(shell, shellTop, head, eyeL, eyeR);
  return { group };
}

function createBirdMesh() {
  const group = new THREE.Group();
  const body = makeBox(0.24, 0.22, 0.32, 0x38bdf8);
  body.position.set(0, 0.2, 0);
  const belly = makeBox(0.18, 0.14, 0.22, 0xfef08a);
  belly.position.set(0, 0.14, 0.04);
  const beak = makeBox(0.08, 0.06, 0.1, 0xf59e0b);
  beak.position.set(0, 0.22, 0.2);
  const wingL = makeBox(0.18, 0.04, 0.22, 0x0284c7);
  wingL.position.set(-0.2, 0.24, 0);
  const wingR = wingL.clone();
  wingR.position.x = 0.2;
  group.add(body, belly, beak, wingL, wingR);
  return { group, wingL, wingR };
}

function createButterflyMesh(color) {
  const group = new THREE.Group();
  const body = makeBox(0.05, 0.05, 0.24, 0x334155);
  const wingL = makeBox(0.22, 0.02, 0.24, color);
  wingL.position.set(-0.13, 0, 0);
  const wingR = makeBox(0.22, 0.02, 0.24, color);
  wingR.position.set(0.13, 0, 0);
  group.add(body, wingL, wingR);
  return { group, wingL, wingR };
}

export class AnimalManager {
  constructor({ scene, worldManager }) {
    this.scene = scene;
    this.world = worldManager;
    this.animals = [];
    this.maxAnimals = 14;
    this.spawnTimer = 0;
  }

  _findGroundY(wx, wz) {
    const ix = Math.floor(wx);
    const iz = Math.floor(wz);
    for (let y = 74; y >= 10; y--) {
      const bid = this.world.getBlock(ix, y, iz);
      if (bid !== 0) {
        const def = getBlockDef(bid);
        if (bid === 6) return { y, blockId: bid, water: true };
        if (def.solid) return { y: y + 1, blockId: bid, water: false };
      }
    }
    return null;
  }

  spawnNearPlayer(playerPos) {
    if (this.animals.length >= this.maxAnimals) return;

    const angle = Math.random() * Math.PI * 2;
    const dist = 10 + Math.random() * 20;
    const wx = playerPos.x + Math.cos(angle) * dist;
    const wz = playerPos.z + Math.sin(angle) * dist;
    const ground = this._findGroundY(wx, wz);
    if (!ground || ground.water) return;

    let type = "rabbit";
    if (ground.blockId === 4) {
      type = "turtle";
    } else if (Math.random() < 0.3) {
      type = "butterfly";
    } else if (Math.random() < 0.45) {
      type = "bird";
    }

    let parts;
    if (type === "rabbit") parts = createRabbitMesh();
    else if (type === "turtle") parts = createTurtleMesh();
    else if (type === "bird") parts = createBirdMesh();
    else {
      const palette = [0xf472b6, 0xfacc15, 0xa78bfa, 0x38bdf8];
      parts = createButterflyMesh(palette[Math.floor(Math.random() * palette.length)]);
    }

    const baseY = type === "butterfly" ? ground.y + 1.1 : type === "bird" ? ground.y + 0.6 : ground.y;
    parts.group.position.set(wx, baseY, wz);
    this.scene.add(parts.group);

    this.animals.push({
      type,
      ...parts,
      x: wx,
      y: baseY,
      z: wz,
      yaw: Math.random() * Math.PI * 2,
      phase: Math.random() * Math.PI * 2,
      turnTimer: 1 + Math.random() * 3
    });
  }

  update(dt, playerPos) {
    const clampedDt = Math.min(dt, 0.05);
    this.spawnTimer += clampedDt;
    if (this.spawnTimer > 1.2) {
      this.spawnTimer = 0;
      this.spawnNearPlayer(playerPos);
    }

    for (let i = this.animals.length - 1; i >= 0; i--) {
      const a = this.animals[i];
      const distSq = (a.x - playerPos.x) ** 2 + (a.z - playerPos.z) ** 2;
      if (distSq > 48 * 48) {
        this._removeAnimal(i);
        continue;
      }

      a.phase += clampedDt * (a.type === "butterfly" ? 11 : a.type === "bird" ? 7 : 4.5);
      a.turnTimer -= clampedDt;
      if (a.turnTimer <= 0) {
        a.yaw += (Math.random() - 0.5) * 1.8;
        a.turnTimer = 1.5 + Math.random() * 3.5;
      }

      const speed = a.type === "turtle" ? 0.65 : a.type === "butterfly" ? 1.8 : 1.35;
      const nx = a.x + Math.sin(a.yaw) * speed * clampedDt;
      const nz = a.z + Math.cos(a.yaw) * speed * clampedDt;
      const ground = this._findGroundY(nx, nz);

      if (!ground || ground.water || Math.abs(ground.y - a.y) > 2.4) {
        a.yaw += Math.PI * 0.75;
      } else {
        a.x = nx;
        a.z = nz;
        if (a.type === "butterfly") {
          a.y = ground.y + 1.0 + Math.sin(a.phase * 0.5) * 0.35;
          a.wingL.rotation.z = Math.sin(a.phase) * 0.7;
          a.wingR.rotation.z = -Math.sin(a.phase) * 0.7;
        } else if (a.type === "bird") {
          a.y = ground.y + 0.4 + Math.abs(Math.sin(a.phase * 0.6)) * 0.85;
          a.wingL.rotation.z = Math.sin(a.phase * 1.5) * 0.6;
          a.wingR.rotation.z = -Math.sin(a.phase * 1.5) * 0.6;
        } else if (a.type === "rabbit") {
          const hop = Math.max(0, Math.sin(a.phase)) * 0.32;
          a.y = ground.y + hop;
        } else {
          a.y = ground.y;
        }
      }

      a.group.position.set(a.x, a.y, a.z);
      a.group.rotation.y = a.yaw;
    }
  }

  _removeAnimal(idx) {
    const a = this.animals[idx];
    this.scene.remove(a.group);
    a.group.traverse((child) => {
      if (child.isMesh) {
        child.geometry.dispose();
        child.material.dispose();
      }
    });
    this.animals.splice(idx, 1);
  }

  dispose() {
    while (this.animals.length > 0) {
      this._removeAnimal(this.animals.length - 1);
    }
  }
}
