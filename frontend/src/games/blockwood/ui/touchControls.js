/**
 * Multi-Touch Virtual Controls for Blockwood (Phones, Tablets, iPads & Touch Laptops).
 * - Left virtual thumbstick for smooth walking/sprinting
 * - Canvas touch-drag for smooth camera look
 * - Right-side Jump, Place & Break action buttons
 */

export class BlockwoodTouchControls {
  constructor({ root, canvas, player, onBreakBlock, onPlaceBlock, onFirstMove }) {
    this.root = root;
    this.canvas = canvas;
    this.player = player;
    this.onBreakBlock = onBreakBlock || (() => {});
    this.onPlaceBlock = onPlaceBlock || (() => {});
    this.onFirstMove = onFirstMove || (() => {});

    this.visible = false;
    this.stickPointerId = null;
    this.lookPointerId = null;
    this.lookLast = { x: 0, y: 0 };

    this.el = document.createElement("div");
    this.el.className = "bw-touch-layer";
    this.el.style.display = "none";
    this.el.innerHTML = `
      <div class="bw-joystick-base" id="bw-joy-base">
        <div class="bw-joystick-knob" id="bw-joy-knob"></div>
      </div>

      <div class="bw-touch-actions">
        <button type="button" class="bw-touch-btn bw-touch-jump" id="bw-t-jump">⬆ Jump</button>
        <div class="bw-touch-row">
          <button type="button" class="bw-touch-btn bw-touch-break" id="bw-t-break">⛏️ Break</button>
          <button type="button" class="bw-touch-btn bw-touch-place" id="bw-t-place">🧱 Place</button>
        </div>
      </div>
    `;
    this.root.appendChild(this.el);

    this.joyBase = this.el.querySelector("#bw-joy-base");
    this.joyKnob = this.el.querySelector("#bw-joy-knob");
    this.btnJump = this.el.querySelector("#bw-t-jump");
    this.btnBreak = this.el.querySelector("#bw-t-break");
    this.btnPlace = this.el.querySelector("#bw-t-place");

    this._bindEvents();
  }

  setVisible(show) {
    this.visible = Boolean(show);
    this.el.style.display = this.visible ? "block" : "none";
    if (!this.visible) {
      this._resetStick();
    }
  }

  _resetStick() {
    this.stickPointerId = null;
    this.joyKnob.style.transform = "translate(0px, 0px)";
    this.player.setTouchMove({ forward: 0, right: 0, sprint: false });
  }

  _updateStickFromEvent(e) {
    const rect = this.joyBase.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.42;

    let dx = e.clientX - cx;
    let dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }

    this.joyKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    const normX = dx / maxR;
    const normY = -dy / maxR; // up is forward (+1)
    this.player.setTouchMove({
      forward: Math.abs(normY) < 0.12 ? 0 : normY,
      right: Math.abs(normX) < 0.12 ? 0 : normX,
      sprint: dist >= maxR * 0.88
    });
    if (dist > maxR * 0.2) this.onFirstMove();
  }

  _bindEvents() {
    this._onJoyDown = (e) => {
      e.preventDefault();
      this.stickPointerId = e.pointerId;
      this.joyBase.setPointerCapture?.(e.pointerId);
      this._updateStickFromEvent(e);
    };
    this._onJoyMove = (e) => {
      if (e.pointerId !== this.stickPointerId) return;
      e.preventDefault();
      this._updateStickFromEvent(e);
    };
    this._onJoyUp = (e) => {
      if (e.pointerId !== this.stickPointerId) return;
      this._resetStick();
    };

    this.joyBase.addEventListener("pointerdown", this._onJoyDown);
    this.joyBase.addEventListener("pointermove", this._onJoyMove);
    this.joyBase.addEventListener("pointerup", this._onJoyUp);
    this.joyBase.addEventListener("pointercancel", this._onJoyUp);

    // Jump hold
    this.btnJump.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      this.player.setTouchMove({ jump: true });
    });
    const releaseJump = () => this.player.setTouchMove({ jump: false });
    this.btnJump.addEventListener("pointerup", releaseJump);
    this.btnJump.addEventListener("pointercancel", releaseJump);

    // Break & Place buttons
    this.btnBreak.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      this.onBreakBlock();
    });
    this.btnPlace.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      this.onPlaceBlock();
    });

    // Touch drag anywhere on canvas rotates camera look smoothly
    this._onCanvasPointerDown = (e) => {
      if (e.pointerType === "mouse") return;
      if (!this.player.enabled) return;
      this.lookPointerId = e.pointerId;
      this.lookLast = { x: e.clientX, y: e.clientY };
    };
    this._onCanvasPointerMove = (e) => {
      if (e.pointerId !== this.lookPointerId || !this.player.enabled) return;
      const dx = e.clientX - this.lookLast.x;
      const dy = e.clientY - this.lookLast.y;
      this.lookLast = { x: e.clientX, y: e.clientY };
      this.player.applyLookDelta(dx * 1.65, dy * 1.65);
    };
    this._onCanvasPointerUp = (e) => {
      if (e.pointerId === this.lookPointerId) {
        this.lookPointerId = null;
      }
    };

    this.canvas.addEventListener("pointerdown", this._onCanvasPointerDown);
    window.addEventListener("pointermove", this._onCanvasPointerMove);
    window.addEventListener("pointerup", this._onCanvasPointerUp);
    window.addEventListener("pointercancel", this._onCanvasPointerUp);
  }

  dispose() {
    this.canvas.removeEventListener("pointerdown", this._onCanvasPointerDown);
    window.removeEventListener("pointermove", this._onCanvasPointerMove);
    window.removeEventListener("pointerup", this._onCanvasPointerUp);
    window.removeEventListener("pointercancel", this._onCanvasPointerUp);
    this.el.remove();
  }
}
