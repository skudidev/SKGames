/**
 * 3D Vehicle Showroom Stage used by Main Menu & Car Garage.
 * Includes a procedural PMREM studio environment map for crisp automotive clearcoat reflections.
 */

import * as THREE from "three";
import { VehicleFactory } from "../vehicles/VehicleFactory.js";
import { createProceduralEnvMap } from "../effects/EnvironmentMap.js";

function createShowroomFloorTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "rgba(56, 189, 248, 0.14)";
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, 254, 254);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(18, 18);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class ShowroomStage {
  constructor({ engine, canvas }) {
    this.engine = engine;
    this.canvas = canvas;
    this.scene = engine.scene;
    this.camera = engine.camera;

    this.disposables = [];
    this.carModel = null;

    this.orbitYaw = Math.PI + 0.55;
    this.orbitPitch = 0.22;
    this.orbitDistance = 5.8;
    this.autoRotate = true;
    this.isDragging = false;
    this.lastMouse = { x: 0, y: 0 };

    this._onPointerDown = (e) => {
      if (e.target !== this.canvas) return;
      this.isDragging = true;
      this.autoRotate = false;
      this.lastMouse = { x: e.clientX, y: e.clientY };
    };
    this._onPointerMove = (e) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.lastMouse.x;
      const dy = e.clientY - this.lastMouse.y;
      this.lastMouse = { x: e.clientX, y: e.clientY };
      this.orbitYaw -= dx * 0.008;
      this.orbitPitch = Math.max(0.08, Math.min(0.95, this.orbitPitch + dy * 0.006));
    };
    this._onPointerUp = () => {
      this.isDragging = false;
    };
    this._onWheel = (e) => {
      if (e.target !== this.canvas) return;
      this.orbitDistance = Math.max(4.0, Math.min(9.5, this.orbitDistance + e.deltaY * 0.004));
    };

    this._pinchDist = null;
    this._onTouchStart = (e) => {
      if (e.target === this.canvas && e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        this._pinchDist = Math.hypot(dx, dy);
      }
    };
    this._onTouchMove = (e) => {
      if (e.touches.length === 2 && this._pinchDist !== null) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const nextDist = Math.hypot(dx, dy);
        const delta = this._pinchDist - nextDist;
        this._pinchDist = nextDist;
        this.orbitDistance = Math.max(4.0, Math.min(9.5, this.orbitDistance + delta * 0.02));
      }
    };
    this._onTouchEnd = () => {
      this._pinchDist = null;
    };

    window.addEventListener("pointerdown", this._onPointerDown);
    window.addEventListener("pointermove", this._onPointerMove);
    window.addEventListener("pointerup", this._onPointerUp);
    window.addEventListener("wheel", this._onWheel, { passive: true });
    window.addEventListener("touchstart", this._onTouchStart, { passive: true });
    window.addEventListener("touchmove", this._onTouchMove, { passive: true });
    window.addEventListener("touchend", this._onTouchEnd, { passive: true });
  }

  mount(carId, customization, { autoRotate = true, offsetX = 0 } = {}) {
    this.engine.clearScene();
    this.autoRotate = autoRotate;
    this.offsetX = offsetX;

    this.scene.background = new THREE.Color(0x0b152b);
    this.scene.fog = new THREE.FogExp2(0x0b152b, 0.018);

    // Bake realistic studio reflections into scene.environment
    this.engine.setEnvironmentMap(createProceduralEnvMap(this.engine.renderer, "showroom"));

    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 1.0);
    const key = new THREE.DirectionalLight(0xffffff, 1.85);
    key.position.set(6, 10, 7);
    key.castShadow = this.engine.graphicsQuality === "high";
    const fill = new THREE.DirectionalLight(0x7dd3fc, 0.95);
    fill.position.set(-7, 5, -5);
    const rim = new THREE.DirectionalLight(0xfef3c7, 0.85);
    rim.position.set(0, 6, -9);
    this.scene.add(hemi, key, fill, rim);

    // Overhead Softbox Studio Light Panel
    const softboxGeo = new THREE.PlaneGeometry(7, 3.2);
    softboxGeo.rotateX(Math.PI / 2);
    const softboxMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, side: THREE.DoubleSide });
    const softbox = new THREE.Mesh(softboxGeo, softboxMat);
    softbox.position.set(0, 4.8, 0);
    this.scene.add(softbox);

    // Sleek Turntable Platform
    const platGeo = new THREE.CylinderGeometry(3.4, 3.85, 0.34, 56);
    const platMat = new THREE.MeshStandardMaterial({
      color: 0x16223b,
      metalness: 0.78,
      roughness: 0.16
    });
    const platform = new THREE.Mesh(platGeo, platMat);
    platform.position.y = -0.17;
    platform.receiveShadow = true;
    this.scene.add(platform);

    const ringGeo = new THREE.TorusGeometry(3.46, 0.048, 10, 64);
    ringGeo.rotateX(Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.y = 0.01;
    this.scene.add(ring);

    const floorTex = createShowroomFloorTexture();
    const floorGeo = new THREE.CircleGeometry(42, 48);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      metalness: 0.55,
      roughness: 0.3
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = -0.34;
    floor.receiveShadow = true;
    this.scene.add(floor);

    this.disposables.push(
      softboxGeo,
      softboxMat,
      platGeo,
      platMat,
      ringGeo,
      ringMat,
      floorTex,
      floorGeo,
      floorMat
    );

    this.setCar(carId, customization);
    this.camera.fov = 46;
    this.camera.updateProjectionMatrix();

    this.engine.startLoop((dt) => {
      if (this.autoRotate) {
        this.orbitYaw += dt * 0.34;
      }
      const cx = Math.sin(this.orbitYaw) * Math.cos(this.orbitPitch) * this.orbitDistance;
      const cy = Math.sin(this.orbitPitch) * this.orbitDistance + 0.55;
      const cz = Math.cos(this.orbitYaw) * Math.cos(this.orbitPitch) * this.orbitDistance;
      this.camera.position.set(cx + (this.offsetX || 0), cy, cz);
      this.camera.lookAt(this.offsetX || 0, 0.65, 0);
    });
  }

  setCar(carId, customization) {
    if (this.carModel) {
      this.scene.remove(this.carModel.root);
      this.carModel.dispose();
      this.carModel = null;
    }
    this.carModel = VehicleFactory.create(carId, customization);
    this.scene.add(this.carModel.root);
  }

  setOrbitView(yaw, pitch, dist = 5.8) {
    this.autoRotate = false;
    this.orbitYaw = yaw;
    this.orbitPitch = pitch;
    this.orbitDistance = dist;
  }

  dispose() {
    window.removeEventListener("pointerdown", this._onPointerDown);
    window.removeEventListener("pointermove", this._onPointerMove);
    window.removeEventListener("pointerup", this._onPointerUp);
    window.removeEventListener("wheel", this._onWheel);
    window.removeEventListener("touchstart", this._onTouchStart);
    window.removeEventListener("touchmove", this._onTouchMove);
    window.removeEventListener("touchend", this._onTouchEnd);
    if (this.carModel) {
      this.carModel.dispose();
      this.carModel = null;
    }
    for (const d of this.disposables) d.dispose();
    this.disposables = [];
  }
}
