/**
 * Neon Bay — high-performance Three.js engine with smooth fixed-feel refresh.
 */
import * as THREE from "three";

export class Engine {
  constructor({ canvas, quality = "high" }) {
    this.canvas = canvas;
    this.quality = quality;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: quality !== "low",
      powerPreference: "high-performance",
      alpha: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.enabled = quality === "high";
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.setQuality(quality);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(62, 1, 0.25, 520);
    this.camera.position.set(0, 12, 18);

    this.clock = new THREE.Clock();
    this.fps = 60;
    this._fpsFrames = 0;
    this._fpsTimer = 0;
    this._raf = 0;
    this._tick = null;
    this._accum = 0;
    this.fixedDt = 1 / 60;

    this._onResize = () => this.resize();
    window.addEventListener("resize", this._onResize);
    this.resize();
  }

  setQuality(quality) {
    this.quality = quality;
    const dpr =
      quality === "high"
        ? Math.min(window.devicePixelRatio || 1, 2)
        : quality === "medium"
          ? Math.min(window.devicePixelRatio || 1, 1.5)
          : 1;
    this.renderer.setPixelRatio(dpr);
    this.renderer.shadowMap.enabled = quality === "high";
  }

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  start(tick) {
    this.stop();
    this._tick = tick;
    this.clock.start();
    const loop = () => {
      this._raf = requestAnimationFrame(loop);
      const raw = Math.min(0.05, this.clock.getDelta());
      this._accum += raw;

      this._fpsFrames += 1;
      this._fpsTimer += raw;
      if (this._fpsTimer >= 0.4) {
        this.fps = Math.round(this._fpsFrames / this._fpsTimer);
        this._fpsFrames = 0;
        this._fpsTimer = 0;
      }

      let steps = 0;
      while (this._accum >= this.fixedDt && steps < 5) {
        this._tick?.(this.fixedDt, "fixed");
        this._accum -= this.fixedDt;
        steps += 1;
      }
      const alpha = this._accum / this.fixedDt;
      this._tick?.(raw, "frame", alpha);
      this.renderer.render(this.scene, this.camera);
    };
    this._raf = requestAnimationFrame(loop);
  }

  stop() {
    if (this._raf) cancelAnimationFrame(this._raf);
    this._raf = 0;
    this._tick = null;
  }

  dispose() {
    this.stop();
    window.removeEventListener("resize", this._onResize);
    while (this.scene.children.length) {
      const obj = this.scene.children[0];
      this.scene.remove(obj);
      obj.traverse?.((c) => {
        c.geometry?.dispose?.();
        if (c.material) {
          const mats = Array.isArray(c.material) ? c.material : [c.material];
          mats.forEach((m) => {
            m.map?.dispose?.();
            m.dispose?.();
          });
        }
      });
    }
    this.renderer.dispose();
  }
}
