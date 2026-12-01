/**
 * Three.js WebGL2 Engine Wrapper, Fixed-Step Physics Loop, and Scene Mode Switcher
 * (Showcase Mode for Main Menu/Garage vs Live Race Mode).
 */

import * as THREE from "three";

export class GameEngine {
  constructor({ canvas, graphicsQuality = "medium" }) {
    this.canvas = canvas;
    this.graphicsQuality = graphicsQuality;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: graphicsQuality !== "low",
      powerPreference: "high-performance",
      alpha: false
    });
    this.setGraphicsQuality(graphicsQuality);
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.16;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.2, 900);
    this._envTarget = null;

    this._onResize = () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", this._onResize);

    this._rafId = 0;
    this._tickCallback = null;
    this._lastTime = performance.now();
    this.fps = 60;
    this._fpsFrames = 0;
    this._fpsTimer = 0;
  }

  setGraphicsQuality(quality) {
    this.graphicsQuality = quality;
    const dpr =
      quality === "high"
        ? Math.min(window.devicePixelRatio || 1, 2)
        : quality === "medium"
        ? Math.min(window.devicePixelRatio || 1, 1.4)
        : 1.0;
    this.renderer.setPixelRatio(dpr);
    this.renderer.shadowMap.enabled = quality === "high";
    if (quality === "high") {
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
  }

  startLoop(callback) {
    this.stopLoop();
    this._tickCallback = callback;
    this._lastTime = performance.now();
    const frame = (now) => {
      this._rafId = requestAnimationFrame(frame);
      const dt = Math.min(0.05, Math.max(0.001, (now - this._lastTime) / 1000));
      this._lastTime = now;

      this._fpsFrames += 1;
      this._fpsTimer += dt;
      if (this._fpsTimer >= 0.5) {
        this.fps = Math.round(this._fpsFrames / this._fpsTimer);
        this._fpsFrames = 0;
        this._fpsTimer = 0;
      }

      if (this._tickCallback) {
        this._tickCallback(dt, now / 1000);
      }
      this.renderer.render(this.scene, this.camera);
    };
    this._rafId = requestAnimationFrame(frame);
  }

  stopLoop() {
    if (this._rafId) {
      cancelAnimationFrame(this._rafId);
      this._rafId = 0;
    }
    this._tickCallback = null;
  }

  setEnvironmentMap(renderTarget) {
    if (this._envTarget && this._envTarget !== renderTarget) {
      this._envTarget.dispose();
    }
    this._envTarget = renderTarget;
    this.scene.environment = renderTarget ? renderTarget.texture : null;
  }

  clearScene() {
    while (this.scene.children.length > 0) {
      this.scene.remove(this.scene.children[0]);
    }
    this.scene.fog = null;
    this.scene.background = null;
    if (this._envTarget) {
      this._envTarget.dispose();
      this._envTarget = null;
    }
    this.scene.environment = null;
  }

  dispose() {
    this.stopLoop();
    this.clearScene();
    window.removeEventListener("resize", this._onResize);
    this.renderer.dispose();
  }
}
