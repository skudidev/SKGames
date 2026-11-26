/**
 * Mini Sports Arena — tabletop soccer + target archery for ages 8–12.
 */
import {
  createGameRoot,
  createHud,
  setTopBar,
  updateScorePill,
  showOverlay,
  closeOverlay,
  showToast,
} from "../shared/gameShell.js";
import { loadGameScores, saveGameScores } from "../../services/userScores.js";

export async function mountMiniSportsArenaGame({ container, onExitToHome }) {
  const root = createGameRoot(container, "msa-root");
  root.style.background = "linear-gradient(160deg,#fef2f2,#fecaca 45%,#86efac)";

  const canvas = document.createElement("canvas");
  canvas.className = "skg-canvas";
  root.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  const hud = createHud(root);
  let mode = "soccer"; // soccer | archery
  let running = true;
  let score = 0;
  let best = 0;

  // soccer state
  let ball = { x: 0.5, y: 0.7, vx: 0, vy: 0 };
  let player = { x: 0.5, y: 0.82 };
  let ai = { x: 0.5, y: 0.18 };
  let goals = { you: 0, ai: 0 };
  let cooldown = 0;

  // archery
  let aim = 0.5;
  let power = 0;
  let charging = false;
  let arrow = null;
  let targets = [];
  let arrowsLeft = 8;

  function syncHud() {
    const text =
      mode === "soccer"
        ? `⚽ ${goals.you}–${goals.ai} · Score ${score}`
        : `🏹 Arrows ${arrowsLeft} · Score ${score}`;
    setTopBar(hud, {
      title: mode === "soccer" ? "⚽ Tabletop Soccer" : "🏹 Target Archery",
      scoreText: text,
      onHome: () => {
        cleanup();
        onExitToHome();
      },
      onMenu: openMenu,
    });
    updateScorePill(hud, text);
  }

  function openMenu() {
    showOverlay(root, {
      title: "Mini Sports Arena",
      bodyHtml: `<p>Cheerful backyard sports! Drag/aim with touch or mouse. First to 3 goals wins soccer; hit the bullseyes in archery.</p>`,
      buttons: [
        {
          label: "Play Soccer",
          className: "skg-btn-primary",
          onClick: () => startSoccer(),
        },
        {
          label: "Play Archery",
          className: "skg-btn-amber",
          onClick: () => startArchery(),
        },
        {
          label: "Game Center",
          className: "skg-btn-ghost",
          onClick: () => {
            cleanup();
            onExitToHome();
          },
        },
      ],
    });
  }

  function startSoccer() {
    mode = "soccer";
    goals = { you: 0, ai: 0 };
    resetBall(true);
    closeOverlay(root);
    syncHud();
  }

  function startArchery() {
    mode = "archery";
    arrowsLeft = 8;
    arrow = null;
    charging = false;
    power = 0;
    targets = [
      { x: 0.25, y: 0.28, r: 0.06, hit: false },
      { x: 0.5, y: 0.22, r: 0.07, hit: false },
      { x: 0.75, y: 0.3, r: 0.055, hit: false },
      { x: 0.4, y: 0.42, r: 0.045, hit: false },
      { x: 0.65, y: 0.4, r: 0.05, hit: false },
    ];
    closeOverlay(root);
    syncHud();
  }

  function resetBall(kickoffYou) {
    ball = { x: 0.5, y: kickoffYou ? 0.55 : 0.45, vx: 0, vy: 0 };
    player.x = 0.5;
    ai.x = 0.5;
    cooldown = 40;
  }

  function bumpScore(n) {
    score += n;
    if (score > best) best = score;
    saveGameScores("mini-sports-arena", { score, best });
  }

  function updateSoccer() {
    if (cooldown > 0) cooldown--;
    // AI
    ai.x += (ball.x - ai.x) * 0.04;
    ai.x = Math.max(0.12, Math.min(0.88, ai.x));
    // ball physics
    ball.x += ball.vx;
    ball.y += ball.vy;
    ball.vx *= 0.985;
    ball.vy *= 0.985;
    if (ball.x < 0.04 || ball.x > 0.96) ball.vx *= -1;
    ball.x = Math.max(0.04, Math.min(0.96, ball.x));
    if (ball.y < 0.08) {
      if (ball.x > 0.38 && ball.x < 0.62 && cooldown <= 0) {
        goals.you++;
        bumpScore(25);
        showToast(root, "Goal!");
        syncHud();
        if (goals.you >= 3) endSoccer(true);
        else resetBall(false);
        return;
      }
      ball.vy *= -1;
      ball.y = 0.08;
    }
    if (ball.y > 0.92) {
      if (ball.x > 0.38 && ball.x < 0.62 && cooldown <= 0) {
        goals.ai++;
        showToast(root, "AI scores!");
        syncHud();
        if (goals.ai >= 3) endSoccer(false);
        else resetBall(true);
        return;
      }
      ball.vy *= -1;
      ball.y = 0.92;
    }
    collidePlayer(player, 0.9);
    collidePlayer(ai, -0.7);
  }

  function collidePlayer(p, strength) {
    const dx = ball.x - p.x;
    const dy = ball.y - p.y;
    const d = Math.hypot(dx, dy);
    if (d < 0.07 && d > 0) {
      ball.vx += (dx / d) * 0.025 * Math.abs(strength);
      ball.vy += (dy / d) * 0.03 * strength;
    }
  }

  function endSoccer(win) {
    showOverlay(root, {
      title: win ? "You Win!" : "Nice Try!",
      bodyHtml: `<p>Final score ${goals.you}–${goals.ai}. Total points: ${score}</p>`,
      buttons: [
        { label: "Rematch", className: "skg-btn-primary", onClick: startSoccer },
        { label: "Sports Menu", className: "skg-btn-ghost", onClick: openMenu },
      ],
    });
  }

  function updateArchery() {
    if (charging) power = Math.min(1, power + 0.018);
    if (!arrow) return;
    arrow.x += arrow.vx;
    arrow.y += arrow.vy;
    arrow.vy += 0.00035;
    for (const t of targets) {
      if (t.hit) continue;
      if (Math.hypot(arrow.x - t.x, arrow.y - t.y) < t.r) {
        t.hit = true;
        const pts = Math.round(40 / (t.r * 40));
        bumpScore(pts);
        showToast(root, `Hit! +${pts}`);
        arrow = null;
        syncHud();
        checkArcheryEnd();
        return;
      }
    }
    if (arrow.y > 1.05 || arrow.x < -0.1 || arrow.x > 1.1) {
      arrow = null;
      checkArcheryEnd();
    }
  }

  function checkArcheryEnd() {
    if (targets.every((t) => t.hit)) {
      bumpScore(50);
      showOverlay(root, {
        title: "Bullseye Master!",
        bodyHtml: `<p>All targets cleared. Score ${score}</p>`,
        buttons: [
          { label: "Again", className: "skg-btn-amber", onClick: startArchery },
          { label: "Menu", className: "skg-btn-ghost", onClick: openMenu },
        ],
      });
      return;
    }
    if (arrowsLeft <= 0 && !arrow) {
      showOverlay(root, {
        title: "Round Over",
        bodyHtml: `<p>Hits: ${targets.filter((t) => t.hit).length}/${targets.length}</p>`,
        buttons: [
          { label: "Retry", className: "skg-btn-amber", onClick: startArchery },
          { label: "Menu", className: "skg-btn-ghost", onClick: openMenu },
        ],
      });
    }
  }

  function fireArrow() {
    if (mode !== "archery" || arrow || arrowsLeft <= 0 || root.querySelector(".skg-overlay"))
      return;
    arrowsLeft--;
    const ang = -1.1 + aim * 0.9;
    const spd = 0.012 + power * 0.028;
    arrow = {
      x: 0.5,
      y: 0.88,
      vx: Math.cos(ang) * spd * (aim < 0.5 ? -1 : 1) * Math.abs(aim - 0.5) * 2.2,
      vy: -spd,
    };
    // simpler aim: left/right from center
    arrow.vx = (aim - 0.5) * spd * 2.4;
    arrow.vy = -spd;
    charging = false;
    power = 0;
    syncHud();
  }

  function draw() {
    if (mode === "soccer" && !root.querySelector(".skg-overlay")) updateSoccer();
    if (mode === "archery" && !root.querySelector(".skg-overlay")) updateArchery();

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    if (mode === "soccer") drawSoccer(w, h);
    else drawArchery(w, h);

    if (running) requestAnimationFrame(draw);
  }

  function drawSoccer(w, h) {
    const pad = 24;
    const fw = w - pad * 2;
    const fh = h - pad * 2 - 40;
    const ox = pad;
    const oy = pad + 30;
    ctx.fillStyle = "#15803d";
    round(ox, oy, fw, fh, 18);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.7)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ox, oy + fh / 2);
    ctx.lineTo(ox + fw, oy + fh / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(ox + fw / 2, oy + fh / 2, Math.min(fw, fh) * 0.12, 0, Math.PI * 2);
    ctx.stroke();
    // goals
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.fillRect(ox + fw * 0.38, oy - 4, fw * 0.24, 10);
    ctx.fillRect(ox + fw * 0.38, oy + fh - 6, fw * 0.24, 10);

    drawCircle(ox + player.x * fw, oy + player.y * fh, 16, "#2563eb");
    drawCircle(ox + ai.x * fw, oy + ai.y * fh, 16, "#dc2626");
    drawCircle(ox + ball.x * fw, oy + ball.y * fh, 11, "#f8fafc");
    ctx.fillStyle = "#fff";
    ctx.font = "900 18px Nunito,sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${goals.you}  –  ${goals.ai}`, w / 2, oy - 10);
  }

  function drawArchery(w, h) {
    ctx.fillStyle = "#86efac";
    ctx.fillRect(0, h * 0.75, w, h * 0.25);
    for (const t of targets) {
      if (t.hit) continue;
      const cx = t.x * w;
      const cy = t.y * h;
      const r = t.r * Math.min(w, h);
      const rings = ["#ef4444", "#fff", "#ef4444", "#fbbf24"];
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = rings[i];
        ctx.beginPath();
        ctx.arc(cx, cy, r * (1 - i * 0.22), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // bow
    const bx = w * 0.5;
    const by = h * 0.88;
    ctx.strokeStyle = "#78350f";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(bx, by, 40, -2.2, -0.9);
    ctx.stroke();
    if (charging) {
      ctx.strokeStyle = "#dc2626";
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + (aim - 0.5) * 120, by - 40 - power * 80);
      ctx.stroke();
    }
    if (arrow) {
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(arrow.x * w, arrow.y * h);
      ctx.lineTo(arrow.x * w - arrow.vx * 400, arrow.y * h - arrow.vy * 400);
      ctx.stroke();
    }
    ctx.fillStyle = "#7f1d1d";
    ctx.font = "800 14px Nunito,sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Hold to charge, release to fire · move left/right to aim", w / 2, h - 18);
  }

  function drawCircle(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  function round(x, y, ww, hh, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + ww, y, x + ww, y + hh, r);
    ctx.arcTo(x + ww, y + hh, x, y + hh, r);
    ctx.arcTo(x, y + hh, x, y, r);
    ctx.arcTo(x, y, x + ww, y, r);
    ctx.closePath();
  }

  function clientX(e) {
    return (e.touches ? e.touches[0].clientX : e.clientX) / window.innerWidth;
  }

  function onMove(e) {
    const x = clientX(e);
    if (mode === "soccer") player.x = Math.max(0.1, Math.min(0.9, x));
    else aim = Math.max(0.05, Math.min(0.95, x));
  }
  function onDown(e) {
    onMove(e);
    if (mode === "soccer") {
      const dx = ball.x - player.x;
      const dy = ball.y - player.y;
      if (Math.hypot(dx, dy) < 0.12) {
        ball.vx += dx * 0.15;
        ball.vy -= 0.04;
      } else {
        ball.vy -= 0.01;
        ball.vx += (xBias(e) - 0.5) * 0.02;
      }
    } else {
      charging = true;
      power = 0.15;
    }
  }
  function xBias(e) {
    return clientX(e);
  }
  function onUp() {
    if (mode === "archery" && charging) fireArrow();
    charging = false;
  }

  window.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerdown", onDown);
  window.addEventListener("pointerup", onUp);

  function cleanup() {
    running = false;
    window.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointerup", onUp);
    root.remove();
  }

  const saved = await loadGameScores("mini-sports-arena");
  score = Number(saved.score || 0);
  best = Number(saved.best || 0);
  openMenu();
  requestAnimationFrame(draw);
  return cleanup;
}
