/**
 * Individual AI Racer Driver combining Personality, Difficulty, Navigation, Overtaking & Stuck Recovery.
 * Pure JS module (safe for Node tests).
 */

import { AI_PERSONALITIES } from "./AIPersonality.js";
import { getDifficultyConfig } from "./AIDifficulty.js";
import { computeAINavigationTarget } from "./AINavigation.js";
import { computeOvertakeLaneOffset } from "./AIOvertaking.js";

export class AIDriver {
  constructor({ id, name, physics, personalityId = "balanced", difficulty = "normal", preferredLane = 0 }) {
    this.id = id;
    this.name = name;
    this.physics = physics;
    this.personality = AI_PERSONALITIES[personalityId] || AI_PERSONALITIES.balanced;
    this.difficulty = getDifficultyConfig(difficulty);
    this.preferredLane = preferredLane;
    this.currentLane = preferredLane;
    this.stuckTimer = 0;
    this.recoverTimer = 0;
  }

  computeInput(dt, spline, trackCollision, allRacers) {
    // Stuck recovery if pinned at very low speed
    if (this.physics.speed < 2.5) {
      this.stuckTimer += dt;
    } else {
      this.stuckTimer = 0;
    }

    if (this.stuckTimer > 2.8) {
      this.stuckTimer = 0;
      this.physics.resetToTrack(trackCollision);
      return { throttle: 0.7, brake: 0, steer: 0, handbrake: false };
    }

    const desiredLane = computeOvertakeLaneOffset({
      selfRacer: this,
      allRacers,
      trackWidth: trackCollision.trackSpec.trackWidth,
      preferredLane: this.preferredLane,
      aggression: this.personality.overtakeAggression * this.difficulty.overtakeRate
    });
    this.currentLane += (desiredLane - this.currentLane) * Math.min(1, 3.5 * dt);

    const nav = computeAINavigationTarget({
      physics: this.physics,
      spline,
      laneOffset: this.currentLane,
      lookAheadSamples: 10 + this.difficulty.lookAheadBonus
    });

    // Smooth steering normalized to [-1, 1]
    const steer = Math.max(-1, Math.min(1, nav.angleError * 1.9));

    // Corner braking logic
    const safeCornerSpeed = Math.max(
      17,
      this.physics.topSpeed *
        this.difficulty.throttleCap *
        this.personality.speedFactor *
        (1 - nav.curvature * 0.55 * this.personality.cornerBrakeBias / this.difficulty.corneringScale)
    );

    let throttle = this.difficulty.throttleCap * this.personality.speedFactor;
    let brake = 0;

    if (this.physics.speed > safeCornerSpeed + 3) {
      throttle = 0;
      brake = Math.min(0.85, (this.physics.speed - safeCornerSpeed) * 0.08);
    } else if (Math.abs(nav.angleError) > 0.7 && this.physics.speed > 20) {
      throttle = 0.25;
      brake = 0.35;
    }

    return {
      throttle: Math.max(0, Math.min(1, throttle)),
      brake,
      steer,
      handbrake: Math.abs(nav.angleError) > 0.85 && this.physics.speed > 24
    };
  }
}
