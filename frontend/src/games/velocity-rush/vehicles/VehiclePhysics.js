/**
 * Custom Lightweight Arcade Vehicle Physics System for Velocity Rush 3D.
 * Pure JS module (zero Three.js/DOM dependencies; safe for Node unit tests).
 *
 * Heading convention:
 *   yaw = 0 faces -Z: forward = (-sin(yaw), 0, -cos(yaw)), right = (cos(yaw), 0, -sin(yaw))
 */

export const SURFACE_MODIFIERS = {
  asphalt: { grip: 1.0, maxSpeedMult: 1.0, accelMult: 1.0, brakeMult: 1.0 },
  wet: { grip: 0.78, maxSpeedMult: 0.94, accelMult: 0.92, brakeMult: 0.82 },
  sand: { grip: 0.74, maxSpeedMult: 0.86, accelMult: 0.85, brakeMult: 0.86 },
  snow: { grip: 0.68, maxSpeedMult: 0.84, accelMult: 0.82, brakeMult: 0.78 },
  offroad: { grip: 0.62, maxSpeedMult: 0.68, accelMult: 0.66, brakeMult: 0.75 }
};

const FLIP_IMPACT_SPEED = 11.5;
const PLAYER_FLIP_IMPACT_SPEED = 16.5;

export class VehiclePhysics {
  constructor({ vehicleSpec, x = 0, y = 0, z = 0, yaw = 0 }) {
    this.spec = vehicleSpec;
    this.x = x;
    this.y = y;
    this.z = z;
    this.yaw = yaw;

    this.vx = 0;
    this.vz = 0;
    this.vy = 0;
    this.speed = 0; // Signed forward speed (m/s)
    this.steerAngle = 0;
    this.yawRate = 0;
    this.isDrifting = false;
    this.isBraking = false;
    this.driftIntensity = 0;
    this.pitchLean = 0;
    this.rollLean = 0;
    this.rpmNormalized = 0.18;
    this.surfaceType = "asphalt";
    this.sampleIndex = null;
    this.trackT = 0;
    this.hitBarrier = false;

    // Spectacular collision tumble state
    this.isFlipping = false;
    this.flipTimer = 0;
    this.flipCooldown = 0;
    this.flipPitch = 0;
    this.flipRoll = 0;
    this.flipYaw = 0;
    this.flipPitchVel = 0;
    this.flipRollVel = 0;
    this.flipYawVel = 0;
    this.justFlipped = false;
    this.justCollided = false;
    this.collisionIntensity = 0;

    // Derive physical parameters from 1..10 stats
    const s = vehicleSpec.stats;
    this.topSpeed = 34 + s.maxSpeed * 2.4; // 36.4 .. 58 m/s (~131 .. 209 km/h arcade)
    this.accelRate = 14 + s.acceleration * 1.9; // m/s^2
    this.brakeRate = 24 + s.braking * 2.2;
    this.reverseMax = 15;
    this.turnRate = 1.85 + s.steering * 0.14; // rad/s — slightly more responsive
    this.baseGrip = 0.78 + s.grip * 0.032;
    this.driftBonus = 0.65 + s.drift * 0.05;
    this.mass = 0.85 + s.weight * 0.06;
  }

  beginFlip(outNx, outNz, impactSpeed) {
    if (this.isFlipping || this.flipCooldown > 0) return false;
    this.isFlipping = true;
    this.justFlipped = true;
    this.flipTimer = 1.65 + Math.min(1.35, impactSpeed * 0.045);
    this.flipCooldown = 3.2;
    this.vy = 7.5 + impactSpeed * 0.42;
    const launch = 12 + impactSpeed * 0.6;
    this.vx = this.vx * 0.3 + outNx * launch;
    this.vz = this.vz * 0.3 + outNz * launch;
    this.speed = 0;
    this.yawRate = 0;
    this.steerAngle = 0;
    this.isDrifting = false;
    this.driftIntensity = 0;

    const spinSign = Math.random() > 0.5 ? 1 : -1;
    this.flipPitch = 0;
    this.flipRoll = 0;
    this.flipYaw = 0;
    this.flipPitchVel = spinSign * (5.5 + impactSpeed * 0.28);
    this.flipRollVel = -spinSign * (7.2 + impactSpeed * 0.34);
    this.flipYawVel = (Math.random() - 0.5) * (3.5 + impactSpeed * 0.12);
    return true;
  }

  endFlip(trackCollision) {
    this.isFlipping = false;
    this.flipTimer = 0;
    this.flipPitch = 0;
    this.flipRoll = 0;
    this.flipYaw = 0;
    this.flipPitchVel = 0;
    this.flipRollVel = 0;
    this.flipYawVel = 0;
    this.vy = 0;
    this.yawRate = 0;
    if (trackCollision) {
      this.resetToTrack(trackCollision);
    }
  }

