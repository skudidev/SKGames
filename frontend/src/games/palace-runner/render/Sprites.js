import { PALETTE as P } from "./Palette.js";

const DEPTH = 10; // faux-3D extrusion depth

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function drawBlock3D(ctx, x, y, w, h, top, face, side) {
  // Right/side face
  ctx.fillStyle = side;
  ctx.beginPath();
  ctx.moveTo(x + w, y);
  ctx.lineTo(x + w + DEPTH, y - DEPTH * 0.55);
  ctx.lineTo(x + w + DEPTH, y + h - DEPTH * 0.55);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fill();

  // Top face
  ctx.fillStyle = top;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + DEPTH, y - DEPTH * 0.55);
  ctx.lineTo(x + w + DEPTH, y - DEPTH * 0.55);
  ctx.lineTo(x + w, y);
  ctx.closePath();
  ctx.fill();

  // Front face
  ctx.fillStyle = face;
  ctx.fillRect(x, y, w, h);

  // Specular edge
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.fillRect(x, y, w, 3);
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.fillRect(x, y + h - 4, w, 4);
}

export function drawPrince(ctx, x, y, facing, anim, frame, fighting) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing < 0 ? -1 : 1, 1);

  const bob = anim === "run" || anim === "walk" ? Math.sin(frame * 0.9) * 2 : 0;
  const crouch = anim === "crouch" || anim === "fight" ? 7 : 0;
  const legPhase = anim === "run" || anim === "walk" ? Math.sin(frame * 1.1) : 0;

  // soft ground shadow
  ctx.fillStyle = "rgba(0,0,0,0.28)";
  ctx.beginPath();
  ctx.ellipse(0, 2, 12, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // legs with thickness
  ctx.strokeStyle = P.princeShade;
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-1, -10 - crouch + bob);
  ctx.lineTo(-5 - legPhase * 6, 1);
  ctx.moveTo(1, -10 - crouch + bob);
  ctx.lineTo(5 + legPhase * 6, 1);
  ctx.stroke();
  ctx.strokeStyle = P.prince;
  ctx.lineWidth = 3;
  ctx.stroke();

  // torso gradient look
  const tg = ctx.createLinearGradient(-8, -36, 8, -10);
  tg.addColorStop(0, P.prince);
  tg.addColorStop(1, P.princeShade);
  ctx.fillStyle = tg;
  roundRect(ctx, -7, -36 - crouch + bob, 14, 26, 5);
  ctx.fill();
  ctx.fillStyle = P.princeSash;
  roundRect(ctx, -7, -22 - crouch + bob, 14, 5, 2);
  ctx.fill();

  // head
  const hg = ctx.createRadialGradient(-2, -42 - crouch + bob, 1, 0, -40 - crouch + bob, 8);
  hg.addColorStop(0, "#ffffff");
  hg.addColorStop(1, P.princeShade);
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.arc(0, -41 - crouch + bob, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = P.princeHair;
  ctx.beginPath();
  ctx.ellipse(-1, -44 - crouch + bob, 7, 5, -0.3, Math.PI * 1.05, Math.PI * 1.95);
  ctx.fill();

  // arms / sword
  ctx.lineCap = "round";
  if (fighting || anim === "strike") {
    ctx.strokeStyle = P.prince;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(3, -28 - crouch + bob);
    ctx.lineTo(15, -30 - crouch + bob);
    ctx.stroke();
    const swing = anim === "strike" ? 20 + Math.sin(frame * 2.4) * 5 : 17;
    ctx.strokeStyle = P.sword;
    ctx.lineWidth = 3;
    ctx.shadowColor = "rgba(253,230,138,0.55)";
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(15, -30 - crouch + bob);
    ctx.lineTo(15 + swing, -38 - crouch + bob);
    ctx.stroke();
    ctx.shadowBlur = 0;
  } else if (anim === "hang" || anim === "climb") {
    ctx.strokeStyle = P.prince;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-3, -30 + bob);
    ctx.lineTo(-11, -46 + bob);
    ctx.moveTo(3, -30 + bob);
    ctx.lineTo(9, -44 + bob);
    ctx.stroke();
  } else {
    ctx.strokeStyle = P.prince;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-4, -28 + bob);
    ctx.lineTo(-9 - legPhase * 2, -12 + bob);
    ctx.moveTo(4, -28 + bob);
    ctx.lineTo(9 + legPhase * 2, -12 + bob);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawGuard(ctx, x, y, facing, anim, frame, fighting) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing < 0 ? -1 : 1, 1);
  const bob = anim === "walk" ? Math.sin(frame * 0.7) * 1.5 : 0;
  const leg = Math.sin(frame * 0.7) * 5;

  ctx.fillStyle = "rgba(0,0,0,0.28)";
  ctx.beginPath();
  ctx.ellipse(0, 2, 13, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = P.guardShade;
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, -10 + bob);
  ctx.lineTo(-5 - leg, 1);
  ctx.moveTo(0, -10 + bob);
  ctx.lineTo(5 + leg, 1);
  ctx.stroke();
  ctx.strokeStyle = P.guard;
  ctx.lineWidth = 3;
  ctx.stroke();

  const body = ctx.createLinearGradient(-8, -36, 8, -8);
  body.addColorStop(0, P.guard);
  body.addColorStop(1, P.guardShade);
  ctx.fillStyle = body;
  roundRect(ctx, -8, -36 + bob, 16, 26, 4);
  ctx.fill();

  ctx.fillStyle = P.guardHelm;
  roundRect(ctx, -9, -48 + bob, 18, 15, 4);
  ctx.fill();
  ctx.fillStyle = "#38bdf8";
  ctx.globalAlpha = 0.35;
  ctx.fillRect(-6, -44 + bob, 12, 5);
  ctx.globalAlpha = 1;

  ctx.strokeStyle = P.guard;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(3, -28 + bob);
  ctx.lineTo(13, -26 + bob);
  ctx.stroke();
  ctx.strokeStyle = P.sword;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(13, -26 + bob);
  ctx.lineTo(13 + (fighting ? 22 : 15), -33 + bob);
  ctx.stroke();
  ctx.restore();
}

