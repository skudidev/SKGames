/**
 * Palace Runner — 50 unique levels.
 * Level 1 is a handcrafted tutorial; 2–50 are generated with varied room templates.
 */

function room(rows) {
  const maps = rows.map((r) => r.split(""));
  for (let i = 0; i < maps.length; i++) {
    if (maps[i].length !== 16) {
      throw new Error(`Bad row length ${maps[i].length}: ${rows[i]}`);
    }
  }
  return maps;
}

function mulberry32(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length) % arr.length];
}

function fill(ch, n = 16) {
  return ch.repeat(n);
}

function cells(str) {
  return str.split("");
}

function setRange(arr, start, len, ch) {
  for (let i = 0; i < len; i++) {
    const x = start + i;
    if (x > 0 && x < 15) arr[x] = ch;
  }
}

const NAME_A = [
  "Moonlit", "Sandstone", "Torchlit", "Silent", "Golden", "Hidden", "Crimson", "Jade",
  "Ivory", "Echoing", "Windy", "Starlit", "Ancient", "Copper", "Velvet", "Sapphire",
  "Amber", "Obsidian", "Pearl", "Ruby",
];
const NAME_B = [
  "Halls", "Galleries", "Crypts", "Balconies", "Corridors", "Chambers", "Bastions",
  "Courtyards", "Vaults", "Passages", "Terraces", "Archives", "Gates", "Spirals",
  "Sanctums", "Bridges", "Catacombs", "Atriums", "Keep", "Wing",
];

/** Build a 10-row room from sparse overrides. Default: open chamber + floor on row 7. */
function buildMap({
  walk,
  floor = fill("#"),
  r2 = "#..............#",
  r3 = "#..............#",
  r4 = "#..............#",
  r5 = "#..............#",
  r8 = "#..............#",
}) {
  return room([
    fill("#"),
    "#T............T#",
    r2,
    r3,
    r4,
    r5,
    walk,
    floor,
    r8,
    fill("#"),
  ]);
}

function openWalk(left, right, fillCh = ".") {
  const w = Array(16).fill(fillCh);
  w[0] = left ? "." : "#";
  w[15] = right ? "." : "#";
  return w;
}

function enemy(x, y, difficulty, rng) {
  return {
    x,
    y,
    hp: difficulty >= 20 && rng() > 0.55 ? 2 : 1,
    skill: Math.min(0.36, 0.1 + difficulty * 0.004 + rng() * 0.05),
  };
}

/* ---------- room templates (all keep a walkable left→right path) ---------- */

function tmplFlat(rng, difficulty, { left, right, start, exit }) {
  const walk = openWalk(left, right);
  if (start) walk[1] = "S";
  if (exit) walk[14] = "X";
  if (rng() > 0.5) walk[2 + Math.floor(rng() * 3)] = "+";
  const enemies = [];
  if (!start && difficulty >= 2 && rng() > 0.35) {
    enemies.push(enemy(7 + Math.floor(rng() * 5), 6, difficulty, rng));
  }
  const r3 = cells("#..............#");
  if (rng() > 0.4) setRange(r3, 3 + Math.floor(rng() * 6), 3 + Math.floor(rng() * 3), "=");
  return {
    map: buildMap({ walk: walk.join(""), r3: r3.join("") }),
    enemies,
    objective: exit ? "exit" : "right",
  };
}

function tmplGate(rng, difficulty, { left, right, start, exit }) {
  const walk = openWalk(left, right);
  if (start) walk[1] = "S";
  const plateX = 3 + Math.floor(rng() * 5); // 3..7
  const gateX = Math.min(13, plateX + 2 + Math.floor(rng() * 2));
  walk[plateX] = "o";
  walk[gateX] = "G";
  if (exit) walk[14] = "X";
  else if (rng() > 0.4) walk[Math.min(14, gateX + 2 + Math.floor(rng() * 2))] = "+";
  const enemies = [];
  if (difficulty >= 6 && rng() > 0.45) {
    enemies.push(enemy(Math.min(13, gateX + 3), 6, difficulty, rng));
  }
  return {
    map: buildMap({ walk: walk.join("") }),
    gates: [{ plate: [plateX, 6], gate: [gateX, 6] }],
    enemies,
    objective: exit ? "exit" : "gate",
  };
}

