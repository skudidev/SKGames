/**
 * Pooled Tire Smoke, Sand Dust & Wet Road Spray Particle System.
 */

import * as THREE from "three";

export class ParticleManager {
  constructor({ scene, maxParticles = 140 }) {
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
        maxLife: 0.6
      });
      this.positions[i * 3 + 1] = -999;
    }

    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute("position", new THREE.BufferAttribute(this.positions, 3));
    this.geo.setAttribute("color", new THREE.BufferAttribute(this.colors, 3));

    this.mat = new THREE.PointsMaterial({
      size: 0.72,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      depthWrite: false
    });
    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    this.scene.add(this.points);
    this.cursor = 0;
  }

  emitTireEffect(physics) {
    if (Math.abs(physics.speed) < 6) return;
    const isDust = physics.surfaceType === "sand" || physics.surfaceType === "offroad";
    const isSnow = physics.surfaceType === "snow";
    const isWet = physics.surfaceType === "wet";
    const shouldEmit = physics.isDrifting || isDust || isSnow || (isWet && Math.abs(physics.speed) > 16);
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
      const p = this.particles[this.cursor];
      this.cursor = (this.cursor + 1) % this.maxParticles;

      p.active = true;
      p.x = physics.x - fx * 1.45 + rx * side + (Math.random() - 0.5) * 0.25;
      p.y = physics.y + 0.18;
      p.z = physics.z - fz * 1.45 + rz * side + (Math.random() - 0.5) * 0.25;
      p.vx = (Math.random() - 0.5) * 1.6 - fx * 1.2;
      p.vy = 0.8 + Math.random() * 1.1;
      p.vz = (Math.random() - 0.5) * 1.6 - fz * 1.2;
      p.life = 0.48;
      p.maxLife = 0.48;

      const idx = (this.cursor === 0 ? this.maxParticles - 1 : this.cursor - 1) * 3;
      this.colors[idx] = color[0];
      this.colors[idx + 1] = color[1];
      this.colors[idx + 2] = color[2];
    }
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
