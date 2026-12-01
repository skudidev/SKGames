/**
 * Particles, speed streaks, and camera shake for escalating excitement.
 */
import * as THREE from "three";

export class FX {
  constructor(scene) {
    this.scene = scene;
    this.particles = [];
    this.group = new THREE.Group();
    scene.add(this.group);

    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.4, "rgba(125,211,252,0.7)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    this.tex = new THREE.CanvasTexture(canvas);

    this.burstGeo = new THREE.BufferGeometry();
    const n = 120;
    this._pos = new Float32Array(n * 3);
    this._vel = [];
    this._life = [];
    for (let i = 0; i < n; i++) {
      this._pos[i * 3] = 0;
      this._pos[i * 3 + 1] = -10;
      this._pos[i * 3 + 2] = 0;
      this._vel.push(new THREE.Vector3());
      this._life.push(0);
    }
    this.burstGeo.setAttribute("position", new THREE.BufferAttribute(this._pos, 3));
    this.burstMat = new THREE.PointsMaterial({
      map: this.tex,
      size: 1.4,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: 0xffffff,
    });
    this.points = new THREE.Points(this.burstGeo, this.burstMat);
    this.group.add(this.points);
    this._cursor = 0;

    // Speed lines
    this.speedLines = [];
    for (let i = 0; i < 24; i++) {
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.05, 2.5),
        new THREE.MeshBasicMaterial({
          color: 0x67e8f9,
          transparent: true,
          opacity: 0,
        })
      );
      this.group.add(line);
      this.speedLines.push(line);
    }
  }

  burst(pos, color = 0xfbbf24, count = 18) {
    this.burstMat.color.set(color);
    for (let i = 0; i < count; i++) {
      const idx = this._cursor++ % this._life.length;
      this._pos[idx * 3] = pos.x;
      this._pos[idx * 3 + 1] = pos.y + 1;
      this._pos[idx * 3 + 2] = pos.z;
      this._vel[idx].set(
        (Math.random() - 0.5) * 14,
        Math.random() * 10 + 2,
        (Math.random() - 0.5) * 14
      );
      this._life[idx] = 0.6 + Math.random() * 0.5;
    }
    this.burstGeo.attributes.position.needsUpdate = true;
  }

  update(dt, speed, hype, followPos, cam) {
    for (let i = 0; i < this._life.length; i++) {
      if (this._life[i] <= 0) continue;
      this._life[i] -= dt;
      this._vel[i].y -= 12 * dt;
      this._pos[i * 3] += this._vel[i].x * dt;
      this._pos[i * 3 + 1] += this._vel[i].y * dt;
      this._pos[i * 3 + 2] += this._vel[i].z * dt;
      if (this._life[i] <= 0) this._pos[i * 3 + 1] = -20;
    }
    this.burstGeo.attributes.position.needsUpdate = true;

    const intensity = THREE.MathUtils.clamp((Math.abs(speed) - 12) / 25 + hype * 0.5, 0, 1);
    for (let i = 0; i < this.speedLines.length; i++) {
      const line = this.speedLines[i];
      if (intensity < 0.05) {
        line.material.opacity = 0;
        continue;
      }
      if (line.material.opacity < 0.05 || Math.random() > 0.92) {
        const side = (Math.random() - 0.5) * 10;
        const up = Math.random() * 4 + 0.5;
        const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
        line.position.copy(followPos).addScaledVector(fwd, -4 - Math.random() * 8);
        line.position.x += side;
        line.position.y += up;
        line.lookAt(followPos);
        line.material.opacity = 0.15 + intensity * 0.55;
        line.scale.z = 0.8 + intensity * 2;
      } else {
        line.material.opacity *= 0.92;
      }
    }

    // No random camera position jitter — it reads as shake when steering.
  }

  dispose() {
    this.scene.remove(this.group);
    this.tex.dispose();
    this.burstGeo.dispose();
    this.burstMat.dispose();
  }
}

function lerpAngle(a, b, t) {
  let diff = b - a;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}

export class SmoothCamera {
  constructor(camera) {
    this.camera = camera;
    this.offset = new THREE.Vector3(0, 6.5, 12);
    this.look = new THREE.Vector3();
    this._pos = new THREE.Vector3();
    this._yaw = 0;
    this._lookYaw = 0;
    this.forward = new THREE.Vector3(0, 0, -1);
  }

  update(dt, target, yaw, speed = 0, inCar = false, turnInput = 0) {
    const dist = inCar ? 11 + Math.min(5, Math.abs(speed) * 0.1) : 8.5;
    const height = inCar ? 5.2 : 4.8;
    const lookAhead = inCar ? 5 + Math.abs(speed) * 0.06 : 2.5;

    // Chase yaw lags behind facing so left/right input does not whip the view.
    // On foot, follow more when moving; keep yaw almost locked while mostly strafing.
    let yawRate = inCar ? 2.6 : 2.0;
    if (!inCar && Math.abs(turnInput) > 0.5 && Math.abs(speed) > 0.5) {
      yawRate = 0.55; // strafing: barely orbit
    } else if (inCar) {
      yawRate = 2.2;
    }
    const yawFollow = 1 - Math.exp(-yawRate * dt);
    this._yaw = lerpAngle(this._yaw, yaw, yawFollow);
    this._lookYaw = lerpAngle(this._lookYaw, yaw, yawFollow * 0.8);

    const desired = new THREE.Vector3(
      target.x - Math.sin(this._yaw) * dist,
      target.y + height,
      target.z - Math.cos(this._yaw) * dist
    );
    const posLerp = 1 - Math.exp(-(inCar ? 3.2 : 5.0) * dt);
    this._pos.lerp(desired, posLerp);
    this.camera.position.copy(this._pos);

    this.look.set(
      target.x + Math.sin(this._lookYaw) * lookAhead,
      target.y + 1.4,
      target.z + Math.cos(this._lookYaw) * lookAhead
    );
    this.camera.lookAt(this.look);

    // Movement basis stays camera-stable (not player snap-facing).
    this.forward.set(Math.sin(this._yaw), 0, Math.cos(this._yaw));
    const targetFov = inCar ? 62 + Math.min(10, Math.abs(speed) * 0.2) : 58;
    this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, targetFov, 0.06);
    this.camera.updateProjectionMatrix();
  }
}
