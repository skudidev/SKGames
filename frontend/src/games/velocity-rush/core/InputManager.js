/**
 * Device-Agnostic Input Manager for Velocity Rush 3D
 * (Combines Keyboard + Multi-Touch Driving Pedals seamlessly).
 * Left/right steering is ramped for smooth, responsive turns.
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
    this.smoothedSteer = 0;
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

  getDrivingInput(dt = 1 / 60) {
    const throttle =
      this.keys.has("KeyW") || this.keys.has("ArrowUp") || this.touchState.gas ? 1 : 0;
    const brake =
      this.keys.has("KeyS") || this.keys.has("ArrowDown") || this.touchState.brake ? 1 : 0;

    let targetSteer = 0;
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft") || this.touchState.left) {
      targetSteer += 1;
    }
    if (this.keys.has("KeyD") || this.keys.has("ArrowRight") || this.touchState.right) {
      targetSteer -= 1;
    }
    targetSteer = Math.max(-1, Math.min(1, targetSteer));

    // Smooth engagement into a turn, slightly snappier release / direction change
    const engaging =
      Math.abs(targetSteer) > 0.01 &&
      Math.sign(targetSteer) === Math.sign(this.smoothedSteer || targetSteer) &&
      Math.abs(targetSteer) >= Math.abs(this.smoothedSteer);
    const steerRate = engaging ? 7.2 : 12.5;
    const alpha = 1 - Math.exp(-steerRate * Math.max(0.001, dt));
    this.smoothedSteer += (targetSteer - this.smoothedSteer) * alpha;
    if (Math.abs(this.smoothedSteer) < 0.008 && targetSteer === 0) {
      this.smoothedSteer = 0;
    }

    const handbrake = this.keys.has("Space") || this.touchState.drift;
    return {
      throttle,
      brake,
      steer: Math.max(-1, Math.min(1, this.smoothedSteer)),
      handbrake
    };
  }

  clear() {
    this.keys.clear();
    this.smoothedSteer = 0;
    this.touchState = { left: false, right: false, gas: false, brake: false, drift: false };
  }

  dispose() {
    window.removeEventListener("keydown", this._onKeyDown);
    window.removeEventListener("keyup", this._onKeyUp);
  }
}