function tmplSteps(rng, difficulty, { left, right, start, exit }) {
  // Stepped ledges above the floor path — cosmetic climb + ground path still works
  const walk = openWalk(left, right);
  if (start) walk[1] = "S";
  if (exit) walk[14] = "X";
  const r5 = cells("#..............#");
  const r4 = cells("#..............#");
  const r3 = cells("#..............#");
  setRange(r5, 2, 3, "=");
  setRange(r4, 6, 3, "=");
  setRange(r3, 10, 3, "=");
  if (rng() > 0.5) walk[12] = "+";
  const enemies = [];
  if (!start && rng() > 0.4) enemies.push(enemy(8, 6, difficulty, rng));
  return {
    map: buildMap({ walk: walk.join(""), r3: r3.join(""), r4: r4.join(""), r5: r5.join("") }),
    enemies,
    objective: exit ? "exit" : "right",
  };
}

function tmplSpikes(rng, difficulty, { left, right, start, exit }) {
  // Spikes in the lower alcove (row 8) for danger flavor; main path stays safe
  const walk = openWalk(left, right);
  if (start) walk[1] = "S";
  if (exit) walk[14] = "X";
  const r8 = cells("#..............#");
  setRange(r8, 4, 3, "^");
  setRange(r8, 9, 3, "^");
  const r3 = cells("#..............#");
  if (rng() > 0.3) setRange(r3, 5, 4, "=");
  const enemies = [];
  if (!start && difficulty >= 4) enemies.push(enemy(10, 6, difficulty, rng));
  if (rng() > 0.5) walk[3] = "+";
  return {
    map: buildMap({ walk: walk.join(""), r3: r3.join(""), r8: r8.join("") }),
    enemies,
    objective: exit ? "exit" : "right",
  };
}

function tmplPillars(rng, difficulty, { left, right, start, exit }) {
  // Vertical pillar blocks on mid rows — ground path open, looks different
  const walk = openWalk(left, right);
  if (start) walk[1] = "S";
  if (exit) walk[14] = "X";
  const r2 = cells("#..............#");
  const r3 = cells("#..............#");
  const r4 = cells("#..............#");
  const r5 = cells("#..............#");
  const pillars = [4, 8, 12].filter(() => rng() > 0.25);
  for (const px of pillars) {
    r2[px] = "#";
    r3[px] = "#";
    r4[px] = "#";
    if (rng() > 0.5) r5[px] = "#";
  }
  const enemies = [];
  if (!start && rng() > 0.35) enemies.push(enemy(6 + Math.floor(rng() * 5), 6, difficulty, rng));
  return {
    map: buildMap({
      walk: walk.join(""),
      r2: r2.join(""),
      r3: r3.join(""),
      r4: r4.join(""),
      r5: r5.join(""),
    }),
    enemies,
    objective: exit ? "exit" : "right",
  };
}

function tmplHighLedge(rng, difficulty, { left, right, start, exit }) {
  // Optional high ledge with potion; ground path still open L→R
  const walk = openWalk(left, right);
  if (start) walk[1] = "S";
  if (exit) walk[14] = "X";
  const r3 = cells("#..............#");
  setRange(r3, 4, 6, "=");
  r3[6] = "+";
  const r4 = cells("#..............#");
  // small step to help reach
  setRange(r4, 3, 2, "=");
  const enemies = [];
  if (!start && rng() > 0.3) enemies.push(enemy(11, 6, difficulty, rng));
  return {
    map: buildMap({ walk: walk.join(""), r3: r3.join(""), r4: r4.join("") }),
    enemies,
    objective: exit ? "exit" : "right",
  };
}

function tmplDualGuard(rng, difficulty, { left, right, start, exit }) {
  const walk = openWalk(left, right);
  if (start) walk[1] = "S";
  if (exit) walk[14] = "X";
  walk[5] = "+";
  const enemies = [
    enemy(7, 6, difficulty, rng),
    enemy(11, 6, difficulty, rng),
  ];
  const r3 = cells("#..............#");
  setRange(r3, 8, 4, "=");
  return {
    map: buildMap({ walk: walk.join(""), r3: r3.join("") }),
    enemies,
    objective: exit ? "exit" : "right",
  };
}

