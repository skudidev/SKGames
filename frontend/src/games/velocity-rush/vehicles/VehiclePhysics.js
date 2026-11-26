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

export class VehiclePhysics {
  constructor({ vehicleSpec, x = 0, y = 0, z = 0, yaw = 0 }) {
    this.spec = vehicleSpec;
    this.x = x;
    this.y = y;
    this.z = z;
    this.yaw = yaw;

    this.vx = 0;
    this.vz = 0;
    this.speed = 0; // Signed forward speed (m/s)
    this.steerAngle = 0;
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

    // Derive physical parameters from 1..10 stats
    const s = vehicleSpec.stats;
    this.topSpeed = 34 + s.maxSpeed * 2.4; // 36.4 .. 58 m/s (~131 .. 209 km/h arcade)
    this.accelRate = 14 + s.acceleration * 1.9; // m/s^2
    this.brakeRate = 24 + s.braking * 2.2;
    this.reverseMax = 15;
    this.turnRate = 1.65 + s.steering * 0.13; // rad/s
    this.baseGrip = 0.78 + s.grip * 0.032;
    this.driftBonus = 0.65 + s.drift * 0.05;
    this.mass = 0.85 + s.weight * 0.06;
  }

  step(dt, input, trackCollision, weather = "clear", steeringAssist = true) {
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
      // Strong arcade torque curve at low speed tapering cleanly near topSpeed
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
      // Gentle rolling drag
      const drag = 6.5 * dt;
      if (Math.abs(nextForward) <= drag) nextForward = 0;
      else nextForward -= Math.sign(nextForward) * drag;
    }

    if (nextForward > effectiveMax) {
      nextForward -= (nextForward - effectiveMax) * Math.min(1, 5 * dt);
    }

    // Steering & Drifting
    const speedFactor = Math.min(1, Math.abs(nextForward) / 8.0);
    const highSpeedStability = 1 - Math.min(0.28, (Math.abs(nextForward) / this.topSpeed) * 0.25);
    const reverseSign = nextForward >= -0.1 ? 1 : -1;

    this.isDrifting = handbrake && Math.abs(nextForward) > 12 && Math.abs(steerInput) > 0.15;
    const driftTurnMult = this.isDrifting ? 1.28 * (this.driftBonus * 0.85) : 1.0;

    let yawDelta = steerInput * this.turnRate * speedFactor * highSpeedStability * driftTurnMult * reverseSign * dt;

    // Subtle kid-friendly steering assist gently keeps heading aligned near straightaways when not drifting
    if (steeringAssist && !this.isDrifting && Math.abs(steerInput) < 0.05 && query.onRoad && nextForward > 8) {
      const targetYaw = Math.atan2(-query.tangent.x, -query.tangent.z);
      let diff = ((targetYaw - this.yaw + Math.PI) % (Math.PI * 2)) - Math.PI;
      if (diff < -Math.PI) diff += Math.PI * 2;
      if (Math.abs(diff) < 0.35) {
        yawDelta += diff * 0.65 * dt;
      }
    }

    this.yaw += yawDelta;
    this.steerAngle += (steerInput * 0.42 - this.steerAngle) * Math.min(1, 14 * dt);

    // Recompute forward/right after yaw rotation and damp lateral velocity based on grip/drift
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

    // Integrate position
    this.x += this.vx * dt;
    this.z += this.vz * dt;

    // Barrier containment (soft elastic bounce back onto shoulder without getting stuck)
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

        // Reflect outward velocity gently and scrub 22% speed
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

    // Suspension pitch & roll animations
    const targetPitch = throttle > 0 ? 0.032 : this.isBraking ? -0.045 : 0;
    const targetRoll = -steerInput * Math.min(1, Math.abs(nextForward) / 25) * 0.06;
    this.pitchLean += (targetPitch - this.pitchLean) * Math.min(1, 10 * dt);
    this.rollLean += (targetRoll - this.rollLean) * Math.min(1, 10 * dt);

    // Simulated 4-gear RPM for HUD & EngineAudio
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
    this.speed = 0;
  }

  static resolveCarCollision(a, b) {
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const dist = Math.hypot(dx, dz);
    const minDist = 2.45;
    if (dist <= 0.001 || dist >= minDist) return false;

    const nx = dx / dist;
    const nz = dz / dist;
    const overlap = minDist - dist;

    const totalMass = a.mass + b.mass;
    a.x -= nx * overlap * (b.mass / totalMass);
    a.z -= nz * overlap * (b.mass / totalMass);
    b.x += nx * overlap * (a.mass / totalMass);
    b.z += nz * overlap * (a.mass / totalMass);

    const rvx = b.vx - a.vx;
    const rvz = b.vz - a.vz;
    const relNormal = rvx * nx + rvz * nz;
    if (relNormal < 0) {
      const restitution = 0.35;
      const impulse = (-(1 + restitution) * relNormal) / (1 / a.mass + 1 / b.mass);
      a.vx -= (impulse / a.mass) * nx;
      a.vz -= (impulse / a.mass) * nz;
      b.vx += (impulse / b.mass) * nx;
      b.vz += (impulse / b.mass) * nz;
    }
    return true;
  }
}
