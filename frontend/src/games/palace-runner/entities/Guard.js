import { TILE, resolveActor, rectsOverlap } from "../core/Physics.js";

export class Guard {
  constructor({ x, y, hp = 1, skill = 0.22 }) {
    this.x = x;
    this.y = y;
    this.w = 18;
    this.h = 42;
    this.vx = 0;
    this.vy = 0;
    this.facing = -1;
    this.onGround = false;
    this.hp = hp;
    this.maxHp = hp;
    this.skill = skill;
    this.anim = "idle";
    this.frame = 0;
    this.fighting = false;
    this.strikeTimer = 0;
    this.cooldown = 0;
    this.alive = true;
    this.patrolDir = -1;
  }

  update(dt, prince, map, gatesOpen) {
    if (!this.alive) return null;
    this.frame += dt * 8;
    if (this.strikeTimer > 0) this.strikeTimer -= dt;
    if (this.cooldown > 0) this.cooldown -= dt;

    const dx = prince.x - this.x;
    const dist = Math.abs(dx);
    const sameFloor = Math.abs(prince.y - this.y) < 30;

    if (sameFloor && dist < 120) {
      this.fighting = true;
      this.facing = dx >= 0 ? 1 : -1;
      if (dist > 42) {
        this.vx = this.facing * 48;
        this.anim = "walk";
      } else {
        this.vx = 0;
        this.anim = "fight";
        // Slower, more telegraphable attacks
        if (this.cooldown <= 0 && Math.random() < this.skill * dt * 1.6) {
          this.strikeTimer = 0.38;
          this.cooldown = 1.15 + Math.random() * 0.5;
          this.anim = "strike";
        }
      }
    } else {
      this.fighting = false;
      this.vx = this.patrolDir * 36;
      this.anim = "walk";
      this.facing = this.patrolDir;
    }

    this.vy += 860 * dt;
    if (this.vy > 500) this.vy = 500;
    const beforeX = this.x;
    resolveActor(this, map, gatesOpen, dt);
    if (Math.abs(this.x - beforeX) < 0.5 && !this.fighting) {
      this.patrolDir *= -1;
    }

    // Attack window is short and forgiving if player is fighting
    if (this.strikeTimer > 0.18 && this.strikeTimer < 0.3) {
      const box = this.swordBox();
      if (!box) return null;
      if (rectsOverlap(box, prince.bodyBox())) {
        if (prince.fighting) {
          if (prince.strikeTimer > 0 || Math.random() < 0.65) return { clash: true };
        }
        return { hitPrince: true };
      }
    }
    return null;
  }

  takeHit() {
    this.hp -= 1;
    if (this.hp <= 0) {
      this.alive = false;
      return true;
    }
    this.cooldown = 0.65;
    return false;
  }

  bodyBox() {
    return { x: this.x, y: this.y - this.h, w: this.w, h: this.h };
  }

  swordBox() {
    if (this.strikeTimer <= 0) return null;
    const reach = 24;
    return {
      x: this.facing > 0 ? this.x + this.w : this.x - reach,
      y: this.y - 36,
      w: reach,
      h: 16,
    };
  }
}
