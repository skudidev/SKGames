/**
 * Keyboard + optional on-screen touch controls for Neon Bay.
 */
export class Input {
  constructor() {
    this.keys = Object.create(null);
    this._bound = false;
    this._onKeyDown = (e) => {
      this.keys[e.code] = true;
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
        e.preventDefault();
      }
    };
    this._onKeyUp = (e) => {
      this.keys[e.code] = false;
    };
  }

  bind() {
    if (this._bound) return;
    window.addEventListener("keydown", this._onKeyDown);
    window.addEventListener("keyup", this._onKeyUp);
    this._bound = true;
  }

  unbind() {
    if (!this._bound) return;
    window.removeEventListener("keydown", this._onKeyDown);
    window.removeEventListener("keyup", this._onKeyUp);
    this._bound = false;
  }

  bindTouch(root) {
    const set = (code, down) => {
      this.keys[code] = down;
    };
    root.querySelectorAll("[data-dir], [data-act]").forEach((btn) => {
      const codeMap = {
        up: "KeyW",
        down: "KeyS",
        left: "KeyA",
        right: "KeyD",
        enter: "KeyE",
        jump: "Space",
        boost: "ShiftLeft",
      };
      const key = btn.dataset.dir || btn.dataset.act;
      const code = codeMap[key];
      if (!code) return;
      const start = (e) => {
        e.preventDefault();
        set(code, true);
      };
      const end = (e) => {
        e.preventDefault();
        set(code, false);
      };
      btn.addEventListener("pointerdown", start);
      btn.addEventListener("pointerup", end);
      btn.addEventListener("pointerleave", end);
      btn.addEventListener("pointercancel", end);
    });
  }

  get moveX() {
    let x = 0;
    if (this.keys.KeyA || this.keys.ArrowLeft) x -= 1;
    if (this.keys.KeyD || this.keys.ArrowRight) x += 1;
    return x;
  }

  get moveZ() {
    let z = 0;
    if (this.keys.KeyW || this.keys.ArrowUp) z -= 1;
    if (this.keys.KeyS || this.keys.ArrowDown) z += 1;
    return z;
  }

  get jump() {
    return !!(this.keys.Space);
  }

  get interact() {
    return !!(this.keys.KeyE);
  }

  get boost() {
    return !!(this.keys.ShiftLeft || this.keys.ShiftRight);
  }

  consume(code) {
    if (!this.keys[code]) return false;
    this.keys[code] = false;
    return true;
  }
}
