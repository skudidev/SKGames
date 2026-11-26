/**
 * Dynamic Lighting, Procedural Sky Dome (Gradient + Sun/Moon + Clouds + Stars),
 * and PMREM Environment Reflections for Realistic PBR Cars & Water.
 */

import * as THREE from "three";
import { createProceduralEnvMap } from "./EnvironmentMap.js";

const TIME_PRESETS = {
  morning: {
    skyTop: "#1d7ed6",
    skyMid: "#7ec8f8",
    skyHorizon: "#fef3c7",
    fog: 0xdbeafe,
    sunPos: [140, 72, -110],
    sunColor: 0xfff5d6,
    sunIntensity: 1.55,
    hemiSky: 0xe0f2fe,
    hemiGround: 0x4b5563,
    hemiIntensity: 0.95,
    stars: false
  },
  afternoon: {
    skyTop: "#0369a1",
    skyMid: "#38bdf8",
    skyHorizon: "#e0f2fe",
    fog: 0xcfe8ff,
    sunPos: [85, 140, 65],
    sunColor: 0xffffff,
    sunIntensity: 1.7,
    hemiSky: 0xe0f2fe,
    hemiGround: 0x475563,
    hemiIntensity: 1.0,
    stars: false
  },
  sunset: {
    skyTop: "#1e1b4b",
    skyMid: "#be4b63",
    skyHorizon: "#fdba74",
    fog: 0xfca572,
    sunPos: [-150, 36, -120],
    sunColor: 0xffb36b,
    sunIntensity: 1.45,
    hemiSky: 0xfde68a,
    hemiGround: 0x312e81,
    hemiIntensity: 0.86,
    stars: false
  },
  night: {
    skyTop: "#050914",
    skyMid: "#0f172a",
    skyHorizon: "#1e3a5f",
    fog: 0x111c36,
    sunPos: [95, 110, -80],
    sunColor: 0x93c5fd,
    sunIntensity: 0.9,
    hemiSky: 0x38bdf8,
    hemiGround: 0x090d1a,
    hemiIntensity: 0.7,
    stars: true
  }
};

function createSkyTexture(preset, weather) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0.0, preset.skyTop);
  g.addColorStop(0.45, preset.skyMid);
  g.addColorStop(0.68, preset.skyHorizon);
  g.addColorStop(1.0, preset.skyHorizon);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 256);

  // Night stars
  if (preset.stars) {
    for (let i = 0; i < 240; i++) {
      const sx = ((i * 7919) % 512);
      const sy = ((i * 3571) % 135);
      const alpha = 0.3 + ((i * 17) % 70) / 100;
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.fillRect(sx, sy, i % 5 === 0 ? 2 : 1, i % 5 === 0 ? 2 : 1);
    }
  }

  // Soft wispy clouds
  const cloudCount = weather === "cloudy" || weather === "rain" ? 42 : 18;
  const cloudAlpha = weather === "cloudy" || weather === "rain" ? 0.36 : 0.22;
  for (let i = 0; i < cloudCount; i++) {
    const cx = ((i * 137) % 512);
    const cy = 62 + ((i * 53) % 88);
    const rw = 28 + ((i * 29) % 44);
    const rh = 7 + ((i * 11) % 10);
    const rg = ctx.createRadialGradient(cx, cy, 2, cx, cy, rw);
    rg.addColorStop(0, `rgba(255,255,255,${cloudAlpha})`);
    rg.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rw, rh, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class LightingManager {
  constructor({ scene, renderer, timeOfDay = "afternoon", weather = "clear", graphicsQuality = "medium" }) {
    this.scene = scene;
    const preset = TIME_PRESETS[timeOfDay] || TIME_PRESETS.afternoon;
    const cloudyDim = weather === "cloudy" || weather === "rain" ? 0.8 : 1.0;

    if (renderer) {
      this.envTarget = createProceduralEnvMap(renderer, timeOfDay);
      this.scene.environment = this.envTarget.texture;
    } else {
      this.envTarget = null;
    }

    this.skyTex = createSkyTexture(preset, weather);
    this.skyGeo = new THREE.SphereGeometry(560, 32, 20);
    this.skyMat = new THREE.MeshBasicMaterial({
      map: this.skyTex,
      side: THREE.BackSide,
      fog: false
    });
    this.skyDome = new THREE.Mesh(this.skyGeo, this.skyMat);
    this.skyDome.position.set(95, 0, 15);
    this.scene.add(this.skyDome);

    // Visible glowing Sun / Moon disc in the sky
    this.celestialGeo = new THREE.CircleGeometry(preset.stars ? 16 : 24, 24);
    this.celestialMat = new THREE.MeshBasicMaterial({
      color: preset.stars ? 0xe2e8f0 : preset.sunColor,
      fog: false
    });
    this.celestial = new THREE.Mesh(this.celestialGeo, this.celestialMat);
    this.celestial.position.set(
      95 + preset.sunPos[0] * 2.4,
      preset.sunPos[1] * 2.2,
      15 + preset.sunPos[2] * 2.4
    );
    this.celestial.lookAt(95, 0, 15);
    this.scene.add(this.celestial);

    const fogDensity =
      weather === "rain" || weather === "snow"
        ? 0.0026
        : weather === "cloudy"
        ? 0.0019
        : 0.0011;
    this.scene.fog = new THREE.FogExp2(preset.fog, fogDensity);

    this.hemiLight = new THREE.HemisphereLight(
      preset.hemiSky,
      preset.hemiGround,
      preset.hemiIntensity * cloudyDim
    );
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(preset.sunColor, preset.sunIntensity * cloudyDim);
    this.sunLight.position.set(...preset.sunPos);
    this.sunLight.castShadow = graphicsQuality === "high";
    if (this.sunLight.castShadow) {
      this.sunLight.shadow.mapSize.set(1024, 1024);
      const d = 65;
      this.sunLight.shadow.camera.left = -d;
      this.sunLight.shadow.camera.right = d;
      this.sunLight.shadow.camera.top = d;
      this.sunLight.shadow.camera.bottom = -d;
      this.sunLight.shadow.camera.near = 10;
      this.sunLight.shadow.camera.far = 280;
    }
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);
  }

  update(playerPos) {
    if (this.sunLight.castShadow && playerPos) {
      this.sunLight.target.position.set(playerPos.x, playerPos.y, playerPos.z);
    }
  }

  dispose() {
    this.scene.remove(this.skyDome, this.celestial, this.hemiLight, this.sunLight, this.sunLight.target);
    this.skyGeo.dispose();
    this.skyMat.dispose();
    this.skyTex.dispose();
    this.celestialGeo.dispose();
    this.celestialMat.dispose();
    if (this.envTarget) {
      this.envTarget.dispose();
      this.scene.environment = null;
    }
  }
}
