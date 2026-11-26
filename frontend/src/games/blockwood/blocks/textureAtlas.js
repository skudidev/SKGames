/**
 * Original procedural texture atlas generator for Blockwood.
 * Produces a 16x16 grid of 16x16 pixel tiles (256x256px) and per-block UI icons.
 */

import * as THREE from "three";
import { getAllBlocks, getBlockDef } from "./blockRegistry.js";

export const ATLAS_GRID = 16;
export const TILE_PX = 16;
export const ATLAS_PX = ATLAS_GRID * TILE_PX;

function hash2d(x, y, seed = 17) {
  let n = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
  n = (n ^ (n >> 13)) * 1274126177;
  return ((n ^ (n >> 16)) >>> 0) / 4294967296;
}

function drawTilePixel(ctx, tileIdx, px, py, color) {
  const tx = (tileIdx % ATLAS_GRID) * TILE_PX;
  const ty = Math.floor(tileIdx / ATLAS_GRID) * TILE_PX;
  ctx.fillStyle = color;
  ctx.fillRect(tx + px, ty + py, 1, 1);
}

function fillNoiseTile(ctx, tileIdx, palette, seed) {
  for (let y = 0; y < TILE_PX; y++) {
    for (let x = 0; x < TILE_PX; x++) {
      const r = hash2d(x, y, seed);
      const idx = Math.min(palette.length - 1, Math.floor(r * palette.length));
      drawTilePixel(ctx, tileIdx, x, y, palette[idx]);
    }
  }
}

