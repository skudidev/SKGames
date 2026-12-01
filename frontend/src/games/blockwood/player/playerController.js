/**
 * First-Person Player Controller:
 * - PointerLock camera look with configurable mouse sensitivity
 * - Smooth WASD + Shift sprint + Space jump + Gravity
 * - Axis-by-axis AABB collision against solid blocks
 * - Water swimming buoyancy and void safety
 */

import * as THREE from "three";
import { getBlockDef } from "../blocks/blockRegistry.js";
import { CHUNK_HEIGHT, findSafeSpawnPoint } from "../world/terrainGenerator.js";

const PLAYER_HALF_W = 0.28;
const PLAYER_HEIGHT = 1.72;
const EYE_HEIGHT = 1.54;
const GRAVITY = 24.0;
const JUMP_SPEED = 8.4;
const WALK_SPEED = 5.4;
const SPRINT_SPEED = 8.3;

export class PlayerController {
  constructor({ camera, domElement, worldManager, initialPlayer, sensitivity = 1.0, onStep, onHazard }) {
    this.camera = camera;
    this.domElement = domElement;
    this.world = worldManager;
    this.sensitivity = sensitivity;
    this.onStep = onStep || (() => {});
    this.onHazard = onHazard || (() => {});

    this.position = new THREE.Vector3(
      initialPlayer?.position?.x ?? 8.5,
      initialPlayer?.position?.y ?? 40.0,
      initialPlayer?.position?.z ?? 8.5
    );
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.yaw = initialPlayer?.rotation?.yaw ?? 0;
    this.pitch = initialPlayer?.rotation?.pitch ?? -0.1;
    this.airbornePeak = this.position.y;
    this.wasAirborne = false;
    this.drownTime = 0;
    this.hazardLock = 0;

    this.onGround = false;
    this.inWater = false;
    this.stepAccum = 0;
    this.keys = new Set();
    this.touchMove = { forward: 0, right: 0, jump: false, sprint: false };
    this.pointerLocked = false;
    this.enabled = false;
    this.viewYaw = this.yaw;
    this.viewPitch = this.pitch;
    this.viewY = this.position.y;
    this.bobPhase = 0;
    this.bobAmp = 0;
    this._didStep = false;

    this._forward = new THREE.Vector3();
    this._right = new THREE.Vector3();
    this._moveDir = new THREE.Vector3();

    this._onKeyDown = (e) => {
      this.keys.add(e.code);
    };
    this._onKeyUp = (e) => {
      this.keys.delete(e.code);
    };
    this._onMouseMove = (e) => {
      if (!this.pointerLocked || !this.enabled) return;
      this.applyLookDelta(e.movementX, e.movementY);
    };
    this._onPointerLockChange = () => {
      this.pointerLocked = document.pointerLockElement === this.domElement;
    };

    window.addEventListener("keydown", this._onKeyDown);
    window.addEventListener("keyup", this._onKeyUp);
    document.addEventListener("mousemove", this._onMouseMove);
    document.addEventListener("pointerlockchange", this._onPointerLockChange);

    this.syncCamera();
  }

  applyLookDelta(dx, dy) {
    if (!this.enabled) return;
    const scale = 0.0021 * this.sensitivity;
    this.yaw -= dx * scale;
    this.pitch -= dy * scale;
    const maxPitch = Math.PI / 2 - 0.03;
    this.pitch = Math.max(-maxPitch, Math.min(maxPitch, this.pitch));
  }

  setTouchMove(next) {
    this.touchMove = { ...this.touchMove, ...next };
  }

  requestLock() {
    if (document.pointerLockElement !== this.domElement) {
      try {
        const res = this.domElement.requestPointerLock?.();
        if (res && typeof res.catch === "function") res.catch(() => {});
      } catch {
        // Unsupported on mobile Safari / touch browsers
      }
    }
  }

  releaseLock() {
    if (document.pointerLockElement === this.domElement) {
      document.exitPointerLock?.();
    }
    this.keys.clear();
    this.touchMove = { forward: 0, right: 0, jump: false, sprint: false };
  }

  setEnabled(val) {
    this.enabled = val;
    if (!val) {
      this.keys.clear();
      this.touchMove = { forward: 0, right: 0, jump: false, sprint: false };
    }
  }

  isSolidAt(bx, by, bz) {
    const bid = this.world.getBlock(bx, by, bz);
    if (bid === 0) return false;
    return getBlockDef(bid).solid;
  }

  collidesAt(px, py, pz) {
    const minX = Math.floor(px - PLAYER_HALF_W);
    const maxX = Math.floor(px + PLAYER_HALF_W);
    const minY = Math.floor(py);
    const maxY = Math.floor(py + PLAYER_HEIGHT - 0.02);
    const minZ = Math.floor(pz - PLAYER_HALF_W);
    const maxZ = Math.floor(pz + PLAYER_HALF_W);

    for (let y = minY; y <= maxY; y++) {
      for (let z = minZ; z <= maxZ; z++) {
        for (let x = minX; x <= maxX; x++) {
          if (this.isSolidAt(x, y, z)) return true;
        }
      }
    }
    return false;
  }

