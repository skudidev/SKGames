import { TILE, resolveActor } from "../core/Physics.js";

export class Prince {
  constructor(x, y) {
    this.spawnX = x;
    this.spawnY = y;
    this.x = x;
    this.y = y;
    this.w = 18;
    this.h = 42;
    this.vx = 0;
    this.vy = 0;
    this.facing = 1;
    this.onGround = false;
    this.canHang = false;
    this.hanging = false;
    this.hangTile = null;
    this.anim = "idle";
    this.frame = 0;
    this.hp = 5;
    this.maxHp = 5;
    this.invuln = 0;
    this.fighting = false;
    this.strikeTimer = 0;
    this.dead = false;
    this.fallStartY = y;
    this.coyote = 0;
    this.jumpBuffer = 0;
  }

  respawn() {
    this.x = this.spawnX;
    this.y = this.spawnY;
    this.vx = 0;
    this.vy = 0;
    this.hanging = false;
    this.fighting = false;
    this.dead = false;
    this.anim = "idle";
    this.invuln = 1.4;
    this.coyote = 0;
    this.jumpBuffer = 0;
  }

  setSpawn(x, y) {
    this.spawnX = x;
    this.spawnY = y;
    this.x = x;
    this.y = y;
  }

  hurt(amount, sfx) {
    if (this.invuln > 0 || this.dead) return;
    this.hp -= amount;
    this.invuln = 1.6;
    sfx?.hurt();
    if (this.hp <= 0) {
      this.hp = 0;
      this.dead = true;
    }
  }

  heal(n) {
    this.hp = Math.min(this.maxHp, this.hp + n);
  }

  update(dt, input, map, gatesOpen, nearGuard) {
    if (this.dead) return null;
    this.frame += dt * 12;
    if (this.invuln > 0) this.invuln -= dt;
    if (this.strikeTimer > 0) this.strikeTimer -= dt;
    if (this.coyote > 0) this.coyote -= dt;
    if (this.jumpBuffer > 0) this.jumpBuffer -= dt;
    if (input.jumpPressed) this.jumpBuffer = 0.14;

    if (nearGuard && (input.sword || input.down)) {
      this.fighting = true;
    } else if (!nearGuard) {
      this.fighting = false;
    }

    if (this.hanging) {
      this.vx = 0;
      this.vy = 0;
      this.anim = "hang";
      if (input.jumpPressed || input.up) {
        this.hanging = false;
        this.y = this.hangTile.y * TILE;
        this.x = this.hangTile.x * TILE + (this.facing > 0 ? -this.w : TILE);
        this.onGround = true;
        this.anim = "climb";
      } else if (input.down) {
        this.hanging = false;
        this.vy = 60;
      }
      return null;
    }

    let result = null;
    const accel = 1400;
    const maxSpeed = input.careful ? 90 : 195;
    const friction = this.onGround ? 1600 : 400;

    if (this.fighting) {
      this.anim = this.strikeTimer > 0 ? "strike" : "fight";
      if (input.left) {
        this.facing = -1;
        this.vx = -70;
      } else if (input.right) {
        this.facing = 1;
        this.vx = 70;
      } else {
        this.vx *= Math.max(0, 1 - 8 * dt);
      }
      if ((input.sword || input.jumpPressed) && this.strikeTimer <= 0) {
        this.strikeTimer = 0.28;
        this.anim = "strike";
      }
      this.vy += 820 * dt;
      if (this.vy > 480) this.vy = 480;
      resolveActor(this, map, gatesOpen, dt);
      if (this.onGround) this.coyote = 0.12;
      return null;
    }

    let wish = 0;
    if (input.left) {
      wish = -1;
      this.facing = -1;
    }
    if (input.right) {
      wish = 1;
      this.facing = 1;
    }

    if (wish !== 0) {
      this.vx += wish * accel * dt;
      if (Math.abs(this.vx) > maxSpeed) this.vx = Math.sign(this.vx) * maxSpeed;
    } else if (this.onGround) {
      const s = Math.sign(this.vx);
      this.vx -= s * friction * dt;
      if (Math.sign(this.vx) !== s) this.vx = 0;
    } else {
      this.vx *= Math.max(0, 1 - 1.2 * dt);
    }

    if (input.down && this.onGround) {
      this.anim = "crouch";
      this.vx *= 0.55;
    } else if (!this.onGround) {
      this.anim = this.vy < 0 ? "jump" : "fall";
    } else if (Math.abs(this.vx) > 120) {
      this.anim = "run";
    } else if (Math.abs(this.vx) > 18) {
      this.anim = "walk";
    } else {
      this.anim = "idle";
    }

    const canJump = (this.onGround || this.coyote > 0) && !input.down;
    if (this.jumpBuffer > 0 && canJump) {
      this.vy = -390;
      this.onGround = false;
      this.coyote = 0;
      this.jumpBuffer = 0;
      this.fallStartY = this.y;
      this.anim = "jump";
      result = { jumped: true };
    } else {
      // variable jump cut for smoother feel
      if (!input.jumpHeld && this.vy < -120) this.vy += 900 * dt;
      this.vy += 860 * dt;
    }
    if (this.vy > 500) this.vy = 500;

    const wasGround = this.onGround;
    const prevY = this.y;
    resolveActor(this, map, gatesOpen, dt);

    if (this.onGround) this.coyote = 0.14;
    else if (wasGround) this.coyote = 0.14;

    if (!wasGround && this.onGround) {
      const fall = this.y - this.fallStartY;
      // Only punish very hard falls
      if (fall > TILE * 4.5) {
        result = { hardLanding: true, fallDist: fall };
      } else if (!result) {
        result = { landed: true };
      }
    }
    if (!this.onGround) {
      if (this.vy > 0 && this.y < this.fallStartY) this.fallStartY = prevY;
      if (this.canHang && (input.up || input.jumpHeld)) {
        this.hanging = true;
        this.x =
          this.hangTile.x * TILE + (this.facing > 0 ? -4 : TILE - this.w + 4);
        this.y = this.hangTile.y * TILE + 4;
        this.vx = 0;
        this.vy = 0;
        this.anim = "hang";
      }
    } else {
      this.fallStartY = this.y;
    }
    return result;
  }

  bodyBox() {
    return { x: this.x, y: this.y - this.h, w: this.w, h: this.h };
  }

  swordBox() {
    if (this.strikeTimer <= 0 && this.anim !== "strike") return null;
    const reach = 30;
    return {
      x: this.facing > 0 ? this.x + this.w : this.x - reach,
      y: this.y - 36,
      w: reach,
      h: 16,
    };
  }
}
