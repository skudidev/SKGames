/**
 * Realistic Automotive PBR Materials (MeshPhysicalMaterial Clearcoat Paint,
 * Tinted Glass, Brushed Alloy Rims, Textured Rubber Tires, LED Optics) &
 * Procedural Canvas Liveries. Zero external image assets.
 */

import * as THREE from "three";

export function createVehicleLiveryTexture(customization) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const baseColor = customization.paint_color || "#ef4444";
  const stripeColor = customization.stripe_color || "#ffffff";
  const stripeStyle = customization.stripe_style || "none";
  const decal = customization.decal || "none";

  // Base automotive coat
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle metallic micro-flake / panel shading
  if (customization.finish === "pearl" || customization.finish === "metallic") {
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, "rgba(255,255,255,0.12)");
    grad.addColorStop(0.5, "rgba(255,255,255,0.0)");
    grad.addColorStop(1, "rgba(0,0,0,0.14)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }

  // Subtle door/hood shutline accents for realistic panel definition
  ctx.strokeStyle = "rgba(0, 0, 0, 0.14)";
  ctx.lineWidth = 2;
  ctx.strokeRect(72, 110, 368, 250);

  // Racing Stripes
  ctx.fillStyle = stripeColor;
  if (stripeStyle === "twin") {
    ctx.fillRect(216, 0, 26, 512);
    ctx.fillRect(270, 0, 26, 512);
  } else if (stripeStyle === "center") {
    ctx.fillRect(218, 0, 76, 512);
    ctx.fillStyle = "rgba(15,23,42,0.35)";
    ctx.fillRect(210, 0, 8, 512);
    ctx.fillRect(294, 0, 8, 512);
  } else if (stripeStyle === "chevron") {
    ctx.beginPath();
    ctx.moveTo(155, 130);
    ctx.lineTo(256, 42);
    ctx.lineTo(357, 130);
    ctx.lineTo(357, 172);
    ctx.lineTo(256, 86);
    ctx.lineTo(155, 172);
    ctx.closePath();
    ctx.fill();
  } else if (stripeStyle === "side-flash") {
    ctx.fillRect(48, 0, 30, 512);
    ctx.fillRect(434, 0, 30, 512);
  }

  // Hood Decal Emblem
  if (decal !== "none") {
    ctx.save();
    ctx.translate(256, 155);
    ctx.fillStyle = stripeColor;
    ctx.strokeStyle = "rgba(15,23,42,0.55)";
    ctx.lineWidth = 4;

    if (decal === "bolt") {
      ctx.beginPath();
      ctx.moveTo(8, -42);
      ctx.lineTo(-22, 6);
      ctx.lineTo(2, 6);
      ctx.lineTo(-10, 44);
      ctx.lineTo(24, -4);
      ctx.lineTo(0, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (decal === "star") {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? 38 : 16;
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (decal === "crest") {
      ctx.beginPath();
      ctx.moveTo(0, -40);
      ctx.lineTo(32, -20);
      ctx.lineTo(24, 24);
      ctx.lineTo(0, 42);
      ctx.lineTo(-24, 24);
      ctx.lineTo(-32, -20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (decal === "wave") {
      ctx.beginPath();
      ctx.arc(-18, 0, 22, Math.PI, 0);
      ctx.arc(18, 0, 22, 0, Math.PI);
      ctx.strokeStyle = stripeColor;
      ctx.lineWidth = 10;
      ctx.stroke();
    } else if (decal === "peak") {
      ctx.beginPath();
      ctx.moveTo(-40, 26);
      ctx.lineTo(-10, -28);
      ctx.lineTo(8, 2);
      ctx.lineTo(22, -18);
      ctx.lineTo(44, 26);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function createTireTreadTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#16181d";
  ctx.fillRect(0, 0, 64, 128);
  ctx.fillStyle = "#0b0c0f";
  for (let y = 0; y < 128; y += 16) {
    ctx.fillRect(8, y, 16, 7);
    ctx.fillRect(40, y + 6, 16, 7);
    ctx.fillRect(28, y, 6, 12);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 6);
  return tex;
}

export function createVehicleMaterials(customization) {
  const liveryTex = createVehicleLiveryTexture(customization);
  const tireTex = createTireTreadTexture();
  const finish = customization.finish || "metallic";

  const metalness =
    finish === "metallic" ? 0.68 : finish === "pearl" ? 0.45 : finish === "gloss" ? 0.18 : 0.08;
  const roughness =
    finish === "gloss" ? 0.18 : finish === "pearl" ? 0.24 : finish === "metallic" ? 0.26 : 0.72;
  const clearcoat = finish === "matte" ? 0.0 : 1.0;
  const clearcoatRoughness = finish === "gloss" ? 0.05 : 0.09;

  const paintMat = new THREE.MeshPhysicalMaterial({
    map: liveryTex,
    metalness,
    roughness,
    clearcoat,
    clearcoatRoughness,
    envMapIntensity: 1.35
  });

  const baseSolidMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(customization.paint_color || "#ef4444"),
    metalness,
    roughness,
    clearcoat,
    clearcoatRoughness,
    envMapIntensity: 1.35
  });

  const accentMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(customization.stripe_color || "#ffffff"),
    metalness: 0.35,
    roughness: 0.24,
    clearcoat: 0.8
  });

  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x161c26,
    metalness: 0.35,
    roughness: 0.52
  });

  const grilleMat = new THREE.MeshStandardMaterial({
    color: 0x0b0f17,
    metalness: 0.65,
    roughness: 0.45
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0d1b2a,
    metalness: 0.15,
    roughness: 0.06,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    reflectivity: 1.0,
    envMapIntensity: 1.8,
    transparent: true,
    opacity: 0.88
  });

  const rimMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(customization.rim_color || "#cbd5e1"),
    metalness: 0.9,
    roughness: 0.18,
    envMapIntensity: 1.4
  });

  const tireMat = new THREE.MeshStandardMaterial({
    map: tireTex,
    color: 0x20242c,
    metalness: 0.05,
    roughness: 0.88
  });

  const brakeDiscMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.85,
    roughness: 0.32
  });

  const caliperMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    metalness: 0.4,
    roughness: 0.35
  });

  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xfef9c3,
    emissiveIntensity: 1.8,
    roughness: 0.08
  });

  const taillightMat = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    emissive: 0xff2a2a,
    emissiveIntensity: 1.25,
    roughness: 0.15
  });

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    metalness: 0.95,
    roughness: 0.12,
    envMapIntensity: 1.5
  });

  return {
    liveryTex,
    tireTex,
    paintMat,
    baseSolidMat,
    accentMat,
    trimMat,
    grilleMat,
    glassMat,
    rimMat,
    tireMat,
    brakeDiscMat,
    caliperMat,
    headlightMat,
    taillightMat,
    chromeMat,
    dispose() {
      liveryTex.dispose();
      tireTex.dispose();
      paintMat.dispose();
      baseSolidMat.dispose();
      accentMat.dispose();
      trimMat.dispose();
      grilleMat.dispose();
      glassMat.dispose();
      rimMat.dispose();
      tireMat.dispose();
      brakeDiscMat.dispose();
      caliperMat.dispose();
      headlightMat.dispose();
      taillightMat.dispose();
      chromeMat.dispose();
    }
  };
}
