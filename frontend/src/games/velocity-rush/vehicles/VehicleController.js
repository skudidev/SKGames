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
    this.model.root.rotation.y = p.yaw;
    this.model.setSteeringAngle(p.steerAngle);
    this.model.spinWheels((p.speed * dt) / Math.max(0.25, p.spec.blueprint.wheelRadius));
    this.model.setSuspensionLean({ pitch: p.pitchLean, roll: p.rollLean });
    this.model.setBraking(p.isBraking);
  }

  dispose() {
    this.model.dispose();
  }
}
