/**
 * Cinematic Lighting, Procedural Sky Dome (Gradient + Sun/Moon + Clouds + Stars),
 * fill/rim lights, and PMREM Environment Reflections for Realistic PBR Cars & Water.
 */

import * as THREE from "three";
import { createProceduralEnvMap } from "./EnvironmentMap.js";

const TIME_PRESETS = {
  morning: {
    skyTop: "#1a6fc4",
    skyMid: "#7ec8f8",
    skyHorizon: "#ffe8b8",
    fog: 0xe8f2ff,
    sunPos: [140, 72, -110],
    sunColor: 0xfff1c9,
    sunIntensity: 1.75,
    hemiSky: 0xe8f4ff,
    hemiGround: 0x6b7280,
    hemiIntensity: 1.05,
    fillColor: 0xffd6a5,
    fillIntensity: 0.35,
    rimColor: 0x93c5fd,
    rimIntensity: 0.28,
    stars: false,
    exposure: 1.12
  },
  afternoon: {
    skyTop: "#0274b8",
    skyMid: "#45c4f7",
    skyHorizon: "#e8f6ff",
    fog: 0xd4ebff,
    sunPos: [85, 140, 65],
    sunColor: 0xfffaf0,
    sunIntensity: 1.9,
    hemiSky: 0xe8f6ff,
    hemiGround: 0x556070,
    hemiIntensity: 1.1,
    fillColor: 0xbdd9f5,
    fillIntensity: 0.32,
    rimColor: 0xffffff,
    rimIntensity: 0.22,
    stars: false,
    exposure: 1.18
  },
  sunset: {
    skyTop: "#1a1548",
    skyMid: "#c4455e",
    skyHorizon: "#ffb070",
    fog: 0xfca572,
    sunPos: [-150, 36, -120],
    sunColor: 0xff9e5c,
    sunIntensity: 1.65,
    hemiSky: 0xffe0a8,
    hemiGround: 0x3b2d6b,
    hemiIntensity: 0.95,
    fillColor: 0xff7a45,
    fillIntensity: 0.42,
    rimColor: 0xffc078,
    rimIntensity: 0.38,
    stars: false,
    exposure: 1.08
  },
  night: {
    skyTop: "#04070f",
    skyMid: "#0c1528",
    skyHorizon: "#1a3358",
    fog: 0x0e1730,
    sunPos: [95, 110, -80],
    sunColor: 0xa8c8f0,
    sunIntensity: 0.85,
    hemiSky: 0x3b82c4,
    hemiGround: 0x070b16,
    hemiIntensity: 0.72,
    fillColor: 0x38bdf8,
    fillIntensity: 0.28,
    rimColor: 0x818cf8,
    rimIntensity: 0.35,
    stars: true,
    exposure: 0.95
  }
};

