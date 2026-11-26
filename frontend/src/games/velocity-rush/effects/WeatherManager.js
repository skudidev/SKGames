/**
 * Procedural Weather Particle Manager (Rain streaks & Snowfall).
 */

import * as THREE from "three";

export class WeatherManager {
  constructor({ scene, weather = "clear", graphicsQuality = "medium" }) {
    this.scene = scene;
    this.weather = weather;
    this.points = null;

    if (weather !== "rain" && weather !== "snow") return;

    const count =
      graphicsQuality === "low" ? 260 : graphicsQuality === "medium" ? 520 : 850;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 90;
      positions[i * 3 + 1] = Math.random() * 36;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 90;
    }

    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    this.mat = new THREE.PointsMaterial({
      color: weather === "snow" ? 0xffffff : 0xbae6fd,
      size: weather === "snow" ? 0.42 : 0.24,
      transparent: true,
      opacity: weather === "snow" ? 0.88 : 0.62
    });
    this.points = new THREE.Points(this.geo, this.mat);
    this.scene.add(this.points);
  }

  update(dt, centerPos) {
    if (!this.points || !centerPos) return;
    this.points.position.set(centerPos.x, centerPos.y, centerPos.z);

    const posAttr = this.geo.attributes.position;
    const fallSpeed = this.weather === "snow" ? 7.5 : 32.0;
    const drift = this.weather === "snow" ? 2.2 : 0.8;

    for (let i = 0; i < posAttr.count; i++) {
      let y = posAttr.getY(i) - fallSpeed * dt;
      let x = posAttr.getX(i) + Math.sin(y * 0.3 + i) * drift * dt;
      if (y < -2) y = 34;
      posAttr.setXY(i, x, y);
    }
    posAttr.needsUpdate = true;
  }

  dispose() {
    if (this.points) {
      this.scene.remove(this.points);
      this.geo.dispose();
      this.mat.dispose();
      this.points = null;
    }
  }
}
