/**
 * Smooth Chase Camera, Far Chase Camera, and Cockpit/Hood Camera for Velocity Rush 3D.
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

  resetToPhysics(physics) {
    this.initialized = false;
    this.update(0.016, physics);
  }

  update(dt, physics) {
    const mode = this.getMode();
    const fx = -Math.sin(physics.yaw);
    const fz = -Math.cos(physics.yaw);
    const speedRatio = Math.min(1, Math.abs(physics.speed) / Math.max(1, physics.topSpeed));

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
      this.camera.fov = 72 + speedRatio * 8;
      this.camera.updateProjectionMatrix();
      this.camera.position.copy(this._desiredPos);
      this.camera.lookAt(this._desiredLook);
      return;
    }

    const dist = (mode === "far" ? 10.6 : 7.6) * this.distanceScale + speedRatio * 1.1;
    const height = (mode === "far" ? 4.3 : 3.0) * this.distanceScale;

    this._desiredPos.set(
      physics.x - fx * dist,
      physics.y + height,
      physics.z - fz * dist
    );
    this._desiredLook.set(
      physics.x + fx * 8.5,
      physics.y + 1.25,
      physics.z + fz * 8.5
    );

    if (!this.initialized) {
      this._currentPos.copy(this._desiredPos);
      this._currentLook.copy(this._desiredLook);
      this.initialized = true;
    } else {
      const posLerp = Math.min(1, 9.5 * dt);
      const lookLerp = Math.min(1, 13.0 * dt);
      this._currentPos.lerp(this._desiredPos, posLerp);
      this._currentLook.lerp(this._desiredLook, lookLerp);
    }

    const targetFov = 64 + speedRatio * 12;
    if (Math.abs(this.camera.fov - targetFov) > 0.1) {
      this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, 6 * dt);
      this.camera.updateProjectionMatrix();
    }

    this.camera.position.copy(this._currentPos);
    this.camera.lookAt(this._currentLook);
  }
}
