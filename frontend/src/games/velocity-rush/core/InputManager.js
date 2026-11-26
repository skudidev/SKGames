/**
 * Device-Agnostic Input Manager for Velocity Rush 3D
 * (Combines Keyboard + Multi-Touch Driving Pedals seamlessly).
 */

export class InputManager {
  constructor({ onPause, onCameraToggle, onReset } = {}) {
    this.keys = new Set();
    this.touchState = {
      left: false,
      right: false,
      gas: false,
      brake: false,
      drift: false
    };
    this.onPause = onPause || (() => {});
    this.onCameraToggle = onCameraToggle || (() => {});
    this.onReset = onReset || (() => {});

    this._onKeyDown = (e) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
        e.preventDefault();
      }
      if (!this.keys.has(e.code)) {
        if (e.code === "Escape") this.onPause();
        else if (e.code === "KeyC") this.onCameraToggle();
        else if (e.code === "KeyR") this.onReset();
      }
      this.keys.add(e.code);
    };

    this._onKeyUp = (e) => {
      this.keys.delete(e.code);
    };

    window.addEventListener("keydown", this._onKeyDown);
    window.addEventListener("keyup", this._onKeyUp);
  }

  setTouchControl(controlKey, pressed) {
    if (controlKey in this.touchState) {
      this.touchState[controlKey] = Boolean(pressed);
    }
  }

  getDrivingInput() {
    const throttle =
      this.keys.has("KeyW") || this.keys.has("ArrowUp") || this.touchState.gas ? 1 : 0;
    const brake =
      this.keys.has("KeyS") || this.keys.has("ArrowDown") || this.touchState.brake ? 1 : 0;
    let steer = 0;
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft") || this.touchState.left) steer += 1;
    if (this.keys.has("KeyD") || this.keys.has("ArrowRight") || this.touchState.right) steer -= 1;
    const handbrake = this.keys.has("Space") || this.touchState.drift;
    return { throttle, brake, steer: Math.max(-1, Math.min(1, steer)), handbrake };
  }

  clear() {
    this.keys.clear();
    this.touchState = { left: false, right: false, gas: false, brake: false, drift: false };
  }

  dispose() {
    window.removeEventListener("keydown", this._onKeyDown);
    window.removeEventListener("keyup", this._onKeyUp);
  }
}