export function createBlockTextureAtlas() {
  const canvas = document.createElement("canvas");
  canvas.width = ATLAS_PX;
  canvas.height = ATLAS_PX;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, ATLAS_PX, ATLAS_PX);

  // 0: Grass top
  fillNoiseTile(ctx, 0, ["#52c445", "#47b53c", "#62d452", "#3ea135"], 1);
  // 1: Grass side (green cap over dirt)
  fillNoiseTile(ctx, 1, ["#8f5c36", "#7d4f2d", "#9b673f", "#704526"], 2);
  for (let x = 0; x < 16; x++) {
    const cap = 3 + Math.floor(hash2d(x, 0, 99) * 3);
    for (let y = 0; y < cap; y++) {
      drawTilePixel(ctx, 1, x, y, y === 0 ? "#62d452" : "#47b53c");
    }
  }
  // 2: Dirt
  fillNoiseTile(ctx, 2, ["#8f5c36", "#7d4f2d", "#9b673f", "#6d4224"], 3);
  // 3: Stone
  fillNoiseTile(ctx, 3, ["#939ca6", "#848d97", "#a2abb5", "#767f89"], 4);
  // 4: Sand
  fillNoiseTile(ctx, 4, ["#eed791", "#e5cb80", "#f4e1a6", "#d8be73"], 5);
  // 5: Snow
  fillNoiseTile(ctx, 5, ["#f8fbff", "#edf4fc", "#ffffff", "#dfe9f5"], 6);
  // 6: Water (translucent wave)
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const wave = (x + y) % 5 === 0 ? "rgba(186,230,253,0.72)" : "rgba(56,189,248,0.68)";
      drawTilePixel(ctx, 6, x, y, wave);
    }
  }
  // 7: Oak bark
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const stripe = x % 4 === 0 || (x + Math.floor(y / 3)) % 5 === 0;
      drawTilePixel(ctx, 7, x, y, stripe ? "#634022" : "#805530");
    }
  }
  // 8: Wood rings top
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5));
      const c = d > 6.5 ? "#6a4525" : d > 3.5 ? "#cfa46b" : "#b88950";
      drawTilePixel(ctx, 8, x, y, c);
    }
  }
  // 9: Oak leaves
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const r = hash2d(x, y, 10);
      if (r < 0.14) continue; // airy gaps
      drawTilePixel(ctx, 9, x, y, r < 0.45 ? "#2f8f3d" : r < 0.78 ? "#45b04f" : "#62c967");
    }
  }
  // 10: Pine bark
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      drawTilePixel(ctx, 10, x, y, x % 3 === 0 ? "#472f1b" : "#5e3f25");
    }
  }
  // 11: Pine rings
  fillNoiseTile(ctx, 11, ["#b5864c", "#c89b60", "#5c3d24"], 11);
  // 12: Pine leaves
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const r = hash2d(x, y, 12);
      if (r < 0.12) continue;
      drawTilePixel(ctx, 12, x, y, r < 0.5 ? "#1f5f3c" : "#2d7d4f");
    }
  }
  // 13: Wooden planks
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const seam = y % 4 === 0 || (x === 8 && Math.floor(y / 4) % 2 === 0) || (x === 0 && Math.floor(y / 4) % 2 === 1);
      drawTilePixel(ctx, 13, x, y, seam ? "#8c6131" : hash2d(x, y, 13) > 0.5 ? "#cf9d59" : "#c18d49");
    }
  }
  // 14: Clear Glass
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const border = x === 0 || y === 0 || x === 15 || y === 15;
      const glint = x + y === 6 || x + y === 7 || (x === 11 && y === 4);
      if (border) drawTilePixel(ctx, 14, x, y, "rgba(186,230,253,0.95)");
      else if (glint) drawTilePixel(ctx, 14, x, y, "rgba(255,255,255,0.85)");
      else drawTilePixel(ctx, 14, x, y, "rgba(224,242,254,0.22)");
    }
  }
  // 15: Red Bricks
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const row = Math.floor(y / 4);
      const mortar = y % 4 === 0 || ((x + (row % 2) * 4) % 8 === 0);
      drawTilePixel(ctx, 15, x, y, mortar ? "#e2dcd3" : hash2d(x, y, 15) > 0.4 ? "#c95b49" : "#b34b3b");
    }
  }
  // 16: Cobblestone
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const edge = (x % 5 === 0 || y % 5 === 0) && hash2d(x, y, 16) > 0.35;
      drawTilePixel(ctx, 16, x, y, edge ? "#525a63" : hash2d(x, y, 160) > 0.5 ? "#8b949e" : "#707982");
    }
  }
  // 17: Clay
  fillNoiseTile(ctx, 17, ["#9ca7b3", "#a8b3bf", "#909aa6"], 17);

  // 18: Red flower (cross quad)
  drawFlowerTile(ctx, 18, "#f43f5e", "#fde047");
  // 19: Yellow flower
  drawFlowerTile(ctx, 19, "#facc15", "#f97316");
  // 20: Mushroom
  drawMushroomTile(ctx, 20);

  // 21: Amber Lantern (glow)
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const frame = x <= 1 || y <= 1 || x >= 14 || y >= 14;
      const center = x >= 4 && x <= 11 && y >= 4 && y <= 11;
      drawTilePixel(ctx, 21, x, y, frame ? "#92400e" : center ? "#fef08a" : "#f59e0b");
    }
  }

  // 22: Stone Bricks
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const row = Math.floor(y / 8);
      const mortar = y % 8 === 0 || ((x + (row % 2) * 8) % 16 === 0);
      drawTilePixel(ctx, 22, x, y, mortar ? "#64748b" : "#aeb8c4");
    }
  }
  // 23: Craft Bench top
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const grid = x % 4 === 0 || y % 4 === 0;
      const border = x === 0 || y === 0 || x === 15 || y === 15;
      drawTilePixel(ctx, 23, x, y, border ? "#6e4724" : grid ? "#8c5c30" : "#d8a866");
    }
  }
  // 24: Craft Bench side
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const topBand = y < 4;
      drawTilePixel(ctx, 24, x, y, topBand ? "#8c5c30" : x % 5 === 0 ? "#9c6d3b" : "#c79452");
    }
  }
  // 25: Garden Planter top
  fillNoiseTile(ctx, 25, ["#4f9d45", "#654321", "#61b854"], 25);
  // 26: Garden Planter side
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      drawTilePixel(ctx, 26, x, y, y < 3 ? "#52b788" : x % 4 === 0 ? "#855830" : "#b8824c");
    }
  }
  // 27: Timber Pillar side
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const band = y === 1 || y === 14;
      drawTilePixel(ctx, 27, x, y, band ? "#6b4423" : x % 3 === 0 ? "#916236" : "#b57d47");
    }
  }
  // 28: Cozy Roof Tile
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const ridge = (y % 4 === 0) || ((x + y) % 8 === 0);
      drawTilePixel(ctx, 28, x, y, ridge ? "#b94f2d" : "#de6d46");
    }
  }
  // 29: Starlight Block
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const border = x === 0 || y === 0 || x === 15 || y === 15;
      const star = Math.abs(x - 7.5) + Math.abs(y - 7.5) < 4.5;
      drawTilePixel(ctx, 29, x, y, border ? "#0284c7" : star ? "#e0f2fe" : "#38bdf8");
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;

  // Generate crisp 32x32 data URL icons per block for UI slots
  const icons = new Map();
  const iconCanvas = document.createElement("canvas");
  iconCanvas.width = 32;
  iconCanvas.height = 32;
  const iconCtx = iconCanvas.getContext("2d");
  iconCtx.imageSmoothingEnabled = false;

  for (const block of getAllBlocks(false)) {
    const tileIdx = block.tiles.side;
    const tx = (tileIdx % ATLAS_GRID) * TILE_PX;
    const ty = Math.floor(tileIdx / ATLAS_GRID) * TILE_PX;
    iconCtx.clearRect(0, 0, 32, 32);
    iconCtx.drawImage(canvas, tx, ty, TILE_PX, TILE_PX, 2, 2, 28, 28);
    icons.set(block.id, iconCanvas.toDataURL("image/png"));
  }

  return { texture, icons };
}

