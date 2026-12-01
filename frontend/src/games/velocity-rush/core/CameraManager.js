/**
 * Smooth Chase Camera, Far Chase Camera, and Cockpit/Hood Camera for Velocity Rush 3D.
 * Includes cinematic banking, speed FOV, and collision shake.
 */

import * as THREE from "three";

export class CameraManager {
  constructor({ camera, distanceScale = 1.0 }) {
    this.camera = camera;
    this.distanceScale = distanceScale;
    this.modes = ["chase", "far", "cockpit"];
    this.modeIdx = 0;
    this._currentPos = new THREE.Vector3(0, 4, 8);
    this._currentLook = new THREE.Vector3(0, 1, 0);
    this._desiredPos = new THREE.Vector3();
    this._desiredLook = new THREE.Vector3();
    this.initialized = false;
    this.shake = 0;
    this._bank = 0;
  }

  cycleMode() {
    this.modeIdx = (this.modeIdx + 1) % this.modes.length;
    return this.getModeLabel();
  }

  getMode() {
    return this.modes[this.modeIdx];
  }

  getModeLabel() {
    const m = this.getMode();
    if (m === "far") return "Wide Chase";
    if (m === "cockpit") return "Hood / Cockpit";
    return "Chase Cam";
  }

  addShake(intensity) {
    this.shake = Math.min(1.8, Math.max(this.shake, intensity));
  }

  resetToPhysics(physics) {
    this.initialized = false;
    this.shake = 0;
    this.update(0.016, physics);
  }

  update(dt, physics) {
    const mode = this.getMode();
    const fx = -Math.sin(physics.yaw);
    const fz = -Math.cos(physics.yaw);
    const rx = Math.cos(physics.yaw);
    const rz = -Math.sin(physics.yaw);
    const speedRatio = Math.min(1, Math.abs(physics.speed) / Math.max(1, physics.topSpeed));

    // Subtle cinematic bank into turns
    const targetBank = physics.isFlipping
      ? 0
      : -physics.steerAngle * 0.35 - physics.yawRate * 0.08;
    this._bank += (targetBank - this._bank) * Math.min(1, 6 * dt);

    if (mode === "cockpit") {
      this._desiredPos.set(
        physics.x + fx * 0.25,
        physics.y + physics.spec.blueprint.roofHeight + 0.08,
        physics.z + fz * 0.25
      );
      this._desiredLook.set(
        physics.x + fx * 22,
        physics.y + 1.0,
        physics.z + fz * 22
      );
      this.camera.fov = 72 + speedRatio * 10;
      this.camera.updateProjectionMatrix();
      this.camera.position.copy(this._desiredPos);
      if (this.shake > 0.01) {
        this.camera.position.x += (Math.random() - 0.5) * this.shake * 0.35;
        this.camera.position.y += (Math.random() - 0.5) * this.shake * 0.25;
      }
      this.camera.lookAt(this._desiredLook);
      this.shake = Math.max(0, this.shake - dt * 2.8);
      return;
    }

    const flipLift = physics.isFlipping ? 2.8 : 0;
    const dist = (mode === "far" ? 11.2 : 7.8) * this.distanceScale + speedRatio * 1.4;
    const height = (mode === "far" ? 4.5 : 3.15) * this.distanceScale + flipLift;

    this._desiredPos.set(
      physics.x - fx * dist + rx * this._bank * 1.8,
      physics.y + height,
      physics.z - fz * dist + rz * this._bank * 1.8
    );
    this._desiredLook.set(
      physics.x + fx * 9.0,
      physics.y + 1.35 + (physics.isFlipping ? 1.2 : 0),
      physics.z + fz * 9.0
    );

    if (!this.initialized) {
      this._currentPos.copy(this._desiredPos);
      this._currentLook.copy(this._desiredLook);
      this.initialized = true;
    } else {
      const posLerp = Math.min(1, (physics.isFlipping ? 5.5 : 8.2) * dt);
      const lookLerp = Math.min(1, 12.0 * dt);
      this._currentPos.lerp(this._desiredPos, posLerp);
      this._currentLook.lerp(this._desiredLook, lookLerp);
    }

    const targetFov = 62 + speedRatio * 14 + (physics.isFlipping ? 6 : 0);
    if (Math.abs(this.camera.fov - targetFov) > 0.1) {
      this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, 6 * dt);
      this.camera.updateProjectionMatrix();
    }

    this.camera.position.copy(this._currentPos);
    if (this.shake > 0.01) {
      this.camera.position.x += (Math.random() - 0.5) * this.shake * 0.55;
      this.camera.position.y += (Math.random() - 0.5) * this.shake * 0.35;
      this.camera.position.z += (Math.random() - 0.5) * this.shake * 0.55;
      this.shake = Math.max(0, this.shake - dt * 2.6);
    } else {
      this.shake = 0;
    }

    this.camera.lookAt(this._currentLook);
  }
}