  stepFlip(dt, trackCollision) {
    this.justFlipped = false;
    this.justCollided = false;
    this.collisionIntensity = 0;

    const groundY = trackCollision
      ? trackCollision.queryPoint(this.x, this.z, this.sampleIndex).surfaceY
      : 0;

    this.vy -= 24 * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.z += this.vz * dt;
    this.vx *= Math.max(0, 1 - 0.55 * dt);
    this.vz *= Math.max(0, 1 - 0.55 * dt);

    this.flipPitch += this.flipPitchVel * dt;
    this.flipRoll += this.flipRollVel * dt;
    this.flipYaw += this.flipYawVel * dt;
    this.yaw += this.flipYawVel * 0.35 * dt;

    if (trackCollision) {
      const post = trackCollision.queryPoint(this.x, this.z, this.sampleIndex);
      this.sampleIndex = post.sampleIndex;
      this.trackT = post.t;
    }

    if (this.y < groundY + 0.35 && this.vy < 0) {
      this.y = groundY + 0.35;
      this.vy *= -0.42;
      this.vx *= 0.62;
      this.vz *= 0.62;
      this.flipPitchVel *= 0.55;
      this.flipRollVel *= 0.55;
      this.flipYawVel *= 0.7;
      this.justCollided = true;
      this.collisionIntensity = Math.min(28, 8 + Math.abs(this.vy) * 2);
    }

    this.flipTimer -= dt;
    this.speed = Math.hypot(this.vx, this.vz) * 0.35;
    this.rpmNormalized = 0.12;

    const settled =
      this.y <= groundY + 0.45 &&
      Math.abs(this.vy) < 1.8 &&
      Math.hypot(this.vx, this.vz) < 4.5;

    if (this.flipTimer <= 0 || (settled && this.flipTimer < 1.05)) {
      this.endFlip(trackCollision);
    }
  }

