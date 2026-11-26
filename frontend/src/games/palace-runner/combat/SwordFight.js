import { rectsOverlap } from "../core/Physics.js";

/** Resolve prince strikes against guards. */
export function resolvePrinceStrikes(prince, guards, sfx, particles) {
  const box = prince.swordBox();
  if (!box) return;
  for (const g of guards) {
    if (!g.alive) continue;
    if (!rectsOverlap(box, g.bodyBox())) continue;
    if (g.fighting && g.strikeTimer > 0) {
      sfx.clash();
      spark(particles, (box.x + g.x) / 2, box.y);
      continue;
    }
    const killed = g.takeHit();
    sfx.clash();
    spark(particles, g.x + 8, g.y - 28);
    if (killed) {
      for (let i = 0; i < 8; i++) {
        particles.push({
          x: g.x + 8,
          y: g.y - 20,
          vx: (Math.random() - 0.5) * 80,
          vy: -40 - Math.random() * 60,
          life: 0.6,
          color: "#94a3b8",
          s: 3,
        });
      }
    }
    prince.strikeTimer = Math.min(prince.strikeTimer, 0.1);
    break;
  }
}

function spark(particles, x, y) {
  for (let i = 0; i < 6; i++) {
    particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 120,
      vy: (Math.random() - 0.5) * 120,
      life: 0.35,
      color: "#fde68a",
      s: 2,
    });
  }
}
