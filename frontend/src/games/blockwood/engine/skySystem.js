/**
 * Day / night sky:
 * - Gradient atmosphere with a sun disc
 * - Soft shadows that follow the player
 * - Stars at night, still bright enough to build
 */

import * as THREE from "three";

const DAY_CYCLE_SECONDS = 240;

const SKY_DAY = new THREE.Color(0x6eb6f5);
const SKY_HORIZON = new THREE.Color(0xe7f6ff);
const SKY_SUNSET = new THREE.Color(0xffb27a);
const SKY_NIGHT = new THREE.Color(0x2a3f78);
const SKY_NIGHT_HORIZON = new THREE.Color(0x8eaddd);

const FOG_DAY = new THREE.Color(0xd5eeff);
const FOG_SUNSET = new THREE.Color(0xffd0ae);
const FOG_NIGHT = new THREE.Color(0x6d86b8);

const skyVertex = `
  varying vec3 vDir;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vDir = worldPos.xyz - cameraPosition;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const skyFragment = `
  uniform vec3 topColor;
  uniform vec3 horizonColor;
  uniform vec3 groundColor;
  uniform vec3 sunDirection;
  uniform vec3 sunColor;
  varying vec3 vDir;
  void main() {
    vec3 dir = normalize(vDir);
    float h = dir.y;
    vec3 col = mix(groundColor, horizonColor, smoothstep(-0.28, 0.06, h));
    col = mix(col, topColor, smoothstep(0.0, 0.62, h));
    float haze = pow(clamp(1.0 - abs(h), 0.0, 1.0), 5.0);
    col = mix(col, horizonColor, haze * 0.55);
    float sunDot = max(dot(dir, normalize(sunDirection)), 0.0);
    col += sunColor * (pow(sunDot, 1400.0) * 1.6 + pow(sunDot, 18.0) * 0.42);
    gl_FragColor = vec4(col, 1.0);
  }