  step(dt, input, trackCollision, weather = "clear", steeringAssist = true) {
    this.justFlipped = false;
    this.justCollided = false;
    this.collisionIntensity = 0;
    if (this.flipCooldown > 0) this.flipCooldown -= dt;

    if (this.isFlipping) {
      this.stepFlip(dt, trackCollision);
      return;
    }

    const throttle = Math.max(0, Math.min(1, input.throttle || 0));
    const brake = Math.max(0, Math.min(1, input.brake || 0));
    const steerInput = Math.max(-1, Math.min(1, input.steer || 0)); // +1 left, -1 right
    const handbrake = Boolean(input.handbrake);

    const query = trackCollision
      ? trackCollision.queryPoint(this.x, this.z, this.sampleIndex)
      : {
          sampleIndex: 0,
          t: 0,
          surfaceY: 0,
          centerPos: { x: this.x, y: 0, z: this.z },
          tangent: { x: 0, y: 0, z: -1 },
          right: { x: 1, y: 0, z: 0 },
          lateralOffset: 0,
          absLateral: 0,
          onRoad: true,
          hitBarrier: false,
          surfaceType: "asphalt"
        };

    this.sampleIndex = query.sampleIndex;
    this.trackT = query.t;

    let surfaceKey = query.surfaceType;
    if (query.onRoad && surfaceKey === "asphalt" && weather === "rain") {
      surfaceKey = "wet";
    }
    this.surfaceType = surfaceKey;
    const surf = SURFACE_MODIFIERS[surfaceKey] || SURFACE_MODIFIERS.asphalt;

    const fx = -Math.sin(this.yaw);
    const fz = -Math.cos(this.yaw);
    const rx = Math.cos(this.yaw);
    const rz = -Math.sin(this.yaw);

    const forwardVel = this.vx * fx + this.vz * fz;
    const lateralVel = this.vx * rx + this.vz * rz;

    const effectiveMax = this.topSpeed * surf.maxSpeedMult;
    const effectiveAccel = this.accelRate * surf.accelMult;
    const effectiveBrake = this.brakeRate * surf.brakeMult;

    // Acceleration / Braking / Reverse
    let nextForward = forwardVel;
    this.isBraking = false;

    if (throttle > 0.01) {
      const ratio = Math.max(0, Math.min(1, Math.abs(forwardVel) / effectiveMax));
      const torqueFactor = 1.15 - ratio * 0.65;
      nextForward += throttle * effectiveAccel * torqueFactor * dt;
    } else if (brake > 0.01) {
      if (forwardVel > 1.2) {
        this.isBraking = true;
        nextForward = Math.max(0, forwardVel - brake * effectiveBrake * dt);
      } else {
        this.isBraking = true;
        nextForward = Math.max(-this.reverseMax, forwardVel - brake * (effectiveAccel * 0.65) * dt);
      }
    } else {
      const drag = 6.5 * dt;
      if (Math.abs(nextForward) <= drag) nextForward = 0;
      else nextForward -= Math.sign(nextForward) * drag;
    }

    if (nextForward > effectiveMax) {
      nextForward -= (nextForward - effectiveMax) * Math.min(1, 5 * dt);
    }

    // Smooth steering: yaw rate blends toward the desired turn rate
    const speedFactor = Math.min(1, Math.abs(nextForward) / 7.2);
    const highSpeedStability = 1 - Math.min(0.22, (Math.abs(nextForward) / this.topSpeed) * 0.2);
    const reverseSign = nextForward >= -0.1 ? 1 : -1;

    this.isDrifting = handbrake && Math.abs(nextForward) > 12 && Math.abs(steerInput) > 0.15;
    const driftTurnMult = this.isDrifting ? 1.28 * (this.driftBonus * 0.85) : 1.0;

    const targetYawRate =
      steerInput * this.turnRate * speedFactor * highSpeedStability * driftTurnMult * reverseSign;

    // Critically-damped feel: quick but never snappy
    const yawBlend = 1 - Math.exp(-(this.isDrifting ? 16 : 11.5) * dt);
    this.yawRate += (targetYawRate - this.yawRate) * yawBlend;
    this.yaw += this.yawRate * dt;

    // Subtle kid-friendly steering assist on straightaways
    if (steeringAssist && !this.isDrifting && Math.abs(steerInput) < 0.05 && query.onRoad && nextForward > 8) {
      const targetYaw = Math.atan2(-query.tangent.x, -query.tangent.z);
      let diff = ((targetYaw - this.yaw + Math.PI) % (Math.PI * 2)) - Math.PI;
      if (diff < -Math.PI) diff += Math.PI * 2;
      if (Math.abs(diff) < 0.35) {
        this.yaw += diff * 0.65 * dt;
      }
    }

    // Visual front-wheel steer eases in for a polished look
    const steerVisualTarget = steerInput * 0.48;
    this.steerAngle += (steerVisualTarget - this.steerAngle) * (1 - Math.exp(-16 * dt));

    const nfx = -Math.sin(this.yaw);
    const nfz = -Math.cos(this.yaw);
    const nrx = Math.cos(this.yaw);
    const nrz = -Math.sin(this.yaw);

    const lateralDamping = this.isDrifting
      ? 2.8 * surf.grip
      : 10.5 * this.baseGrip * surf.grip;
    const dampedLateral = lateralVel * Math.max(0, 1 - Math.min(1, lateralDamping * dt));

    if (this.isDrifting) {
      nextForward *= 1 - 0.18 * dt;
      this.driftIntensity = Math.min(1, this.driftIntensity + 5 * dt);
    } else {
      this.driftIntensity = Math.max(0, this.driftIntensity - 6 * dt);
    }

    this.vx = nfx * nextForward + nrx * dampedLateral;
    this.vz = nfz * nextForward + nrz * dampedLateral;
    this.speed = nextForward;
    this.vy = 0;

    this.x += this.vx * dt;
    this.z += this.vz * dt;

    this.hitBarrier = false;
    if (trackCollision) {
      const post = trackCollision.queryPoint(this.x, this.z, this.sampleIndex);
      this.sampleIndex = post.sampleIndex;
      this.trackT = post.t;
      this.y += (post.surfaceY - this.y) * Math.min(1, 18 * dt);

      if (post.hitBarrier) {
        this.hitBarrier = true;
        const clampedLat = Math.sign(post.lateralOffset) * (trackCollision.barrierLimit - 0.3);
        this.x = post.centerPos.x + post.right.x * clampedLat;
        this.z = post.centerPos.z + post.right.z * clampedLat;

        const outDot = this.vx * post.right.x + this.vz * post.right.z;
        if (Math.sign(outDot) === Math.sign(post.lateralOffset)) {
          this.vx -= post.right.x * outDot * 1.25;
          this.vz -= post.right.z * outDot * 1.25;
        }
        this.vx *= 0.78;
        this.vz *= 0.78;
        this.speed *= 0.78;
      }
    }

    const targetPitch = throttle > 0 ? 0.032 : this.isBraking ? -0.045 : 0;
    const targetRoll = -steerInput * Math.min(1, Math.abs(nextForward) / 25) * 0.075;
    this.pitchLean += (targetPitch - this.pitchLean) * Math.min(1, 10 * dt);
    this.rollLean += (targetRoll - this.rollLean) * Math.min(1, 10 * dt);

    const speedRatio = Math.min(1, Math.abs(this.speed) / effectiveMax);
    const gearBand = (speedRatio * 3.6) % 1;
    this.rpmNormalized = 0.2 + gearBand * 0.65 + speedRatio * 0.15;
  }

