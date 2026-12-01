/**
 * Escalating mission chain — excitement ramps as the player progresses.
 */
import * as THREE from "three";
import { CITY } from "../world/City.js";

export const MISSIONS = [
  {
    id: "welcome",
    title: "Welcome to Neon Bay",
    hint: "Hop in a car (E) and drive to the glowing pier beacon!",
    hypeGain: 0.12,
  },
  {
    id: "courier",
    title: "Neon Courier",
    hint: "Hit all 3 glowing delivery pads — go go go!",
    hypeGain: 0.16,
  },
  {
    id: "dash",
    title: "Sunset Dash",
    hint: "Race through the checkpoint gates before the timer hits zero!",
    hypeGain: 0.18,
  },
  {
    id: "stars",
    title: "Skyline Stars",
    hint: "Collect 8 floating neon stars scattered across the city!",
    hypeGain: 0.2,
  },
  {
    id: "heatwave",
    title: "Heatwave Circuit",
    hint: "Full-city blaze: clear every gate with max hype. Feel that rush!",
    hypeGain: 0.25,
  },
];

export class MissionSystem {
  constructor(scene) {
    this.scene = scene;
    this.index = 0;
    this.markers = [];
    this.collectibles = [];
    this.progress = 0;
    this.target = 1;
    this.timer = 0;
    this.active = false;
    this.completedAll = false;
    this.group = new THREE.Group();
    scene.add(this.group);
  }

  get current() {
    return MISSIONS[this.index] || null;
  }

  start() {
    this.active = true;
    this.index = 0;
    this.completedAll = false;
    this._setupMission();
  }

  clearMarkers() {
    while (this.group.children.length) {
      const c = this.group.children[0];
      this.group.remove(c);
      c.geometry?.dispose?.();
      c.material?.dispose?.();
    }
    this.markers = [];
    this.collectibles = [];
  }

  _ring(color, y = 0.4) {
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(2.2, 0.18, 8, 28),
      new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 1.6,
        roughness: 0.3,
      })
    );
    mesh.rotation.x = Math.PI / 2;
    mesh.position.y = y;
    return mesh;
  }

  _pad(color) {
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(2.4, 2.4, 0.2, 24),
      new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 1.1,
        transparent: true,
        opacity: 0.85,
      })
    );
    mesh.position.y = 0.12;
    return mesh;
  }

  _star() {
    const mesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.7, 0),
      new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        emissive: 0xf59e0b,
        emissiveIntensity: 1.8,
        metalness: 0.6,
        roughness: 0.25,
      })
    );
    return mesh;
  }

  _setupMission() {
    this.clearMarkers();
    this.progress = 0;
    const m = this.current;
    if (!m) {
      this.completedAll = true;
      this.active = false;
      return;
    }

    if (m.id === "welcome") {
      this.target = 1;
      this.timer = 0;
      const ring = this._ring(0x38bdf8, 1.2);
      ring.position.set(0, 1.2, CITY.size * 0.55);
      this.group.add(ring);
      this.markers.push({ mesh: ring, x: 0, z: CITY.size * 0.55, r: 5, baseY: 1.2 });
    } else if (m.id === "courier") {
      this.target = 3;
      const spots = [
        { x: 40, z: -30 },
        { x: -55, z: 20 },
        { x: 25, z: 70 },
      ];
      spots.forEach((s, i) => {
        const pad = this._pad([0x22c55e, 0xa855f7, 0xf59e0b][i]);
        pad.position.set(s.x, 0.12, s.z);
        this.group.add(pad);
        this.markers.push({ mesh: pad, ...s, r: 4, done: false, baseY: 0.12 });
      });
    } else if (m.id === "dash") {
      this.target = 5;
      this.timer = 75;
      const gates = [
        { x: 20, z: 40 },
        { x: 60, z: 10 },
        { x: 30, z: -50 },
        { x: -40, z: -20 },
        { x: -20, z: 50 },
      ];
      gates.forEach((s, i) => {
        const ring = this._ring(0xf43f5e, 2.5);
        ring.scale.set(1.4, 1.4, 1.4);
        ring.position.set(s.x, 2.5, s.z);
        this.group.add(ring);
        this.markers.push({ mesh: ring, ...s, r: 5.5, done: false, order: i, baseY: 2.5 });
      });
    } else if (m.id === "stars") {
      this.target = 8;
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rad = 35 + (i % 3) * 22;
        const x = Math.cos(ang) * rad;
        const z = Math.sin(ang) * rad + 10;
        const star = this._star();
        star.position.set(x, 3.5 + (i % 3), z);
        this.group.add(star);
        this.collectibles.push({ mesh: star, x, z, r: 2.8, got: false });
      }
    } else if (m.id === "heatwave") {
      this.target = 8;
      this.timer = 95;
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.4;
        const rad = 50;
        const x = Math.cos(ang) * rad;
        const z = Math.sin(ang) * rad;
        const ring = this._ring(0xfbbf24, 3);
        ring.scale.setScalar(1.6);
        ring.position.set(x, 3, z);
        this.group.add(ring);
        this.markers.push({ mesh: ring, x, z, r: 6, done: false, baseY: 3 });
      }
    }
  }

  update(dt, playerPos, t) {
    if (!this.active || this.completedAll) return { event: null };

    for (const m of this.markers) {
      if (!m.mesh || m.done) continue;
      m.mesh.rotation.z = t * 1.5;
      const baseY = m.baseY ?? 1.2;
      m.mesh.position.y = baseY + Math.sin(t * 3 + (m.x || 0) * 0.05) * 0.25;
    }
    for (const c of this.collectibles) {
      if (c.got) continue;
      c.mesh.rotation.y = t * 2.5;
      c.mesh.position.y = 3.2 + Math.sin(t * 4 + c.x) * 0.55;
    }

    if (this.timer > 0) {
      this.timer -= dt;
      if (this.timer <= 0) {
        this.timer = 0;
        this._setupMission();
        return { event: "failed", message: "Time's up — try that run again!" };
      }
    }

    const checkHit = (list, flagKey = "done") => {
      for (const m of list) {
        if (m[flagKey]) continue;
        const d = Math.hypot(playerPos.x - m.x, playerPos.z - m.z);
        if (d < m.r) {
          m[flagKey] = true;
          if (m.mesh) m.mesh.visible = false;
          this.progress += 1;
          return true;
        }
      }
      return false;
    };

    let hit = false;
    if (this.collectibles.length) hit = checkHit(this.collectibles, "got");
    else hit = checkHit(this.markers, "done");

    if (hit && this.progress >= this.target) {
      const finished = this.current;
      this.index += 1;
      if (this.index >= MISSIONS.length) {
        this.completedAll = true;
        this.active = false;
        this.clearMarkers();
        return { event: "all_done", mission: finished };
      }
      this._setupMission();
      return { event: "complete", mission: finished };
    }

    if (hit) return { event: "progress", progress: this.progress, target: this.target };
    return { event: null };
  }

  statusText() {
    if (this.completedAll) return "City cleared! Free roam with max hype.";
    const m = this.current;
    if (!m) return "";
    let extra = `${this.progress}/${this.target}`;
    if (this.timer > 0) extra += ` · ⏱ ${Math.ceil(this.timer)}s`;
    return `${m.title}: ${m.hint} (${extra})`;
  }
}