`;

function makeGlowTexture(inner, outer) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, inner);
  gradient.addColorStop(0.35, outer);
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export class SkySystem {
  constructor({ scene, initialTime = 0.28, cycleEnabled = true, graphicsQuality = "medium" }) {
    this.scene = scene;
    this.timeOfDay = initialTime;
    this.cycleEnabled = cycleEnabled;
    this.graphicsQuality = graphicsQuality;

    this.hemiLight = new THREE.HemisphereLight(0xe7f3ff, 0x7d8b58, 1.15);
    this.scene.add(this.hemiLight);

    this.fillLight = new THREE.DirectionalLight(0xc5dcff, 0.55);
    this.fillLight.position.set(-28, 18, 24);
    this.scene.add(this.fillLight);

    this.sunLight = new THREE.DirectionalLight(0xfff6e4, 2.6);
    this._configureShadows();
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    this.skyMaterial = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        topColor: { value: SKY_DAY.clone() },
        horizonColor: { value: SKY_HORIZON.clone() },
        groundColor: { value: new THREE.Color(0xb7c4a4) },
        sunDirection: { value: new THREE.Vector3(0, 1, 0.15) },
        sunColor: { value: new THREE.Color(0xfff3c4) }
      },
      vertexShader: skyVertex,
      fragmentShader: skyFragment
    });
    this.skyMesh = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 20), this.skyMaterial);
    this.skyMesh.frustumCulled = false;
    this.skyMesh.renderOrder = -1;
    this.scene.add(this.skyMesh);

    this.sunMesh = new THREE.Mesh(
      new THREE.SphereGeometry(6.5, 20, 16),
      new THREE.MeshBasicMaterial({ color: 0xfff1b8, fog: false })
    );
    this.sunGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: makeGlowTexture("rgba(255,236,180,0.95)", "rgba(255,196,120,0.22)"),
        transparent: true,
        depthWrite: false,
        fog: false,
        blending: THREE.AdditiveBlending
      })
    );
    this.sunGlow.scale.set(48, 48, 1);
    this.scene.add(this.sunMesh);
    this.scene.add(this.sunGlow);

    this.moonMesh = new THREE.Mesh(
      new THREE.SphereGeometry(4.2, 20, 16),
      new THREE.MeshBasicMaterial({ color: 0xeef2ff, fog: false })
    );
    this.moonGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: makeGlowTexture("rgba(226,232,255,0.8)", "rgba(180,198,255,0.12)"),
        transparent: true,
        depthWrite: false,
        fog: false,
        blending: THREE.AdditiveBlending
      })
    );
    this.moonGlow.scale.set(28, 28, 1);
    this.scene.add(this.moonMesh);
    this.scene.add(this.moonGlow);

    const starPositions = [];
    for (let i = 0; i < 420; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 0.92 + 0.08);
      const radius = 200;
      starPositions.push(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.Float32BufferAttribute(starPositions, 3));
    this.starMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 1.8,
      transparent: true,
      opacity: 0,
      fog: false
    });
    this.stars = new THREE.Points(starGeo, this.starMaterial);
    this.scene.add(this.stars);

    this._skyColor = new THREE.Color();
    this._horizonColor = new THREE.Color();
    this._fogColor = new THREE.Color();
    this._sunDir = new THREE.Vector3();

    this.update(0, new THREE.Vector3(8, 30, 8));
  }

  _configureShadows() {
    const enabled = this.graphicsQuality !== "low";
    this.sunLight.castShadow = enabled;
    if (!enabled) return;
    const map = this.graphicsQuality === "high" ? 2048 : 1024;
    this.sunLight.shadow.mapSize.set(map, map);
    this.sunLight.shadow.camera.near = 8;
    this.sunLight.shadow.camera.far = 180;
    const span = this.graphicsQuality === "high" ? 62 : 46;
    this.sunLight.shadow.camera.left = -span;
    this.sunLight.shadow.camera.right = span;
    this.sunLight.shadow.camera.top = span;
    this.sunLight.shadow.camera.bottom = -span;
    this.sunLight.shadow.bias = -0.00025;
    this.sunLight.shadow.normalBias = 0.02;
    this.sunLight.shadow.camera.updateProjectionMatrix();
    if (this.sunLight.shadow.map) {
      this.sunLight.shadow.map.dispose();
      this.sunLight.shadow.map = null;
    }
  }

  setQuality(graphicsQuality) {
    this.graphicsQuality = graphicsQuality || "medium";
    this._configureShadows();
  }

  setCycleEnabled(enabled) {
    this.cycleEnabled = enabled;
    if (!enabled) {
      this.timeOfDay = 0.42;
    }
  }

  getPhaseLabel() {
    if (!this.cycleEnabled) return "Permanent Day";
    const elevation = this._elevation ?? 0;
    const angle = (this.timeOfDay - 0.25) * Math.PI * 2;
    const rising = Math.cos(angle) > 0;
    if (elevation > 0.5) return "Daytime";
    if (elevation > -0.2) return rising ? "Sunrise" : "Sunset";
    return "Starry Night";
  }

  getSunElevation() {
    return this._elevation ?? 0;
  }

  update(dt, playerPos) {
    const previewAngle = (this.timeOfDay - 0.25) * Math.PI * 2;
    const previewElev = Math.sin(previewAngle);
    // Linger on the horizon so sunrise and sunset last much longer than noon.
    const sunSpeed = Math.abs(previewElev) < 0.52 ? 0.16 : 1;
    if (this.cycleEnabled) {
      this.timeOfDay = (this.timeOfDay + (dt / DAY_CYCLE_SECONDS) * sunSpeed) % 1.0;
    }

    const angle = (this.timeOfDay - 0.25) * Math.PI * 2;
    const orbitR = 150;
    const sunX = Math.cos(angle) * orbitR;
    const sunY = Math.sin(angle) * orbitR;
    const sunZ = -36;
    const elevation = Math.sin(angle);
    this._elevation = elevation;

    this.skyMesh.position.copy(playerPos);
    this.sunMesh.position.set(playerPos.x + sunX, playerPos.y + sunY, playerPos.z + sunZ);
    this.sunGlow.position.copy(this.sunMesh.position);
    this.moonMesh.position.set(playerPos.x - sunX, playerPos.y - sunY, playerPos.z - sunZ);
    this.moonGlow.position.copy(this.moonMesh.position);
    this.stars.position.set(playerPos.x, playerPos.y * 0.4, playerPos.z);

    if (elevation >= 0.55) {
      this._skyColor.copy(SKY_DAY);
      this._horizonColor.copy(SKY_HORIZON);
      this._fogColor.copy(FOG_DAY);
    } else if (elevation > -0.55) {
      const t = (elevation + 0.55) / 1.1;
      if (t > 0.5) {
        const k = (t - 0.5) * 2;
        this._skyColor.copy(SKY_SUNSET).lerp(SKY_DAY, k);
        this._horizonColor.copy(SKY_SUNSET).lerp(SKY_HORIZON, k);
        this._fogColor.copy(FOG_SUNSET).lerp(FOG_DAY, k);
      } else {
        const k = t * 2;
        this._skyColor.copy(SKY_NIGHT).lerp(SKY_SUNSET, k);
        this._horizonColor.copy(SKY_NIGHT_HORIZON).lerp(SKY_SUNSET, k);
        this._fogColor.copy(FOG_NIGHT).lerp(FOG_SUNSET, k);
      }
    } else {
      this._skyColor.copy(SKY_NIGHT);
      this._horizonColor.copy(SKY_NIGHT_HORIZON);
      this._fogColor.copy(FOG_NIGHT);
    }

    this.skyMaterial.uniforms.topColor.value.copy(this._skyColor);
    this.skyMaterial.uniforms.horizonColor.value.copy(this._horizonColor);
    this.skyMaterial.uniforms.groundColor.value.copy(this._fogColor);
    this._sunDir.set(sunX, sunY, sunZ);
    if (elevation < 0) this._sunDir.multiplyScalar(-1);
    this.skyMaterial.uniforms.sunDirection.value.copy(this._sunDir);
    this.skyMaterial.uniforms.sunColor.value.set(elevation > 0 ? 0xfff3c4 : 0xdbe4ff);

    this.scene.background = this._fogColor;
    if (this.scene.fog) {
      this.scene.fog.color.copy(this._fogColor);
    }

    const dayLight = 0.55 + 0.45 * Math.max(0, Math.min(1, elevation));
    this.hemiLight.intensity = 0.62 + dayLight * 0.28;
    this.hemiLight.color.set(elevation > 0.05 ? 0xe7f3ff : 0xc9d7f5);
    this.hemiLight.groundColor.set(elevation > 0.05 ? 0x738452 : 0x556348);
    this.fillLight.intensity = 0.18 + dayLight * 0.16;
    this.sunLight.intensity = 1.15 + Math.max(0, elevation) * 2.7;
    this.sunLight.color.set(elevation > 0.15 ? 0xfff6e4 : elevation > -0.05 ? 0xffc9a2 : 0xd5e2ff);

    if (elevation > -0.08) {
      this.sunLight.position.set(
        playerPos.x + sunX * 0.45,
        playerPos.y + Math.max(24, sunY * 0.45),
        playerPos.z + sunZ * 0.45
      );
    } else {
      this.sunLight.position.set(playerPos.x - sunX * 0.35, playerPos.y + 48, playerPos.z - sunZ * 0.35);
    }
    this.sunLight.target.position.copy(playerPos);
    this.sunLight.target.updateMatrixWorld();

    this.starMaterial.opacity = Math.max(0, Math.min(0.95, (-elevation - 0.05) * 2.2));
    const sunVisible = elevation > -0.22;
    this.sunMesh.visible = sunVisible;
    this.sunGlow.visible = sunVisible;
    this.moonMesh.visible = elevation < 0.22;
    this.moonGlow.visible = elevation < 0.22;
  }

  dispose() {
    this.skyMesh.geometry.dispose();
    this.skyMaterial.dispose();
    this.sunMesh.geometry.dispose();
    this.sunMesh.material.dispose();
    this.sunGlow.material.map.dispose();
    this.sunGlow.material.dispose();
    this.moonMesh.geometry.dispose();
    this.moonMesh.material.dispose();
    this.moonGlow.material.map.dispose();
    this.moonGlow.material.dispose();
    this.stars.geometry.dispose();
    this.starMaterial.dispose();
  }
}