function drawFloatingLabel(ctx, x, y, text, color, time, phase = 0) {
  const bob = Math.sin(time * 3 + phase) * 4;
  ctx.save();
  ctx.font = "bold 11px Nunito,sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  const tw = ctx.measureText(text).width;
  const px = x;
  const py = y + bob;
  ctx.fillStyle = "rgba(15,23,42,0.72)";
  roundRect(ctx, px - tw / 2 - 8, py - 18, tw + 16, 18, 8);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.fillText(text, px, py - 4);
  // pointer
  ctx.beginPath();
  ctx.moveTo(px - 5, py);
  ctx.lineTo(px + 5, py);
  ctx.lineTo(px, py + 7);
  ctx.closePath();
  ctx.fillStyle = "rgba(15,23,42,0.72)";
  ctx.fill();
  ctx.restore();
}

export function drawRoomTiles(ctx, map, gatesOpen, time, particles, gateDefs = []) {
  const H = map.length;
  const W = map[0].length;

  // soft room ambient panel
  ctx.fillStyle = "rgba(28, 15, 8, 0.55)";
  ctx.fillRect(-6, -6, W * 48 + 12, H * 48 + 12);

  for (let ty = 0; ty < H; ty++) {
    for (let tx = 0; tx < W; tx++) {
      const c = map[ty][tx];
      const x = tx * 48;
      const y = ty * 48;
      if (c === "." || c === " " || c === "P" || c === "E" || c === "S") continue;

      if (c === "#" || c === "=") {
        drawBlock3D(ctx, x, y, 48, 48, P.wallLight, P.wall, P.wallDark);
        // carved motif
        ctx.fillStyle = "rgba(255,237,213,0.14)";
        ctx.fillRect(x + 10, y + 14, 28, 4);
        ctx.fillRect(x + 14, y + 26, 20, 4);
        if ((tx + ty) % 2 === 0) {
          ctx.strokeStyle = "rgba(69,26,3,0.35)";
          ctx.strokeRect(x + 8, y + 8, 32, 32);
        }
      } else if (c === "L") {
        drawBlock3D(ctx, x, y + Math.sin(time * 6 + tx) * 1.5, 48, 48, "#a16207", P.wallDark, P.wallDeep);
        ctx.strokeStyle = "rgba(254,243,199,0.25)";
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(x + 6, y + 6, 36, 36);
        ctx.setLineDash([]);
      } else if (c === "^") {
        for (let i = 0; i < 4; i++) {
          const sx = x + 6 + i * 11;
          ctx.fillStyle = P.spikeDark;
          ctx.beginPath();
          ctx.moveTo(sx, y + 48);
          ctx.lineTo(sx + 5, y + 18);
          ctx.lineTo(sx + 10, y + 48);
          ctx.fill();
          ctx.fillStyle = P.spike;
          ctx.beginPath();
          ctx.moveTo(sx + 1, y + 48);
          ctx.lineTo(sx + 5, y + 22);
          ctx.lineTo(sx + 8, y + 48);
          ctx.fill();
        }
      } else if (c === "G") {
        const open = gatesOpen.has(`${tx},${ty}`);
        if (open) {
          drawBlock3D(ctx, x + 16, y, 16, 14, P.gateShine, P.gate, "#020617");
          drawFloatingLabel(ctx, x + 24, y - 6, "OPEN →", "#86efac", time, tx);
        } else {
          // glow so kids notice the closed gate
          const pulse = 0.25 + Math.sin(time * 4) * 0.15;
          ctx.fillStyle = `rgba(148,163,184,${pulse})`;
          ctx.fillRect(x + 4, y - 4, 40, 56);
          drawBlock3D(ctx, x + 12, y, 24, 48, P.gateShine, P.gate, "#020617");
          ctx.fillStyle = P.gateBar;
          for (let i = 0; i < 4; i++) ctx.fillRect(x + 17, y + 8 + i * 10, 14, 3);
          drawFloatingLabel(ctx, x + 24, y - 6, "GATE", "#e2e8f0", time, tx);
        }
      } else if (c === "o") {
        const pulse = 0.35 + Math.sin(time * 5) * 0.25;
        ctx.fillStyle = `rgba(253,224,71,${pulse})`;
        ctx.beginPath();
        ctx.arc(x + 24, y + 34, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(0,0,0,0.25)";
        ctx.fillRect(x + 4, y + 42, 44, 6);
        ctx.fillStyle = P.plate;
        roundRect(ctx, x + 6, y + 38, 36, 10, 3);
        ctx.fill();
        ctx.fillStyle = P.plateOn;
        roundRect(ctx, x + 10, y + 40, 28, 5, 2);
        ctx.fill();
        ctx.strokeStyle = "#fde68a";
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 4, y + 36, 40, 12);
        drawFloatingLabel(ctx, x + 24, y + 8, "STAND HERE", "#fde68a", time, tx);
      } else if (c === "+") {
        const pulse = 0.55 + Math.sin(time * 4) * 0.35;
        ctx.fillStyle = `rgba(134,239,172,${pulse})`;
        ctx.beginPath();
        ctx.arc(x + 24, y + 26, 16, 0, Math.PI * 2);
        ctx.fill();
        const pg = ctx.createLinearGradient(x + 18, y + 16, x + 30, y + 40);
        pg.addColorStop(0, "#bbf7d0");
        pg.addColorStop(1, P.potion);
        ctx.fillStyle = pg;
        roundRect(ctx, x + 18, y + 18, 12, 20, 4);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.fillRect(x + 20, y + 14, 8, 6);
      } else if (c === "X") {
        const pulse = 0.45 + Math.sin(time * 5) * 0.35;
        ctx.fillStyle = `rgba(251,191,36,${pulse})`;
        ctx.beginPath();
        ctx.arc(x + 24, y + 24, 30, 0, Math.PI * 2);
        ctx.fill();
        drawBlock3D(ctx, x + 6, y + 4, 36, 44, "#fde68a", P.exit, P.exitDark);
        ctx.fillStyle = P.exitDark;
        roundRect(ctx, x + 12, y + 12, 24, 30, 3);
        ctx.fill();
        ctx.fillStyle = "#fde68a";
        ctx.beginPath();
        ctx.arc(x + 30, y + 28, 3, 0, Math.PI * 2);
        ctx.fill();
        drawFloatingLabel(ctx, x + 24, y - 4, "EXIT →", "#fbbf24", time, tx);
      } else if (c === "T") {
        ctx.fillStyle = P.wallDeep;
        roundRect(ctx, x + 20, y + 18, 8, 30, 2);
        ctx.fill();
        const flicker = 14 + Math.sin(time * 10 + tx) * 4;
        ctx.fillStyle = "rgba(251,146,60,0.22)";
        ctx.beginPath();
        ctx.arc(x + 24, y + 14, flicker + 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = P.torch;
        ctx.beginPath();
        ctx.arc(x + 24, y + 14, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = P.torchCore;
        ctx.beginPath();
        ctx.arc(x + 24, y + 13, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  for (const p of particles) {
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.s || 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

function isPassableCell(c) {
  return c === "." || c === " " || c === "+" || c === "o" || c === "X" || c === "T" || c === "S" || c === "E";
}

/** Find an open doorway on a room edge that matches a link direction. */
function findOpenEdge(map, dir) {
  const H = map.length;
  const W = map[0].length;
  if (dir === "right") {
    for (let ty = H - 2; ty >= 1; ty--) {
      if (isPassableCell(map[ty][W - 1]) && !isPassableCell(map[ty + 1]?.[W - 1] || "#")) {
        return { x: W * 48 - 20, y: ty * 48 + 10, label: "→" };
      }
    }
    for (let ty = 1; ty < H - 1; ty++) {
      if (isPassableCell(map[ty][W - 1])) return { x: W * 48 - 20, y: ty * 48 + 10, label: "→" };
    }
  }
  if (dir === "left") {
    for (let ty = H - 2; ty >= 1; ty--) {
      if (isPassableCell(map[ty][0]) && !isPassableCell(map[ty + 1]?.[0] || "#")) {
        return { x: 20, y: ty * 48 + 10, label: "←" };
      }
    }
  }
  if (dir === "up") {
    for (let tx = 1; tx < W - 1; tx++) {
      if (isPassableCell(map[0][tx])) return { x: tx * 48 + 24, y: 28, label: "↑" };
    }
  }
  if (dir === "down") {
    for (let tx = 1; tx < W - 1; tx++) {
      if (isPassableCell(map[H - 1][tx])) return { x: tx * 48 + 24, y: H * 48 - 28, label: "↓" };
    }
  }
  return null;
}

/** Bouncing arrow + path cue toward the current objective. */
export function drawGuidance(ctx, { map, gatesOpen, gateDefs, objective, links, time, princeX }) {
  if (!map?.length) return;

  let targetX = null;
  let targetY = null;
  let label = "";
  let arrowDir = "right";

  const findTile = (ch) => {
    for (let ty = 0; ty < map.length; ty++) {
      for (let tx = 0; tx < map[0].length; tx++) {
        if (map[ty][tx] === ch) return { tx, ty };
      }
    }
    return null;
  };

  const closedGate = (gateDefs || []).find((g) => {
    const [gx, gy] = g.gate;
    return !gatesOpen.has(`${gx},${gy}`);
  });

  if ((objective === "gate" || objective === "plate") && closedGate) {
    const [px, py] = closedGate.plate;
    if (princeX < px * 48 + 20) {
      targetX = px * 48 + 24;
      targetY = py * 48 + 10;
      label = "→ plate";
    } else {
      targetX = px * 48 + 24;
      targetY = py * 48 + 10;
      label = "STAND on plate";
    }
  } else if (objective === "exit") {
    const exit = findTile("X");
    if (exit) {
      targetX = exit.tx * 48 + 24;
      targetY = exit.ty * 48 - 4;
      label = "→ EXIT";
    }
  }

  // Prefer a real open doorway — never point through a solid wall
  if (targetX == null) {
    const order =
      objective === "up"
        ? ["up", "right", "left", "down"]
        : objective === "left"
          ? ["left", "up", "right", "down"]
          : objective === "down"
            ? ["down", "right", "left", "up"]
            : ["right", "up", "left", "down"];
    for (const dir of order) {
      if (!links?.[dir]) continue;
      const edge = findOpenEdge(map, dir);
      if (!edge) continue;
      targetX = edge.x;
      targetY = edge.y;
      label = edge.label === "→" ? "→ next room" : edge.label === "↑" ? "↑ climb up" : edge.label === "↓" ? "↓ go down" : "← next room";
      arrowDir = dir;
      break;
    }
  }

  if (targetX == null) return;

  const bob = Math.sin(time * 4) * 6;

  ctx.save();
  ctx.translate(targetX, targetY + bob);
  ctx.save();
  if (arrowDir === "left") ctx.scale(-1, 1);
  else if (arrowDir === "up") ctx.rotate(-Math.PI / 2);
  else if (arrowDir === "down") ctx.rotate(Math.PI / 2);
  ctx.fillStyle = "rgba(251,191,36,0.95)";
  ctx.strokeStyle = "rgba(15,23,42,0.85)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-10, -18);
  ctx.lineTo(10, 0);
  ctx.lineTo(-10, 18);
  ctx.lineTo(-4, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  if (label) {
    ctx.font = "bold 12px Nunito,sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(15,23,42,0.75)";
    const tw = ctx.measureText(label).width;
    roundRect(ctx, -tw / 2 - 6, -40, tw + 12, 16, 6);
    ctx.fill();
    ctx.fillStyle = "#fde68a";
    ctx.fillText(label, 0, -28);
  }
  ctx.restore();
}

export function drawBackdrop(ctx, w, h, time, camX) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, P.skyTop);
  g.addColorStop(0.45, P.skyMid);
  g.addColorStop(1, P.skyBot);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // stars
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  for (let i = 0; i < 40; i++) {
    const sx = ((i * 97 + camX * 0.02) % w + w) % w;
    const sy = (i * 53) % (h * 0.45);
    const twinkle = 0.35 + Math.sin(time * 2 + i) * 0.25;
    ctx.globalAlpha = twinkle;
    ctx.fillRect(sx, sy, 2, 2);
  }
  ctx.globalAlpha = 1;

  // moon glow
  const mx = w * 0.78;
  const my = h * 0.14;
  const moon = ctx.createRadialGradient(mx, my, 4, mx, my, 70);
  moon.addColorStop(0, "rgba(254,243,199,0.9)");
  moon.addColorStop(0.35, "rgba(253,224,71,0.35)");
  moon.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = moon;
  ctx.beginPath();
  ctx.arc(mx, my, 70, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fef9c3";
  ctx.beginPath();
  ctx.arc(mx, my, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = P.skyMid;
  ctx.beginPath();
  ctx.arc(mx + 10, my - 4, 22, 0, Math.PI * 2);
  ctx.fill();

  // far palace silhouette
  ctx.fillStyle = "rgba(15,23,42,0.55)";
  for (let i = 0; i < 6; i++) {
    const px = ((i * 210 - camX * 0.08) % (w + 210) + w + 210) % (w + 210) - 60;
    ctx.fillRect(px, h * 0.38, 70, h * 0.62);
    ctx.fillRect(px + 12, h * 0.3, 46, h * 0.1);
    ctx.fillRect(px + 22, h * 0.22, 26, h * 0.1);
  }

  // nearer columns with 3D bevel
  for (let i = 0; i < 7; i++) {
    const px = ((i * 170 - camX * 0.2) % (w + 170) + w + 170) % (w + 170) - 50;
    const colW = 42;
    const top = h * 0.28;
    ctx.fillStyle = "rgba(69,26,3,0.55)";
    ctx.fillRect(px + colW, top, 12, h - top);
    ctx.fillStyle = "rgba(146,64,14,0.65)";
    ctx.fillRect(px, top, colW, h - top);
    ctx.fillStyle = "rgba(253,186,116,0.35)";
    ctx.fillRect(px, top, 6, h - top);
    ctx.fillStyle = "rgba(120,53,15,0.8)";
    ctx.fillRect(px - 10, top - 14, colW + 32, 18);
  }

  // warm ground haze
  const haze = ctx.createLinearGradient(0, h * 0.7, 0, h);
  haze.addColorStop(0, "rgba(0,0,0,0)");
  haze.addColorStop(1, "rgba(67,20,7,0.45)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, h * 0.7, w, h * 0.3);
}
