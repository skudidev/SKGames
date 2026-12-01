import { TILE, ROOM_W, ROOM_H } from "./Physics.js";
import { Input } from "./Input.js";
import { Prince } from "../entities/Prince.js";
import { Guard } from "../entities/Guard.js";
import { LEVELS, findSpawn, roomLabel } from "../world/levels.js";
import { drawBackdrop, drawRoomTiles, drawPrince, drawGuard, drawGuidance } from "../render/Sprites.js";
import { resolvePrinceStrikes } from "../combat/SwordFight.js";
import { Sfx } from "../audio/Sfx.js";

const TIME_LIMIT = 180 * 60; // long campaign timer for 50 levels

export class Engine {
  constructor({ canvas, onEvent }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.onEvent = onEvent || (() => {});
    this.input = new Input();
    this.sfx = new Sfx();
    this.running = false;
    this.mode = "menu"; // menu | play | paused | win | dead | timeup
    this.levelIndex = 0;
    this.roomKey = "0,0";
    this.map = [];
    this.gatesOpen = new Set();
    this.gateDefs = [];
    this.links = {};
    this.roomHint = "";
    this.roomObjective = "";
    this.roomNum = 1;
    this.roomTotal = 1;
    this.prince = new Prince(96, 288);
    this.guards = [];
    this.particles = [];
    this.looseTimers = new Map();
    this.timeLeft = TIME_LIMIT;
    this.elapsed = 0;
    this.levelsCleared = 0;
    this.camX = 0;
    this.camY = 0;
    this.best = 0;
    this._last = 0;
    this._boundFrame = (t) => this.frame(t);
  }

  start() {
    this.running = true;
    this._last = performance.now();
    requestAnimationFrame(this._boundFrame);
  }

  stop() {
    this.running = false;
    this.input.dispose();
  }

  loadLevel(index) {
    this.levelIndex = index;
    const level = LEVELS[index];
    this.roomKey = level.startRoom;
    this.timeLeft = TIME_LIMIT - this.elapsed;
    this.loadRoom(this.roomKey, true);
    this.mode = "play";
    this.onEvent({ type: "hud" });
  }

  loadRoom(key, fromStart = false) {
    const level = LEVELS[this.levelIndex];
    const room = level.rooms[key];
    if (!room) return;
    this.roomKey = key;
    const raw = room.map;
    this.map = raw.map((row) => row.map((c) => (c === "S" || c === "E" ? "." : c)));
    this.links = room.links || {};
    this.gateDefs = room.gates || [];
    this.roomHint = room.hint || level.hint || "";
    this.roomObjective = room.objective || "";
    const label = roomLabel(level, key);
    this.roomNum = label.roomNum;
    this.roomTotal = label.roomTotal;
    this.gatesOpen = new Set();
    this.looseTimers = new Map();
    this.particles = [];
    this.onEvent({ type: "hud" });

    const spawn = findSpawn(raw, "S");
    // When entering from a side, keep vertical position and place near that edge
    if (!fromStart && this._enterFrom) {
      const keepY = this._enterY != null ? this._enterY : spawn.y;
      if (this._enterFrom === "left") this.prince.setSpawn(TILE * 1.1, keepY);
      else if (this._enterFrom === "right") this.prince.setSpawn(TILE * (ROOM_W - 2.2), keepY);
      else if (this._enterFrom === "up") this.prince.setSpawn(this._enterX ?? spawn.x, TILE * 1.5);
      else if (this._enterFrom === "down") this.prince.setSpawn(this._enterX ?? spawn.x, TILE * (ROOM_H - 2.2));
      else this.prince.setSpawn(spawn.x, spawn.y);
      this.prince.respawn();
    } else {
      this.prince.setSpawn(spawn.x, spawn.y);
      this.prince.respawn();
      if (fromStart) this.prince.hp = this.prince.maxHp;
    }
    this._enterFrom = null;
    this._enterX = null;
    this._enterY = null;

    this.guards = (room.enemies || []).map(
      (e) => new Guard({ x: e.x * TILE + 16, y: e.y * TILE + 48, hp: e.hp, skill: e.skill })
    );
  }

  tryRoomTransition() {
    const p = this.prince;
    let dir = null;
    // Physics treats map OOB as solid, so trigger while still inside the edge tiles.
    if (p.x < TILE * 0.35 && this.links.left) dir = "left";
    else if (p.x + p.w > ROOM_W * TILE - TILE * 0.35 && this.links.right) dir = "right";
    else if (p.y - p.h < TILE * 0.35 && this.links.up) dir = "up";
    else if (p.y > ROOM_H * TILE - TILE * 0.35 && this.links.down) dir = "down";
    if (!dir || !this.links[dir]) {
      // clamp soft death on void
      if (p.y > ROOM_H * TILE + 80) {
        this.killPrince("fall");
      }
      return;
    }
    const opposite = { left: "right", right: "left", up: "down", down: "up" };
    this._enterFrom = opposite[dir];
    this._enterX = this.prince.x;
    this._enterY = this.prince.y;
    this.loadRoom(this.links[dir], false);
  }