function tmplGateStairs(rng, difficulty, { left, right, start, exit }) {
  const walk = openWalk(left, right);
  if (start) walk[1] = "S";
  const plateX = 4;
  const gateX = 7;
  walk[plateX] = "o";
  walk[gateX] = "G";
  if (exit) walk[14] = "X";
  else walk[12] = "+";
  const r5 = cells("#..............#");
  const r4 = cells("#..............#");
  setRange(r5, 9, 3, "=");
  setRange(r4, 11, 2, "=");
  return {
    map: buildMap({ walk: walk.join(""), r4: r4.join(""), r5: r5.join("") }),
    gates: [{ plate: [plateX, 6], gate: [gateX, 6] }],
    enemies: difficulty >= 5 ? [enemy(10, 6, difficulty, rng)] : [],
    objective: exit ? "exit" : "gate",
  };
}

const TEMPLATES = [
  tmplFlat,
  tmplGate,
  tmplSteps,
  tmplSpikes,
  tmplPillars,
  tmplHighLedge,
  tmplDualGuard,
  tmplGateStairs,
];

const START_TEMPLATES = [tmplFlat, tmplSteps, tmplPillars, tmplHighLedge];
const MID_TEMPLATES = TEMPLATES;
const EXIT_TEMPLATES = [tmplFlat, tmplSteps, tmplSpikes, tmplPillars, tmplHighLedge, tmplDualGuard, tmplGate];

function decorateHints(levelId, roomNum, roomTotal, built) {
  if (built.objective === "gate") {
    built.hint = `Level ${levelId} · Room ${roomNum}/${roomTotal} — Stand on the PLATE, then go RIGHT →`;
  } else if (built.objective === "exit") {
    built.hint = `Level ${levelId} · Room ${roomNum}/${roomTotal} — Enter the glowing EXIT!`;
  } else {
    built.hint = `Level ${levelId} · Room ${roomNum}/${roomTotal} — Walk RIGHT →`;
  }
  return built;
}

function fingerprint(level) {
  return level.roomOrder
    .map((k) => {
      const r = level.rooms[k];
      return r.map.map((row) => row.join("")).join("/");
    })
    .join("||");
}

function generateLevel(levelId, usedFingerprints) {
  let attempt = 0;
  while (attempt < 40) {
    const rng = mulberry32(levelId * 104729 + attempt * 7919 + 17);
    const difficulty = levelId;

    let roomCount = 2;
    if (levelId >= 3) roomCount = 3;
    if (levelId >= 8) roomCount = 3 + (levelId % 2);
    if (levelId >= 18) roomCount = 4;
    if (levelId >= 30) roomCount = 4 + (levelId % 2);
    if (levelId >= 42) roomCount = 5;

    // Force variety in room count by attempt
    if (attempt > 0) roomCount = 2 + ((levelId + attempt) % 4); // 2..5
    roomCount = Math.max(2, Math.min(5, roomCount));

    const roomOrder = Array.from({ length: roomCount }, (_, i) => `${i},0`);
    const rooms = {};

    for (let i = 0; i < roomCount; i++) {
      const key = roomOrder[i];
      const isFirst = i === 0;
      const isLast = i === roomCount - 1;
      const edges = {
        left: !isFirst,
        right: !isLast,
        start: isFirst,
        exit: isLast,
      };

      let tmpl;
      if (isFirst) tmpl = pick(rng, START_TEMPLATES);
      else if (isLast) tmpl = pick(rng, EXIT_TEMPLATES);
      else if (i === 1 && roomCount >= 3) tmpl = pick(rng, [tmplGate, tmplGateStairs, tmplFlat, tmplSteps]);
      else tmpl = pick(rng, MID_TEMPLATES);

      // Guarantee a gate somewhere in mid rooms for levels 2+
      if (!isFirst && !isLast && i === Math.floor(roomCount / 2) && levelId >= 2 && attempt === 0) {
        tmpl = pick(rng, [tmplGate, tmplGateStairs]);
      }

      const built = tmpl(rng, difficulty, edges);
      built.links = {};
      if (!isFirst) built.links.left = roomOrder[i - 1];
      if (!isLast) built.links.right = roomOrder[i + 1];
      if (!built.enemies?.length) delete built.enemies;
      if (!built.gates?.length) delete built.gates;
      decorateHints(levelId, i + 1, roomCount, built);
      rooms[key] = built;
    }

    // Ensure exit room has X
    const last = rooms[roomOrder[roomCount - 1]];
    const hasX = last.map.some((row) => row.includes("X"));
    if (!hasX) {
      last.map[6][14] = "X";
      last.objective = "exit";
      decorateHints(levelId, roomCount, roomCount, last);
    }

    // Ensure at least one gate on longer levels
    if (roomCount >= 3 && levelId >= 2) {
      const hasGate = roomOrder.some((k) => rooms[k].gates?.length);
      if (!hasGate) {
        const mid = roomOrder[1];
        const links = rooms[mid].links;
        const rebuilt = tmplGate(rng, difficulty, {
          left: true,
          right: true,
          start: false,
          exit: false,
        });
        rebuilt.links = links;
        decorateHints(levelId, 2, roomCount, rebuilt);
        if (!rebuilt.enemies?.length) delete rebuilt.enemies;
        rooms[mid] = rebuilt;
      }
    }

    const level = {
      id: levelId,
      name: `${NAME_A[(levelId * 3 + attempt) % NAME_A.length]} ${NAME_B[(levelId * 5 + attempt * 2) % NAME_B.length]}`,
      startRoom: roomOrder[0],
      roomOrder,
      rooms,
    };

    const fp = fingerprint(level);
    if (!usedFingerprints.has(fp)) {
      usedFingerprints.add(fp);
      return level;
    }
    attempt++;
  }

  // Fallback — still unique-ish via level id painted into walk
  const rng = mulberry32(levelId * 13);
  const walk = openWalk(false, true);
  walk[1] = "S";
  walk[2 + (levelId % 10)] = "+";
  const exitWalk = openWalk(true, false);
  exitWalk[14] = "X";
  exitWalk[4 + (levelId % 8)] = "+";
  return {
    id: levelId,
    name: `${pick(rng, NAME_A)} ${pick(rng, NAME_B)}`,
    startRoom: "0,0",
    roomOrder: ["0,0", "1,0"],
    rooms: {
      "0,0": decorateHints(levelId, 1, 2, {
        map: buildMap({ walk: walk.join("") }),
        links: { right: "1,0" },
        objective: "right",
      }),
      "1,0": decorateHints(levelId, 2, 2, {
        map: buildMap({ walk: exitWalk.join("") }),
        links: { left: "0,0" },
        objective: "exit",
        enemies: [enemy(9, 6, levelId, rng)],
      }),
    },
  };
}

