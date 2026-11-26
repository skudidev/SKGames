/**
 * Procedural PMREM Environment Map Generator for Realistic PBR Reflections
 * (Clearcoat car paint, tinted glass, chrome rims, metallic guardrails, and water).
 * Zero external HDRI files required.
 */

import * as THREE from "three";

const ENV_THEMES = {
  showroom: {
    zenith: 0x1e3a8a,
    horizon: 0x93c5fd,
    ground: 0x0f172a,
    sunColor: 0xffffff,
    accentStrip: 0x38bdf8
  },
  morning: {
    zenith: 0x38bdf8,
    horizon: 0xfef3c7,
    ground: 0x475569,
    sunColor: 0xfff7ed,
    accentStrip: 0xfde68a
  },
  afternoon: {
    zenith: 0x0284c7,
    horizon: 0xe0f2fe,
    ground: 0x4b5563,
    sunColor: 0xffffff,
    accentStrip: 0xbae6fd
  },
  sunset: {
    zenith: 0x312e81,
    horizon: 0xfb923c,
    ground: 0x27272a,
    sunColor: 0xfdba74,
    accentStrip: 0xf97316
  },
  night: {
    zenith: 0x090d1f,
    horizon: 0x1e3a8a,
    ground: 0x090d16,
    sunColor: 0x93c5fd,
    accentStrip: 0x38bdf8
  }
};

export function createProceduralEnvMap(renderer, themeKey = "afternoon") {
  const theme = ENV_THEMES[themeKey] || ENV_THEMES.afternoon;
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();

  // Gradient sky + ground sphere
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0.0, "#" + new THREE.Color(theme.zenith).getHexString());
  grad.addColorStop(0.47, "#" + new THREE.Color(theme.horizon).getHexString());
  grad.addColorStop(0.52, "#" + new THREE.Color(theme.ground).getHexString());
  grad.addColorStop(1.0, "#" + new THREE.Color(theme.ground).getHexString());
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 128);

  const skyTex = new THREE.CanvasTexture(canvas);
  skyTex.colorSpace = THREE.SRGBColorSpace;
  const sphereGeo = new THREE.SphereGeometry(30, 24, 16);
  const sphereMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide });
  envScene.add(new THREE.Mesh(sphereGeo, sphereMat));

  // Bright studio/sun reflection panels for crisp automotive specular highlights
  const panelGeo = new THREE.PlaneGeometry(14, 4);
  const sunMat = new THREE.MeshBasicMaterial({ color: theme.sunColor, side: THREE.DoubleSide });
  const stripMat = new THREE.MeshBasicMaterial({ color: theme.accentStrip, side: THREE.DoubleSide });

  const topPanel = new THREE.Mesh(panelGeo, sunMat);
  topPanel.position.set(0, 14, -4);
  topPanel.rotation.x = Math.PI / 2;
  envScene.add(topPanel);

  const sidePanelL = new THREE.Mesh(panelGeo, stripMat);
  sidePanelL.position.set(-14, 5, 0);
  sidePanelL.rotation.y = Math.PI / 2;
  envScene.add(sidePanelL);

  const sidePanelR = new THREE.Mesh(panelGeo, sunMat);
  sidePanelR.position.set(14, 6, 4);
  sidePanelR.rotation.y = -Math.PI / 2;
  envScene.add(sidePanelR);

  const renderTarget = pmrem.fromScene(envScene, 0.035);

  sphereGeo.dispose();
  sphereMat.dispose();
  skyTex.dispose();
  panelGeo.dispose();
  sunMat.dispose();
  stripMat.dispose();
  pmrem.dispose();

  return renderTarget;
}