function drawFlowerTile(ctx, tileIdx, petalColor, centerColor) {
  // Stem
  for (let y = 7; y < 16; y++) {
    drawTilePixel(ctx, tileIdx, 7, y, "#34a853");
    drawTilePixel(ctx, tileIdx, 8, y, "#2e9649");
  }
  drawTilePixel(ctx, tileIdx, 6, 12, "#46c266");
  drawTilePixel(ctx, tileIdx, 9, 11, "#46c266");
  // Petals
  for (let y = 3; y <= 7; y++) {
    for (let x = 5; x <= 10; x++) {
      if ((x === 5 || x === 10) && (y === 3 || y === 7)) continue;
      drawTilePixel(ctx, tileIdx, x, y, petalColor);
    }
  }
  drawTilePixel(ctx, tileIdx, 7, 5, centerColor);
  drawTilePixel(ctx, tileIdx, 8, 5, centerColor);
}

function drawMushroomTile(ctx, tileIdx) {
  for (let y = 10; y < 16; y++) {
    drawTilePixel(ctx, tileIdx, 7, y, "#f5ebe0");
    drawTilePixel(ctx, tileIdx, 8, y, "#e3d5ca");
  }
  for (let y = 5; y <= 9; y++) {
    for (let x = 4; x <= 11; x++) {
      if (y === 5 && (x <= 5 || x >= 10)) continue;
      const spot = (x === 6 && y === 7) || (x === 9 && y === 6) || (x === 10 && y === 8);
      drawTilePixel(ctx, tileIdx, x, y, spot ? "#ffffff" : "#ef4444");
    }
  }
}

export function getTileUVs(tileIdx) {
  const col = tileIdx % ATLAS_GRID;
  const row = Math.floor(tileIdx / ATLAS_GRID);
  // Flip Y for WebGL canvas texture coordinates (v=1 is top)
  const pad = 0.0015;
  const u0 = col / ATLAS_GRID + pad;
  const u1 = (col + 1) / ATLAS_GRID - pad;
  const v1 = 1 - row / ATLAS_GRID - pad;
  const v0 = 1 - (row + 1) / ATLAS_GRID + pad;
  return { u0, u1, v0, v1 };
}

export function getBlockTileForFace(blockId, face) {
  const def = getBlockDef(blockId);
  if (face === "top") return def.tiles.top;
  if (face === "bottom") return def.tiles.bottom;
  return def.tiles.side;
}
