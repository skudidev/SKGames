/**
 * Bridges VehiclePhysics state to the 3D Procedural VehicleModel.
 */

export class VehicleController {
  constructor({ physics, model }) {
    this.physics = physics;
    this.model = model;
    this.syncVisual(0);
  }

  syncVisual(dt) {
    const p = this.physics;
    this.model.root.position.set(p.x, p.y, p.z);

    if (p.isFlipping) {
      this.model.root.rotation.set(p.flipPitch, p.yaw + p.flipYaw, p.flipRoll);
      this.model.setSteeringAngle(0);
      this.model.setSuspensionLean({ pitch: 0, roll: 0 });
      this.model.setBraking(false);
      // Keep wheels spinning wildly during the tumble
      this.model.spinWheels((18 + Math.abs(p.flipPitchVel) * 2) * dt);
      return;
    }

    this.model.root.rotation.set(0, p.yaw, 0);
    this.model.setSteeringAngle(p.steerAngle);
    this.model.spinWheels((p.speed * dt) / Math.max(0.25, p.spec.blueprint.wheelRadius));
    this.model.setSuspensionLean({ pitch: p.pitchLean, roll: p.rollLean });
    this.model.setBraking(p.isBraking);
  }

  dispose() {
    this.model.dispose();
  }
}