  updateHazards(dt) {
    const p = this.prince;
    const box = p.bodyBox();
    const cx = Math.floor((p.x + p.w / 2) / TILE);
    const cy = Math.floor((p.y - 4) / TILE);
    const footY = Math.floor(p.y / TILE);

    // plates → gates
    for (const g of this.gateDefs) {
      const [px, py] = g.plate;
      const [gx, gy] = g.gate;
      const onPlate =
        cx === px && (footY === py || cy === py || Math.floor((p.y - 20) / TILE) === py);
      const key = `${gx},${gy}`;
      if (onPlate) {
        if (!this.gatesOpen.has(key)) {
          this.gatesOpen.add(key);
          this.sfx.gate();
          if (this.links?.right) {
            this.roomHint = "Gate open! Walk RIGHT into the next room →";
            this.onEvent({ type: "hud" });
          }
        }
      }
    }

    // spikes — damage, not instant death
    if (this.map[footY]?.[cx] === "^" || this.map[cy]?.[cx] === "^") {
      if ((p.onGround || p.vy > 50) && p.invuln <= 0) {
        p.hurt(1, this.sfx);
        p.vy = -220;
        this.onEvent({ type: "hud" });
        if (p.dead) {
          this.mode = "dead";
          this.onEvent({ type: "dead", reason: "spikes" });
        }
      }
    }

    // potion
    if (this.map[cy]?.[cx] === "+" || this.map[footY]?.[cx] === "+") {
      const ty = this.map[cy]?.[cx] === "+" ? cy : footY;
      this.map[ty][cx] = ".";
      p.heal(1);
      this.sfx.potion();
      this.onEvent({ type: "hud" });
    }

    // loose floors
    const under = this.map[footY]?.[cx];
    if (under === "L" && p.onGround) {
      const k = `${cx},${footY}`;
      const t = (this.looseTimers.get(k) || 0) + dt;
      this.looseTimers.set(k, t);
      if (t > 1.1) {
        this.map[footY][cx] = ".";
        this.looseTimers.delete(k);
        for (let i = 0; i < 10; i++) {
          this.particles.push({
            x: cx * TILE + 24,
            y: footY * TILE + 24,
            vx: (Math.random() - 0.5) * 100,
            vy: Math.random() * 40,
            life: 0.5,
            color: "#78350f",
            s: 4,
          });
        }
      }
    }

    // exit
    if (this.map[cy]?.[cx] === "X" || this.map[footY]?.[cx] === "X") {
      this.completeLevel();
    }
  }

  completeLevel() {
    this.levelsCleared = Math.max(this.levelsCleared, this.levelIndex + 1);
    this.sfx.win();
    // Bonus time between palace floors
    this.elapsed = Math.max(0, this.elapsed - 60);
    if (this.levelIndex >= LEVELS.length - 1) {
      this.mode = "win";
      const clearTime = this.elapsed;
      this.onEvent({ type: "win", clearTime, levels: this.levelsCleared });
    } else {
      const nextIndex = this.levelIndex + 1;
      const next = LEVELS[nextIndex];
      this.mode = "levelClear";
      this.onEvent({
        type: "levelClear",
        level: nextIndex,
        clearedId: this.levelIndex + 1,
        nextId: next.id,
        nextName: next.name,
        total: LEVELS.length,
      });
    }
  }

  advanceToNextLevel() {
    if (this.levelIndex >= LEVELS.length - 1) return;
    this.loadLevel(this.levelIndex + 1);
  }

  killPrince(reason) {
    if (this.prince.dead) return;
    this.prince.hurt(99, this.sfx);
    this.mode = "dead";
    this.onEvent({ type: "dead", reason });
  }

  update(dt) {
    if (this.mode !== "play") return;

    this.elapsed += dt;
    this.timeLeft = TIME_LIMIT - this.elapsed;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.mode = "timeup";
      this.onEvent({ type: "timeup" });
      return;
    }

    const nearGuard = this.guards.some(
      (g) => g.alive && Math.abs(g.x - this.prince.x) < 120 && Math.abs(g.y - this.prince.y) < 40
    );

