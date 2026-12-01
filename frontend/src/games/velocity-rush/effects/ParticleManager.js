/**
 * Pooled Tire Smoke, Sand Dust, Wet Spray, and Collision Spark / Debris Particles.
 */

import * as THREE from "three";

export class ParticleManager {
  constructor({ scene, maxParticles = 220 }) {
    this.scene = scene;
    this.maxParticles = maxParticles;
    this.particles = [];
    this.positions = new Float32Array(maxParticles * 3);
    this.colors = new Float32Array(maxParticles * 3);

    for (let i = 0; i < maxParticles; i++) {
      this.particles.push({
        active: false,
        x: 0,
        y: -999,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        life: 0,
        maxLife: 0.6,
        sizeBoost: 1
      });
      this.positions[i * 3 + 1] = -999;
    }

    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute("position", new THREE.BufferAttribute(this.positions, 3));
    this.geo.setAttribute("color", new THREE.BufferAttribute(this.colors, 3));

    this.mat = new THREE.PointsMaterial({
      size: 0.78,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    this.scene.add(this.points);
    this.cursor = 0;
  }

  _spawn(x, y, z, vx, vy, vz, life, color) {
    const p = this.particles[this.cursor];
    const idx = this.cursor * 3;
    this.cursor = (this.cursor + 1) % this.maxParticles;

    p.active = true;
    p.x = x;
    p.y = y;
    p.z = z;
    p.vx = vx;
    p.vy = vy;
    p.vz = vz;
    p.life = life;
    p.maxLife = life;
    this.colors[idx] = color[0];
    this.colors[idx + 1] = color[1];
    this.colors[idx + 2] = color[2];
  }

  emitTireEffect(physics) {
    if (Math.abs(physics.speed) < 6) return;
    const isDust = physics.surfaceType === "sand" || physics.surfaceType === "offroad";
    const isSnow = physics.surfaceType === "snow";
    const isWet = physics.surfaceType === "wet";
    const shouldEmit =
      physics.isDrifting || isDust || isSnow || (isWet && Math.abs(physics.speed) > 16);
    if (!shouldEmit) return;

    const fx = -Math.sin(physics.yaw);
    const fz = -Math.cos(physics.yaw);
    const rx = Math.cos(physics.yaw);
    const rz = -Math.sin(physics.yaw);

    const color = isDust
      ? [0.85, 0.72, 0.45]
      : isSnow
      ? [0.92, 0.96, 1.0]
      : isWet
      ? [0.75, 0.9, 1.0]
      : [0.88, 0.88, 0.9];

    for (const side of [-0.72, 0.72]) {
      this._spawn(
        physics.x - fx * 1.45 + rx * side + (Math.random() - 0.5) * 0.25,
        physics.y + 0.18,
        physics.z - fz * 1.45 + rz * side + (Math.random() - 0.5) * 0.25,
        (Math.random() - 0.5) * 1.6 - fx * 1.2,
        0.8 + Math.random() * 1.1,
        (Math.random() - 0.5) * 1.6 - fz * 1.2,
        0.48,
        color
      );
    }
  }

  emitCollisionBurst(x, y, z, intensity = 12, flipped = false) {
    const count = flipped ? 42 : 18;
    const power = 0.55 + Math.min(1.6, intensity / 18);

    for (let i = 0; i < count; i++) {
      const isSpark = i % 3 !== 0;
      const speed = (isSpark ? 8 : 4) * power * (0.5 + Math.random());
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.55;
      const color = isSpark
        ? [1.0, 0.55 + Math.random() * 0.35, 0.12 + Math.random() * 0.2]
        : [0.55, 0.58, 0.62];

      this._spawn(
        x + (Math.random() - 0.5) * 0.8,
        y + Math.random() * 0.6,
        z + (Math.random() - 0.5) * 0.8,
        Math.cos(theta) * Math.sin(phi) * speed,
        Math.cos(phi) * speed * 0.85 + 2,
        Math.sin(theta) * Math.sin(phi) * speed,
        isSpark ? 0.35 + Math.random() * 0.35 : 0.55 + Math.random() * 0.4,
        color
      );
    }

    if (flipped) {
      // Bright flash core
      for (let i = 0; i < 10; i++) {
        this._spawn(
          x,
          y + 0.4,
          z,
          (Math.random() - 0.5) * 3,
          4 + Math.random() * 6,
          (Math.random() - 0.5) * 3,
          0.28,
          [1.0, 0.92, 0.55]
        );
      }
    }
  }

  emitFlipTrail(physics) {
    if (!physics.isFlipping) return;
    if (Math.random() > 0.55) return;
    this._spawn(
      physics.x + (Math.random() - 0.5) * 1.2,
      physics.y + 0.4 + Math.random() * 0.8,
      physics.z + (Math.random() - 0.5) * 1.2,
      (Math.random() - 0.5) * 2,
      1 + Math.random() * 2,
      (Math.random() - 0.5) * 2,
      0.4,
      [1.0, 0.45 + Math.random() * 0.3, 0.1]
    );
  }

  update(dt) {
    for (let i = 0; i < this.maxParticles; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        this.positions[i * 3 + 1] = -999;
      } else {
        p.vy -= 9 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        this.positions[i * 3] = p.x;
        this.positions[i * 3 + 1] = p.y;
        this.positions[i * 3 + 2] = p.z;
      }
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.color.needsUpdate = true;
  }

  dispose() {
    this.scene.remove(this.points);
    this.geo.dispose();
    this.mat.dispose();
  }
}