  getDisplayKmh() {
    return Math.round(Math.abs(this.speed) * 3.6);
  }

  getGear() {
    if (this.speed < -0.5) return "R";
    const kmh = this.getDisplayKmh();
    if (kmh < 5) return "N";
    if (kmh < 45) return "1";
    if (kmh < 85) return "2";
    if (kmh < 130) return "3";
    if (kmh < 170) return "4";
    return "5";
  }

  resetToTrack(trackCollision) {
    const q = trackCollision.queryPoint(this.x, this.z, this.sampleIndex);
    this.x = q.centerPos.x;
    this.y = q.centerPos.y + 0.15;
    this.z = q.centerPos.z;
    this.yaw = Math.atan2(-q.tangent.x, -q.tangent.z);
    this.vx = 0;
    this.vz = 0;
    this.vy = 0;
    this.speed = 0;
    this.yawRate = 0;
    this.isFlipping = false;
    this.flipPitch = 0;
    this.flipRoll = 0;
    this.flipYaw = 0;
    this.flipPitchVel = 0;
    this.flipRollVel = 0;
    this.flipYawVel = 0;
    this.flipTimer = 0;
  }

  /**
   * Elastic bumper resolve. Hard impacts launch the impacted car into a dramatic flip-out.
   * @returns {{ hit: boolean, flipped: boolean, intensity: number, flipX: number, flipY: number, flipZ: number }}
   */
  static resolveCarCollision(a, b, { aIsPlayer = false, bIsPlayer = false } = {}) {
    const empty = { hit: false, flipped: false, intensity: 0, flipX: 0, flipY: 0, flipZ: 0 };
    if (a.isFlipping || b.isFlipping) return empty;

    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const dist = Math.hypot(dx, dz);
    const minDist = 2.45;
    if (dist <= 0.001 || dist >= minDist) return empty;

    const nx = dx / dist;
    const nz = dz / dist;
    const overlap = minDist - dist;

    const totalMass = a.mass + b.mass;
    a.x -= nx * overlap * (b.mass / totalMass);
    a.z -= nz * overlap * (b.mass / totalMass);
    b.x += nx * overlap * (a.mass / totalMass);
    b.z += nz * overlap * (b.mass / totalMass);

    const rvx = b.vx - a.vx;
    const rvz = b.vz - a.vz;
    const relNormal = rvx * nx + rvz * nz;
    const impactSpeed = relNormal < 0 ? -relNormal : 0;

    a.justCollided = true;
    b.justCollided = true;
    a.collisionIntensity = impactSpeed;
    b.collisionIntensity = impactSpeed;

    // Decide hitter/victim from pre-impulse approach along the contact normal
    const aAlong = a.vx * nx + a.vz * nz;
    const bAlong = b.vx * nx + b.vz * nz;
    const aIsHitter = aAlong - bAlong > 0;

    if (relNormal < 0) {
      const restitution = 0.38;
      const impulse = (-(1 + restitution) * relNormal) / (1 / a.mass + 1 / b.mass);
      a.vx -= (impulse / a.mass) * nx;
      a.vz -= (impulse / a.mass) * nz;
      b.vx += (impulse / b.mass) * nx;
      b.vz += (impulse / b.mass) * nz;
    }

    let flipped = false;
    let flipX = 0;
    let flipY = 0;
    let flipZ = 0;

    if (impactSpeed >= FLIP_IMPACT_SPEED) {
      const victim = aIsHitter ? b : a;
      const victimIsPlayer = victim === a ? aIsPlayer : bIsPlayer;
      const threshold = victimIsPlayer ? PLAYER_FLIP_IMPACT_SPEED : FLIP_IMPACT_SPEED;

      if (impactSpeed >= threshold) {
        const outNx = victim === b ? nx : -nx;
        const outNz = victim === b ? nz : -nz;
        // Bias launch toward road shoulder for spectacle
        const sideDot = outNx * Math.cos(victim.yaw) + outNz * -Math.sin(victim.yaw);
        const lateralBias = Math.sign(sideDot) || 1;
        const launchNx = outNx * 0.75 + Math.cos(victim.yaw) * lateralBias * 0.55;
        const launchNz = outNz * 0.75 + -Math.sin(victim.yaw) * lateralBias * 0.55;
        const len = Math.hypot(launchNx, launchNz) || 1;
        flipped = victim.beginFlip(launchNx / len, launchNz / len, impactSpeed);
        if (flipped) {
          flipX = victim.x;
          flipY = victim.y + 0.6;
          flipZ = victim.z;
        }
      }
    }

    return {
      hit: true,
      flipped,
      intensity: impactSpeed,
      flipX,
      flipY,
      flipZ
    };
  }
}