    const ev = this.prince.update(dt, this.input, this.map, this.gatesOpen, nearGuard);
    if (ev?.jumped) this.sfx.jump();
    if (ev?.landed) this.sfx.land();
    if (ev?.hardLanding) {
      this.prince.hurt(1, this.sfx);
      this.onEvent({ type: "hud" });
      if (this.prince.dead) {
        this.mode = "dead";
        this.onEvent({ type: "dead", reason: "fall" });
        this.input.endFrame();
        return;
      }
    }

    for (const g of this.guards) {
      const ge = g.update(dt, this.prince, this.map, this.gatesOpen);
      if (ge?.clash) {
        this.sfx.clash();
      }
      if (ge?.hitPrince) {
        this.prince.hurt(1, this.sfx);
        this.onEvent({ type: "hud" });
        if (this.prince.dead) {
          this.mode = "dead";
          this.onEvent({ type: "dead", reason: "guard" });
          return;
        }
      }
    }

    if (this.prince.fighting || this.prince.strikeTimer > 0) {
      resolvePrinceStrikes(this.prince, this.guards, this.sfx, this.particles);
    }

    this.updateHazards(dt);
    this.tryRoomTransition();
    this.input.endFrame();

    for (const p of this.particles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 120 * dt;
      p.life -= dt;
    }
    this.particles = this.particles.filter((p) => p.life > 0);

    // camera soft follow within room
    const targetX = this.prince.x - this.canvas.clientWidth / (2 * this._scale());
    this.camX += (Math.max(0, Math.min(ROOM_W * TILE - this.canvas.clientWidth / this._scale(), targetX)) - this.camX) * 0.12;
    this.camY = 0;
  }

  _scale() {
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    return Math.min(w / (ROOM_W * TILE), h / (ROOM_H * TILE));
  }

  draw() {
    const ctx = this.ctx;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = Math.max(1, this.canvas.clientWidth);
    const cssH = Math.max(1, this.canvas.clientHeight);
    const bw = Math.floor(cssW * dpr);
    const bh = Math.floor(cssH * dpr);
    if (this.canvas.width !== bw || this.canvas.height !== bh) {
      this.canvas.width = bw;
      this.canvas.height = bh;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const scale = this._scale();

    drawBackdrop(ctx, cssW, cssH, this.elapsed, this.camX * scale);

    if (!this.map?.length) {
      ctx.fillStyle = "#fde68a";
      ctx.font = "bold 18px Nunito,sans-serif";
      ctx.fillText("Loading palace…", 24, cssH / 2);
      return;
    }

    ctx.save();
    const ox = (cssW - ROOM_W * TILE * scale) / 2;
    const oy = (cssH - ROOM_H * TILE * scale) / 2;
    ctx.translate(ox, oy);
    ctx.scale(scale, scale);

    // room depth shadow
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.fillRect(6, 8, ROOM_W * TILE + 8, ROOM_H * TILE + 8);
    ctx.fillStyle = "rgba(15,23,42,0.5)";
    ctx.fillRect(-4, -4, ROOM_W * TILE + 8, ROOM_H * TILE + 8);

    drawRoomTiles(ctx, this.map, this.gatesOpen, this.elapsed, this.particles, this.gateDefs);

    for (const g of this.guards) {
      if (!g.alive) continue;
      drawGuard(ctx, g.x + g.w / 2, g.y, g.facing, g.anim, g.frame, g.fighting);
    }

    if (!this.prince.dead || this.mode === "dead") {
      if (this.prince.invuln <= 0 || Math.floor(this.elapsed * 20) % 2 === 0) {
        drawPrince(
          ctx,
          this.prince.x + this.prince.w / 2,
          this.prince.y,
          this.prince.facing,
          this.prince.anim,
          this.prince.frame,
          this.prince.fighting
        );
      }
    }

    drawGuidance(ctx, {
      map: this.map,
      gatesOpen: this.gatesOpen,
      gateDefs: this.gateDefs,
      objective: this.roomObjective,
      links: this.links,
      time: this.elapsed,
      princeX: this.prince.x,
      princeY: this.prince.y,
    });

    ctx.restore();
  }

  frame(now) {
    if (!this.running) return;
    const dt = Math.min(0.05, (now - this._last) / 1000);
    this._last = now;
    try {
      this.update(dt);
      this.draw();
    } catch (err) {
      console.error("Palace Runner frame error", err);
      this._lastDrawError = String(err?.message || err);
    }
    if (this.mode === "play" && Math.floor(this.elapsed) !== Math.floor(this.elapsed - dt)) {
      this.onEvent({ type: "hud" });
    }
    requestAnimationFrame(this._boundFrame);
  }

  formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, "0")}`;
  }
}

export { LEVELS, TIME_LIMIT };
