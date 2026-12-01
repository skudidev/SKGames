/**
 * Interactive 7-step Beginner Tutorial for Blockwood.
 */

const STEPS = [
  {
    id: "move",
    title: "1. Move Around",
    text: "Use W, A, S, D keys to walk around. Hold Shift to walk faster and press Space to jump!"
  },
  {
    id: "look",
    title: "2. Look Around",
    text: "Click the game screen and move your mouse to look around the 3D world."
  },
  {
    id: "select",
    title: "3. Select a Block",
    text: "Press keys 1–9 or scroll your mouse wheel to pick a block in your bottom hotbar."
  },
  {
    id: "place",
    title: "4. Place a Block",
    text: "Aim at the ground or a wall and Right-Click to place your selected block!"
  },
  {
    id: "break",
    title: "5. Remove a Block",
    text: "Aim at any block nearby and Left-Click to remove it (and collect it in Survival Mode)."
  },
  {
    id: "inventory",
    title: "6. Open Inventory & Crafting",
    text: "Press E for Inventory or C for Crafting to organize blocks and craft new items!"
  },
  {
    id: "save",
    title: "7. Save Your World",
    text: "Blockwood autosaves every 25 seconds! You can also press Esc anytime to Save & Exit."
  }
];

export class TutorialOverlay {
  constructor({ completed = false, onComplete, onSkip }) {
    this.completed = completed;
    this.stepIndex = 0;
    this.shown = false;
    this.onComplete = onComplete || (() => {});
    this.onSkip = onSkip || (() => {});

    this.el = document.createElement("div");
    this.el.className = "bw-tutorial-card";
    this.el.style.display = "none";
    this.render();
  }

  toggle() {
    if (this.shown) {
      this.hide();
      return;
    }
    this.shown = true;
    this.el.style.display = "block";
    this.render();
  }

  hide() {
    this.shown = false;
    this.el.style.display = "none";
  }

  mount(parent) {
    parent.appendChild(this.el);
  }

  replay() {
    this.completed = false;
    this.stepIndex = 0;
    this.shown = true;
    this.el.style.display = "block";
    this.render();
  }

  recordAction(actionId) {
    if (this.completed) return;
    const current = STEPS[this.stepIndex];
    if (current && current.id === actionId) {
      this.nextStep();
    }
  }

  nextStep() {
    if (this.stepIndex + 1 < STEPS.length) {
      this.stepIndex += 1;
      this.render();
    } else {
      this.completed = true;
      this.hide();
      this.onComplete();
    }
  }

  skip() {
    this.completed = true;
    this.hide();
    this.onSkip();
  }

  render() {
    const step = STEPS[this.stepIndex];
    this.el.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;">
        <span style="font-size:0.74rem;font-weight:900;color:#0284c7;text-transform:uppercase;">
          Tutorial • Step ${this.stepIndex + 1} / ${STEPS.length}
        </span>
        <span style="display:flex;gap:8px;">
          <button id="tut-collapse" style="border:none;background:transparent;color:#0369a1;font-weight:800;cursor:pointer;font-size:0.78rem;">
            Hide
          </button>
          <button id="tut-skip" style="border:none;background:transparent;color:#64748b;font-weight:800;cursor:pointer;font-size:0.78rem;">
            Skip
          </button>
        </span>
      </div>
      <h4 style="margin:0 0 6px;font-size:1.02rem;font-weight:900;">${step.title}</h4>
      <p style="margin:0 0 12px;font-size:0.86rem;line-height:1.45;color:#475569;">${step.text}</p>
      <div style="display:flex;justify-content:flex-end;">
        <button id="tut-next" class="btn btn-sky btn-sm">
          ${this.stepIndex + 1 === STEPS.length ? "Finish!" : "Next →"}
        </button>
      </div>
    `;
    this.el.querySelector("#tut-collapse").addEventListener("click", () => this.hide());
    this.el.querySelector("#tut-skip").addEventListener("click", () => this.skip());
    this.el.querySelector("#tut-next").addEventListener("click", () => this.nextStep());
  }

  dispose() {
    this.el.remove();
  }
}
