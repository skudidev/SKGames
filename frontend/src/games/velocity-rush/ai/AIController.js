/**
 * Manages the full field of AI Opponent Racers & their 3D VehicleControllers.
 */

import { VehicleFactory } from "../vehicles/VehicleFactory.js";
import { getVehicleSpec } from "../vehicles/VehicleRegistry.js";
import { VehiclePhysics } from "../vehicles/VehiclePhysics.js";
import { VehicleController } from "../vehicles/VehicleController.js";
import { AI_ROSTER } from "./AIPersonality.js";
import { AIDriver } from "./AIDriver.js";

export class AIController {
  constructor({ scene, count, difficulty, trackSpec, startingSlots, spline }) {
    this.scene = scene;
    this.drivers = [];
    this.controllers = [];

    for (let i = 0; i < count; i++) {
      const profile = AI_ROSTER[i % AI_ROSTER.length];
      const slot = startingSlots[i];
      const spec = getVehicleSpec(profile.carId);
      const physics = new VehiclePhysics({
        vehicleSpec: spec,
        x: slot.x,
        y: slot.y,
        z: slot.z,
        yaw: slot.yaw
      });
      physics.sampleIndex = slot.sampleIndex;
      physics.trackT = slot.t;

      const model = VehicleFactory.create(profile.carId, {
        paint_color: profile.color,
        finish: "metallic",
        stripe_style: i % 2 === 0 ? "twin" : "side-flash",
        stripe_color: "#ffffff"
      });
      this.scene.add(model.root);

      const controller = new VehicleController({ physics, model });
      const driver = new AIDriver({
        id: `ai_${i}`,
        name: profile.name,
        physics,
        personalityId: profile.personality,
        difficulty,
        preferredLane: ((i % 3) - 1) * 2.4
      });

      this.drivers.push(driver);
      this.controllers.push(controller);
    }
    void trackSpec;
    void spline;
  }

  updatePhysics(dt, spline, trackCollision, weather, allRacers) {
    for (const driver of this.drivers) {
      if (driver.physics.isFlipping) {
        driver.physics.step(dt, { throttle: 0, brake: 0, steer: 0, handbrake: false }, trackCollision, weather, false);
        continue;
      }
      const input = driver.computeInput(dt, spline, trackCollision, allRacers);
      driver.physics.step(dt, input, trackCollision, weather, false);
    }
  }

  syncVisuals(dt) {
    for (const ctrl of this.controllers) {
      ctrl.syncVisual(dt);
    }
  }

  dispose() {
    for (const ctrl of this.controllers) {
      this.scene.remove(ctrl.model.root);
      ctrl.dispose();
    }
    this.controllers = [];
    this.drivers = [];
  }
}
