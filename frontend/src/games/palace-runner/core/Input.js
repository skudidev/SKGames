/**
 * Keyboard + on-screen touch input for Palace Runner.
 */
export class Input {
  constructor() {
    this.keys = Object.create(null);
    this.touch = { left: false, right: false, up: false, down: false, jump: false, sword: false };
    this._prevJump = false;
    this._jumpPressed = false;
    this._onKeyDown = (e) => {
      this.keys[e.code] = true;
      this.keys[e.key] = true;
      if (
        ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code) ||
        ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)
      ) {
        e.preventDefault();
      }
    };
    this._onKeyUp = (e) => {
      this.keys[e.code] = false;
      this.keys[e.key] = false;
    };
    window.addEventListener("keydown", this._onKeyDown);
    window.addEventListener("keyup", this._onKeyUp);
  }

  /** Call once per frame after reading jumpPressed. */
  endFrame() {
    this._prevJump = this.jumpHeld;
  }

  bindTouch(root) {
    const set = (name, val) => {
      this.touch[name] = val;
    };
    root.querySelectorAll("[data-dir]").forEach((btn) => {
      const dir = btn.dataset.dir;
      const down = (e) => {
        e.preventDefault();
        set(dir, true);
      };
      const up = (e) => {
        e.preventDefault();
        set(dir, false);
      };
      btn.addEventListener("pointerdown", down);
      btn.addEventListener("pointerup", up);
      btn.addEventListener("pointerleave", up);
      btn.addEventListener("pointercancel", up);
    });
    root.querySelectorAll("[data-act]").forEach((btn) => {
      const act = btn.dataset.act;
      const down = (e) => {
        e.preventDefault();
        set(act, true);
      };
      const up = (e) => {
        e.preventDefault();
        set(act, false);
      };
      btn.addEventListener("pointerdown", down);
      btn.addEventListener("pointerup", up);
      btn.addEventListener("pointerleave", up);
      btn.addEventListener("pointercancel", up);
    });
  }

  get left() {
    return !!(
      this.keys.ArrowLeft ||
      this.keys.KeyA ||
      this.keys.a ||
      this.keys.A ||
      this.touch.left
    );
  }
  get right() {
    return !!(
      this.keys.ArrowRight ||
      this.keys.KeyD ||
      this.keys.d ||
      this.keys.D ||
      this.touch.right
    );
  }
  get up() {
    return !!(
      this.keys.ArrowUp ||
      this.keys.KeyW ||
      this.keys.w ||
      this.keys.W ||
      this.touch.up
    );
  }
  get down() {
    return !!(
      this.keys.ArrowDown ||
      this.keys.KeyS ||
      this.keys.s ||
      this.keys.S ||
      this.touch.down
    );
  }
  get jumpHeld() {
    return !!(
      this.keys.Space ||
      this.keys[" "] ||
      this.keys.KeyZ ||
      this.keys.z ||
      this.keys.Z ||
      this.touch.jump ||
      this.up
    );
  }
  get jump() {
    return this.jumpHeld;
  }
  get jumpPressed() {
    return this.jumpHeld && !this._prevJump;
  }
  get sword() {
    return !!(this.keys.KeyX || this.keys.ControlLeft || this.keys.ControlRight || this.touch.sword);
  }
  get careful() {
    return !!(this.keys.ShiftLeft || this.keys.ShiftRight);
  }

  dispose() {
    window.removeEventListener("keydown", this._onKeyDown);
    window.removeEventListener("keyup", this._onKeyUp);
  }
}