  blockIntersectsPlayer(bx, by, bz) {
    return (
      bx + 1 > this.position.x - PLAYER_HALF_W &&
      bx < this.position.x + PLAYER_HALF_W &&
      by + 1 > this.position.y &&
      by < this.position.y + PLAYER_HEIGHT &&
      bz + 1 > this.position.z - PLAYER_HALF_W &&
      bz < this.position.z + PLAYER_HALF_W
    );
  }

  ensureNotStuck() {
    // If spawned inside terrain, gently lift player above surface
    let safety = 0;
    while (this.collidesAt(this.position.x, this.position.y, this.position.z) && safety < 40) {
      this.position.y += 1;
      safety += 1;
    }
    this.syncCamera();
  }

  update(dt) {
    if (!this.enabled) return;
    const clampedDt = Math.min(dt, 0.05);

    // Determine water state
    const feetBlock = this.world.getBlock(
      Math.floor(this.position.x),
      Math.floor(this.position.y + 0.4),
      Math.floor(this.position.z)
    );
    this.inWater = feetBlock === 6;

    // Input direction (Keyboard + Virtual Touch Joystick merged)
    let forwardInput = this.touchMove.forward || 0;
    let rightInput = this.touchMove.right || 0;
    if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) forwardInput += 1;
    if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) forwardInput -= 1;
    if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) rightInput += 1;
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) rightInput -= 1;
    forwardInput = Math.max(-1, Math.min(1, forwardInput));
    rightInput = Math.max(-1, Math.min(1, rightInput));

    this._forward.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)).normalize();
    this._right.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw)).normalize();
    this._moveDir
      .set(0, 0, 0)
      .addScaledVector(this._forward, forwardInput)
      .addScaledVector(this._right, rightInput);
    if (this._moveDir.lengthSq() > 1) this._moveDir.normalize();

    const sprinting =
      this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") || this.touchMove.sprint;
    const targetSpeed = (sprinting ? SPRINT_SPEED : WALK_SPEED) * (this.inWater ? 0.62 : 1.0);

    const hasInput = this._moveDir.lengthSq() > 0.0001;
    const rate = !hasInput ? 6.5 : this.onGround || this.inWater ? 7.2 : 3.2;
    const blend = 1 - Math.exp(-rate * clampedDt);
    this.velocity.x += (this._moveDir.x * targetSpeed - this.velocity.x) * blend;
    this.velocity.z += (this._moveDir.z * targetSpeed - this.velocity.z) * blend;

    const jumping = this.keys.has("Space") || this.touchMove.jump;

    // Gravity & jumping / swimming
    if (this.inWater) {
      this.velocity.y -= GRAVITY * 0.28 * clampedDt;
      if (jumping) {
        this.velocity.y = 4.6;
      }
      this.velocity.y = Math.max(-5, Math.min(5, this.velocity.y));
    } else {
      this.velocity.y -= GRAVITY * clampedDt;
      if (jumping && this.onGround) {
        this.velocity.y = JUMP_SPEED;
        this.onGround = false;
      }
    }

    this._didStep = false;
    this._tryAxis("x", this.velocity.x * clampedDt);
    this._tryAxis("z", this.velocity.z * clampedDt);

    // Move Y
    const nextY = this.position.y + this.velocity.y * clampedDt;
    if (!this.collidesAt(this.position.x, nextY, this.position.z)) {
      this.position.y = nextY;
      this.onGround = false;
    } else {
      if (this.velocity.y < 0) {
        this.onGround = true;
      }
      this.velocity.y = 0;
    }

    // Sky rescue only. The ground keeps generating downward, so falling never ends the world.
    if (this.position.y > CHUNK_HEIGHT + 40) {
      const safe = findSafeSpawnPoint(this.world.seed, this.world.biomePreference);
      this.recoverAt(safe.x, safe.y, safe.z);
    }

    if (!this.onGround) {
      this.airbornePeak = Math.max(this.airbornePeak, this.position.y);
      this.wasAirborne = true;
    } else if (this.wasAirborne) {
      const fallen = this.airbornePeak - this.position.y;
      this.wasAirborne = false;
      this.airbornePeak = this.position.y;
      if (fallen >= 7 && this.hazardLock <= 0) {
        this.hazardLock = 1.5;
        this.onHazard("fall");
      }
    } else {
      this.airbornePeak = this.position.y;
    }

    if (this.hazardLock > 0) this.hazardLock -= clampedDt;
    const headBlock = this.world.getBlock(
      Math.floor(this.position.x),
      Math.floor(this.position.y + 1.35),
      Math.floor(this.position.z)
    );
    if (headBlock === 6) {
      this.drownTime += clampedDt;
      if (this.drownTime >= 6 && this.hazardLock <= 0) {
        this.drownTime = 0;
        this.hazardLock = 1.5;
        this.onHazard("drown");
      }
    } else {
      this.drownTime = 0;
    }

    // Footstep sound trigger
    const horizDist = Math.hypot(this.velocity.x, this.velocity.z) * clampedDt;
    if (this.onGround && horizDist > 0.002) {
      this.stepAccum += horizDist;
      if (this.stepAccum >= 1.85) {
        this.stepAccum = 0;
        const groundBlock = this.world.getBlock(
          Math.floor(this.position.x),
          Math.floor(this.position.y - 0.2),
          Math.floor(this.position.z)
        );
        this.onStep(groundBlock);
      }
    }

    this.syncCamera(clampedDt);
  }

  _tryAxis(axis, delta) {
    if (delta === 0) return;
    const previous = this.position[axis];
    this.position[axis] = previous + delta;
    if (!this.collidesAt(this.position.x, this.position.y, this.position.z)) return;

    const canStep = !this._didStep && !this.inWater && (this.onGround || this.velocity.y <= 0);
    if (canStep) {
      const lifted = this.position.y + 1.02;
      if (!this.collidesAt(this.position.x, lifted, this.position.z)) {
        this.position.y = lifted;
        this._didStep = true;
        this.velocity.y = 0;
        this.onGround = true;
        return;
      }
    }

    this.position[axis] = previous;
    this.velocity[axis] = 0;
  }

  recoverAt(x, y, z) {
    this.position.set(x, y, z);
    this.velocity.set(0, 0, 0);
    this.viewY = y;
    this.airbornePeak = y;
    this.wasAirborne = false;
    this.drownTime = 0;
    this.hazardLock = 2;
    this.onGround = false;
    this.syncCamera(0);
  }

  syncCamera(dt = 0) {
    if (dt > 0) {
      const lookBlend = 1 - Math.exp(-22 * dt);
      this.viewYaw += (this.yaw - this.viewYaw) * lookBlend;
      this.viewPitch += (this.pitch - this.viewPitch) * lookBlend;
      const yBlend = 1 - Math.exp(-16 * dt);
      this.viewY += (this.position.y - this.viewY) * yBlend;
      const lag = this.viewY - this.position.y;
      const maxLag = 0.14;
      if (lag > maxLag) this.viewY = this.position.y + maxLag;
      if (lag < -maxLag) this.viewY = this.position.y - maxLag;

      const speed = Math.hypot(this.velocity.x, this.velocity.z);
      const bobTarget = this.onGround && speed > 0.45 ? 1 : 0;
      this.bobAmp += (bobTarget - this.bobAmp) * (1 - Math.exp(-6 * dt));
      this.bobPhase += speed * dt * 1.45;
    } else {
      this.viewYaw = this.yaw;
      this.viewPitch = this.pitch;
      this.viewY = this.position.y;
    }

    const bob = Math.sin(this.bobPhase) * 0.03 * this.bobAmp;
    this.camera.position.set(this.position.x, this.viewY + EYE_HEIGHT + bob, this.position.z);
    this.camera.rotation.order = "YXZ";
    this.camera.rotation.y = this.viewYaw;
    this.camera.rotation.x = this.viewPitch;
    this.camera.rotation.z = Math.sin(this.bobPhase) * 0.005 * this.bobAmp;

    const sprinting =
      this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") || this.touchMove.sprint;
    const speed = Math.hypot(this.velocity.x, this.velocity.z);
    const targetFov = sprinting && speed > 2 ? 76 : 70;
    if (dt > 0 && Math.abs(this.camera.fov - targetFov) > 0.04) {
      this.camera.fov += (targetFov - this.camera.fov) * (1 - Math.exp(-5 * dt));
      this.camera.updateProjectionMatrix();
    }
  }

  getLookDirection() {
    const dir = new THREE.Vector3(0, 0, -1);
    dir.applyEuler(this.camera.rotation);
    return dir.normalize();
  }

  serialize() {
    return {
      position: {
        x: Number(this.position.x.toFixed(3)),
        y: Number(this.position.y.toFixed(3)),
        z: Number(this.position.z.toFixed(3))
      },
      rotation: {
        yaw: Number(this.yaw.toFixed(4)),
        pitch: Number(this.pitch.toFixed(4))
      }
    };
  }

  dispose() {
    this.releaseLock();
    window.removeEventListener("keydown", this._onKeyDown);
    window.removeEventListener("keyup", this._onKeyUp);
    document.removeEventListener("mousemove", this._onMouseMove);
    document.removeEventListener("pointerlockchange", this._onPointerLockChange);
  }
}
