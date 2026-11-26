/**
 * Peaceful Day / Night Sky Cycle:
 * - Sun & Moon orbit
 * - Smooth sky & fog color interpolation
 * - Gentle twinkling starfield at night (non-scary, cozy twilight)
 */

import * as THREE from "three";

const DAY_CYCLE_SECONDS = 240; // 4 minutes per full day-night cycle

const SKY_DAY = new THREE.Color(0x87cefa);
const SKY_SUNSET = new THREE.Color(0xfba979);
const SKY_NIGHT = new THREE.Color(0x162447);

const FOG_DAY = new THREE.Color(0xbce6ff);
const FOG_SUNSET = new THREE.Color(0xf8c39b);
const FOG_NIGHT = new THREE.Color(0x1b2b52);

export class SkySystem {
  constructor({ scene, initialTime = 0.28, cycleEnabled = true, graphicsQuality = "medium" }) {
    this.scene = scene;
    this.timeOfDay = initialTime; // 0.0 midnight, 0.25 sunrise, 0.5 noon, 0.75 sunset
    this.cycleEnabled = cycleEnabled;

    this.hemiLight = new THREE.HemisphereLight(0xdff4ff, 0x5c7246, 0.85);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff8e6, 1.05);
    this.sunLight.castShadow = graphicsQuality === "high";
    if (this.sunLight.castShadow) {
      this.sunLight.shadow.mapSize.set(1024, 1024);
      this.sunLight.shadow.camera.near = 10;
      this.sunLight.shadow.camera.far = 160;
      const d = 48;
      this.sunLight.shadow.camera.left = -d;
      this.sunLight.shadow.camera.right = d;
      this.sunLight.shadow.camera.top = d;
      this.sunLight.shadow.camera.bottom = -d;
    }
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Sun & Moon meshes
    this.sunMesh = new THREE.Mesh(
      new THREE.BoxGeometry(10, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xffe066, fog: false })
    );
    this.scene.add(this.sunMesh);

    this.moonMesh = new THREE.Mesh(
      new THREE.BoxGeometry(7, 7, 7),
      new THREE.MeshBasicMaterial({ color: 0xe2e8f0, fog: false })
    );
    this.scene.add(this.moonMesh);

    // Starfield dome
    const starPositions = [];
    for (let i = 0; i < 360; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 0.88 + 0.12);
      const r = 130;
      starPositions.push(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.Float32BufferAttribute(starPositions, 3));
    this.starMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 1.5,
      transparent: true,
      opacity: 0,
      fog: false
    });
    this.stars = new THREE.Points(starGeo, this.starMaterial);
    this.scene.add(this.stars);

    this._skyColor = new THREE.Color();
    this._fogColor = new THREE.Color();

    this.update(0, new THREE.Vector3(8, 30, 8));
  }

  setCycleEnabled(enabled) {
    this.cycleEnabled = enabled;
    if (!enabled) {
      // Cozy permanent daytime
      this.timeOfDay = 0.42;
    }
  }

  getPhaseLabel() {
    if (!this.cycleEnabled) return "Permanent Day";
    const t = this.timeOfDay;
    if (t >= 0.22 && t < 0.34) return "Morning";
    if (t >= 0.34 && t < 0.68) return "Daytime";
    if (t >= 0.68 && t < 0.8) return "Sunset";
    return "Starry Night";
  }

  update(dt, playerPos) {
    if (this.cycleEnabled) {
      this.timeOfDay = (this.timeOfDay + dt / DAY_CYCLE_SECONDS) % 1.0;
    }

    const angle = (this.timeOfDay - 0.25) * Math.PI * 2;
    const orbitR = 110;
    const sunX = Math.cos(angle) * orbitR;
    const sunY = Math.sin(angle) * orbitR;
    const sunZ = -28;

    this.sunMesh.position.set(playerPos.x + sunX, playerPos.y + sunY, playerPos.z + sunZ);
    this.moonMesh.position.set(playerPos.x - sunX, playerPos.y - sunY, playerPos.z - sunZ);
    this.stars.position.set(playerPos.x, playerPos.y * 0.5, playerPos.z);

    // Sun height factor: -1 (midnight) to +1 (noon)
    const elevation = Math.sin(angle);

    if (elevation >= 0.18) {
      // Day
      this._skyColor.copy(SKY_DAY);
      this._fogColor.copy(FOG_DAY);
    } else if (elevation > -0.18) {
      // Dawn / Sunset blend
      const t = (elevation + 0.18) / 0.36;
      if (t > 0.5) {
        const k = (t - 0.5) * 2;
        this._skyColor.copy(SKY_SUNSET).lerp(SKY_DAY, k);
        this._fogColor.copy(FOG_SUNSET).lerp(FOG_DAY, k);
      } else {
        const k = t * 2;
        this._skyColor.copy(SKY_NIGHT).lerp(SKY_SUNSET, k);
        this._fogColor.copy(FOG_NIGHT).lerp(FOG_SUNSET, k);
      }
    } else {
      // Peaceful starry night (bright enough to see comfortably!)
      this._skyColor.copy(SKY_NIGHT);
      this._fogColor.copy(FOG_NIGHT);
    }

    this.scene.background = this._skyColor;
    if (this.scene.fog) {
      this.scene.fog.color.copy(this._fogColor);
    }

    const dayLight = Math.max(0, Math.min(1, (elevation + 0.2) / 0.6));
    // Keep minimum cozy ambient light at night so children can always build safely
    this.hemiLight.intensity = 0.38 + dayLight * 0.55;
    this.sunLight.intensity = 0.18 + dayLight * 0.95;

    if (elevation > -0.1) {
      this.sunLight.position.set(playerPos.x + sunX * 0.5, playerPos.y + Math.max(15, sunY * 0.5), playerPos.z + sunZ * 0.5);
    } else {
      this.sunLight.position.set(playerPos.x - sunX * 0.5, playerPos.y + 40, playerPos.z - sunZ * 0.5);
    }
    this.sunLight.target.position.copy(playerPos);

    this.starMaterial.opacity = Math.max(0, Math.min(0.95, (-elevation - 0.05) * 2.2));
    this.sunMesh.visible = elevation > -0.2;
    this.moonMesh.visible = elevation < 0.2;
  }

  dispose() {
    this.sunMesh.geometry.dispose();
    this.sunMesh.material.dispose();
    this.moonMesh.geometry.dispose();
    this.moonMesh.material.dispose();
    this.stars.geometry.dispose();
    this.starMaterial.dispose();
  }
}