const TUTORIAL = {
  id: 1,
  name: "Dungeon Gate",
  startRoom: "0,0",
  roomOrder: ["0,0", "1,0"],
  rooms: {
    "0,0": {
      hint: "Level 1 · Room 1/2 — Stand on the gray PLATE → gate opens → walk RIGHT →",
      objective: "gate",
      map: room([
        "################",
        "#T............T#",
        "#..............#",
        "#..............#",
        "#..............#",
        "#..............#",
        "#S...o.G....+...",
        "################",
        "#..............#",
        "################",
      ]),
      links: { right: "1,0" },
      gates: [{ plate: [5, 6], gate: [7, 6] }],
    },
    "1,0": {
      hint: "Level 1 · Room 2/2 — Walk RIGHT into the glowing EXIT door!",
      objective: "exit",
      map: room([
        "################",
        "#T............T#",
        "#..............#",
        "#..............#",
        "#..............#",
        "#..............#",
        ".........E....X#",
        "################",
        "#..............#",
        "################",
      ]),
      links: { left: "0,0" },
      enemies: [{ x: 9, y: 6, hp: 1, skill: 0.1 }],
    },
  },
};

export const LEVEL_COUNT = 50;

const used = new Set([fingerprint(TUTORIAL)]);
export const LEVELS = [
  TUTORIAL,
  ...Array.from({ length: LEVEL_COUNT - 1 }, (_, i) => generateLevel(i + 2, used)),
];

export function findSpawn(map, marker = "S") {
  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[0].length; x++) {
      if (map[y][x] === marker) return { x: x * 48 + 16, y: y * 48 + 48 };
    }
  }
  return { x: 96, y: 288 };
}

export function scrubMarkers(map) {
  return map.map((row) => row.map((c) => (c === "S" || c === "E" ? "." : c)));
}

export function roomLabel(level, roomKey) {
  const order = level.roomOrder || Object.keys(level.rooms);
  const idx = order.indexOf(roomKey);
  const n = idx >= 0 ? idx + 1 : 1;
  return { roomNum: n, roomTotal: order.length };
}
