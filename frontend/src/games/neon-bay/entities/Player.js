/**
 * Third-person runner character for Neon Bay.
 */
import * as THREE from "three";
import { collideCity } from "../world/City.js";

export class Player {
  constructor(scene) {
    this.group = new THREE.Group();
    this.group.position.set(0, 0, 8);
    this.yaw = 0;
    this.speed = 0;
    this.vy = 0;
    this.onGround = true;
    this.inVehicle = null;

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      roughness: 0.45,
      metalness: 0.2,
      emissive: 0x7c2d12,
      emissiveIntensity: 0.25,
    });
    const accent = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      emissive: 0x0369a1,
      emissiveIntensity: 0.4,
      roughness: 0.4,
    });
    const dark = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });

    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.35, 0.55, 4, 8), bodyMat);
    torso.position.y = 1.15;
    torso.castShadow = true;
    this.group.add(torso);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 12), accent);
    head.position.y = 1.85;
    this.group.add(head);

    const visor = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.12, 0.1),
      new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x22d3ee,
        emissiveIntensity: 1.2,
      })
    );
    visor.position.set(0, 1.88, 0.22);
    this.group.add(visor);

    this.legL = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.35, 3, 6), dark);
    this.legR = this.legL.clone();
    this.legL.position.set(-0.15, 0.45, 0);
    this.legR.position.set(0.15, 0.45, 0);
    this.group.add(this.legL, this.legR);

    this.armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.28, 3, 6), bodyMat);
    this.armR = this.armL.clone();
    this.armL.position.set(-0.48, 1.2, 0);
    this.armR.position.set(0.48, 1.2, 0);
    this.group.add(this.armL, this.armR);

    scene.add(this.group);
    this._bob = 0;
  }

  get position() {
    return this.group.position;
  }

  setVisible(v) {
    this.group.visible = v;
  }

  update(dt, input, buildings, camForward) {
    if (this.inVehicle) {
      this.group.visible = false;
      return;
    }
    this.group.visible = true;

    const forward = new THREE.Vector3(camForward.x, 0, camForward.z).normalize();
    const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();

    const wish = new THREE.Vector3()
      .addScaledVector(forward, -input.moveZ)
      .addScaledVector(right, input.moveX);
    if (wish.lengthSq() > 0.001) {
      wish.normalize();
      this.yaw = Math.atan2(wish.x, wish.z);
      this.speed = THREE.MathUtils.lerp(this.speed, input.boost ? 11.5 : 7.2, 1 - Math.exp(-10 * dt));
    } else {
      this.speed = THREE.MathUtils.lerp(this.speed, 0, 1 - Math.exp(-12 * dt));
    }

    if (input.jump && this.onGround) {
      this.vy = 7.5;
      this.onGround = false;
    }
    this.vy -= 22 * dt;
    this.group.position.y += this.vy * dt;
    if (this.group.position.y <= 0) {
      this.group.position.y = 0;
      this.vy = 0;
      this.onGround = true;
    }

    if (this.speed > 0.05) {
      const nx = this.group.position.x + Math.sin(this.yaw) * this.speed * dt;
      const nz = this.group.position.z + Math.cos(this.yaw) * this.speed * dt;
      const c = collideCity(buildings, nx, nz, 0.55);
      this.group.position.x = c.x;
      this.group.position.z = c.z;
      this._bob += dt * this.speed * 2.2;
      this.legL.rotation.x = Math.sin(this._bob) * 0.7;
      this.legR.rotation.x = Math.sin(this._bob + Math.PI) * 0.7;
      this.armL.rotation.x = Math.sin(this._bob + Math.PI) * 0.5;
      this.armR.rotation.x = Math.sin(this._bob) * 0.5;
    } else {
      this.legL.rotation.x = THREE.MathUtils.lerp(this.legL.rotation.x, 0, 0.2);
      this.legR.rotation.x = THREE.MathUtils.lerp(this.legR.rotation.x, 0, 0.2);
    }

    this.group.rotation.y = this.yaw;
  }
}