function createSkyTexture(preset, weather) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0.0, preset.skyTop);
  g.addColorStop(0.42, preset.skyMid);
  g.addColorStop(0.66, preset.skyHorizon);
  g.addColorStop(1.0, preset.skyHorizon);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 512);

  // Soft atmospheric bloom near horizon
  const haze = ctx.createRadialGradient(512, 380, 20, 512, 380, 420);
  haze.addColorStop(0, "rgba(255,255,255,0.18)");
  haze.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 200, 1024, 312);

  if (preset.stars) {
    for (let i = 0; i < 420; i++) {
      const sx = (i * 7919) % 1024;
      const sy = (i * 3571) % 250;
      const alpha = 0.25 + ((i * 17) % 75) / 100;
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.fillRect(sx, sy, i % 7 === 0 ? 2 : 1, i % 7 === 0 ? 2 : 1);
    }
  }

  const cloudCount = weather === "cloudy" || weather === "rain" ? 58 : 26;
  const cloudAlpha = weather === "cloudy" || weather === "rain" ? 0.4 : 0.24;
  for (let i = 0; i < cloudCount; i++) {
    const cx = (i * 137) % 1024;
    const cy = 90 + ((i * 53) % 160);
    const rw = 40 + ((i * 29) % 70);
    const rh = 10 + ((i * 11) % 16);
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
  constructor({
    scene,
    renderer,
    timeOfDay = "afternoon",
    weather = "clear",
    graphicsQuality = "medium"
  }) {
    this.scene = scene;
    this.renderer = renderer;
    const preset = TIME_PRESETS[timeOfDay] || TIME_PRESETS.afternoon;
    const cloudyDim = weather === "cloudy" || weather === "rain" ? 0.78 : 1.0;

    if (renderer) {
      this.envTarget = createProceduralEnvMap(renderer, timeOfDay);
      this.scene.environment = this.envTarget.texture;
      renderer.toneMappingExposure = preset.exposure * (weather === "rain" ? 0.92 : 1);
    } else {
      this.envTarget = null;
    }

    this.skyTex = createSkyTexture(preset, weather);
    this.skyGeo = new THREE.SphereGeometry(620, 48, 28);
    this.skyMat = new THREE.MeshBasicMaterial({
      map: this.skyTex,
      side: THREE.BackSide,
      fog: false
    });
    this.skyDome = new THREE.Mesh(this.skyGeo, this.skyMat);
    this.skyDome.position.set(95, 0, 15);
    this.scene.add(this.skyDome);

    // Soft glowing sun/moon halo + crisp disc
    const haloGeo = new THREE.CircleGeometry(preset.stars ? 28 : 48, 32);
    const haloMat = new THREE.MeshBasicMaterial({
      color: preset.stars ? 0xcbd5e1 : preset.sunColor,
      transparent: true,
      opacity: preset.stars ? 0.22 : 0.35,
      fog: false,
      depthWrite: false
    });
    this.halo = new THREE.Mesh(haloGeo, haloMat);
    this.celestialGeo = new THREE.CircleGeometry(preset.stars ? 14 : 22, 28);
    this.celestialMat = new THREE.MeshBasicMaterial({
      color: preset.stars ? 0xe2e8f0 : preset.sunColor,
      fog: false
    });
    this.celestial = new THREE.Mesh(this.celestialGeo, this.celestialMat);

    const celX = 95 + preset.sunPos[0] * 2.5;
    const celY = preset.sunPos[1] * 2.35;
    const celZ = 15 + preset.sunPos[2] * 2.5;
    this.halo.position.set(celX, celY, celZ);
    this.celestial.position.set(celX, celY, celZ);
    this.halo.lookAt(95, 0, 15);
    this.celestial.lookAt(95, 0, 15);
    this.scene.add(this.halo);
    this.scene.add(this.celestial);
    this.haloGeo = haloGeo;
    this.haloMat = haloMat;

    const fogDensity =
      weather === "rain" || weather === "snow"
        ? 0.0022
        : weather === "cloudy"
        ? 0.0016
        : 0.00095;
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
      this.sunLight.shadow.mapSize.set(2048, 2048);
      const d = 80;
      this.sunLight.shadow.camera.left = -d;
      this.sunLight.shadow.camera.right = d;
      this.sunLight.shadow.camera.top = d;
      this.sunLight.shadow.camera.bottom = -d;
      this.sunLight.shadow.camera.near = 10;
      this.sunLight.shadow.camera.far = 320;
      this.sunLight.shadow.bias = -0.00025;
    }
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Warm fill + cool rim for cinematic car highlights
    this.fillLight = new THREE.DirectionalLight(
      preset.fillColor,
      preset.fillIntensity * cloudyDim
    );
    this.fillLight.position.set(-preset.sunPos[0] * 0.6, 40, -preset.sunPos[2] * 0.4);
    this.scene.add(this.fillLight);

    this.rimLight = new THREE.DirectionalLight(preset.rimColor, preset.rimIntensity * cloudyDim);
    this.rimLight.position.set(preset.sunPos[2] * 0.3, 55, -preset.sunPos[0] * 0.5);
    this.scene.add(this.rimLight);

    this.ambientBoost = new THREE.AmbientLight(preset.hemiSky, 0.12 * cloudyDim);
    this.scene.add(this.ambientBoost);
  }

  update(playerPos) {
    if (this.sunLight.castShadow && playerPos) {
      this.sunLight.target.position.set(playerPos.x, playerPos.y, playerPos.z);
    }
  }

  dispose() {
    this.scene.remove(
      this.skyDome,
      this.celestial,
      this.halo,
      this.hemiLight,
      this.sunLight,
      this.sunLight.target,
      this.fillLight,
      this.rimLight,
      this.ambientBoost
    );
    this.skyGeo.dispose();
    this.skyMat.dispose();
    this.skyTex.dispose();
    this.celestialGeo.dispose();
    this.celestialMat.dispose();
    this.haloGeo.dispose();
    this.haloMat.dispose();
    if (this.envTarget) {
      this.envTarget.dispose();
      this.scene.environment = null;
    }
  }
}
