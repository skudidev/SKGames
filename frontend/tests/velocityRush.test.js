import test from "node:test";
import assert from "node:assert/strict";

import { VEHICLES, getVehicleSpec } from "../src/games/velocity-rush/vehicles/VehicleRegistry.js";
import {
  createDefaultCustomization,
  isCosmeticUnlocked,
  mergeCustomization
} from "../src/games/velocity-rush/vehicles/VehicleCustomization.js";
import { TRACKS, getTrackSpec } from "../src/games/velocity-rush/tracks/TrackRegistry.js";
import { TrackSpline } from "../src/games/velocity-rush/tracks/TrackSpline.js";
import { validateTrackSpec } from "../src/games/velocity-rush/tracks/TrackValidator.js";
import { generateTrackCheckpoints } from "../src/games/velocity-rush/tracks/TrackCheckpoints.js";
import { TrackCollision } from "../src/games/velocity-rush/tracks/TrackCollision.js";
import { VehiclePhysics } from "../src/games/velocity-rush/vehicles/VehiclePhysics.js";
import { AIDriver } from "../src/games/velocity-rush/ai/AIDriver.js";
import { computeOvertakeLaneOffset } from "../src/games/velocity-rush/ai/AIOvertaking.js";
import { generateStartingGrid } from "../src/games/velocity-rush/racing/StartingGrid.js";
import { LapManager } from "../src/games/velocity-rush/racing/LapManager.js";
import { PositionManager } from "../src/games/velocity-rush/racing/PositionManager.js";
import { computeFinalStandings } from "../src/games/velocity-rush/racing/RaceResults.js";

test("12 distinct vehicles and customization merging", () => {
  assert.equal(VEHICLES.length, 12);
  const ids = new Set(VEHICLES.map((v) => v.id));
  assert.equal(ids.size, 12);

  const custom = mergeCustomization("phantom-v12", { paint_color: "#0ea5e9", spoiler: "gt-wing" });
  assert.equal(custom.paint_color, "#0ea5e9");
  assert.equal(custom.spoiler, "gt-wing");
  assert.equal(isCosmeticUnlocked(null, []), true);
  assert.equal(isCosmeticUnlocked("spoiler-gt", []), false);
  assert.equal(isCosmeticUnlocked("spoiler-gt", ["spoiler-gt"]), true);
  assert.ok(createDefaultCustomization("falcon-gt").paint_color);
});

test("all 6 tracks are valid closed-loop circuits with ordered checkpoints", () => {
  assert.equal(TRACKS.length, 6);
  for (const track of TRACKS) {
    const res = validateTrackSpec(track);
    assert.equal(res.valid, true, `${track.id} failed: ${res.errors.join(", ")}`);
    assert.ok(res.totalLength > 800);
  }
  assert.equal(getTrackSpec("golden-desert").surface, "sand");
  assert.equal(getTrackSpec("snow-valley").surface, "snow");
});

test("vehicle acceleration, steering, braking, and drifting physics", () => {
  const track = getTrackSpec("neon-city");
  const spline = new TrackSpline(track.controlPoints, 480);
  const collision = new TrackCollision(track, spline);
  const start = spline.getFrameAtT(0);
  const startYaw = Math.atan2(-start.tangent.x, -start.tangent.z);

  const phys = new VehiclePhysics({
    vehicleSpec: getVehicleSpec("falcon-gt"),
    x: start.position.x,
    y: start.position.y,
    z: start.position.z,
    yaw: startYaw
  });

  // Accelerate
  for (let i = 0; i < 90; i++) {
    phys.step(1 / 60, { throttle: 1, brake: 0, steer: 0, handbrake: false }, collision, "clear", false);
  }
  const speedAfterAccel = phys.speed;
  assert.ok(speedAfterAccel > 15, "Car should accelerate strongly");

  // Steer + Drift
  const yawBefore = phys.yaw;
  phys.step(1 / 60, { throttle: 1, brake: 0, steer: 1, handbrake: true }, collision, "clear", false);
  assert.equal(phys.isDrifting, true);
  assert.ok(phys.yaw > yawBefore, "Left steer should increase yaw");

  // Brake
  for (let i = 0; i < 60; i++) {
    phys.step(1 / 60, { throttle: 0, brake: 1, steer: 0, handbrake: false }, collision, "clear", false);
  }
  assert.ok(phys.speed < speedAfterAccel, "Braking must reduce speed");
});

test("hard car impacts flip the impacted vehicle off the road", () => {
  const hitter = new VehiclePhysics({
    vehicleSpec: getVehicleSpec("falcon-gt"),
    x: 0,
    y: 0,
    z: 0,
    yaw: 0
  });
  const victim = new VehiclePhysics({
    vehicleSpec: getVehicleSpec("thunder-x"),
    x: 0,
    y: 0,
    z: -2.0,
    yaw: 0
  });
  // Hitter charging forward (-Z) into the victim
  hitter.vx = 0;
  hitter.vz = -28;
  hitter.speed = 28;
  victim.vx = 0;
  victim.vz = -4;
  victim.speed = 4;

  const result = VehiclePhysics.resolveCarCollision(hitter, victim, {
    aIsPlayer: true,
    bIsPlayer: false
  });
  assert.equal(result.hit, true);
  assert.equal(result.flipped, true);
  assert.equal(victim.isFlipping, true);
  assert.ok(victim.vy > 4, "Flipped car should launch upward");
});

test("AI waypoint navigation and overtaking lane avoidance", () => {
  const track = getTrackSpec("crystal-lake");
  const spline = new TrackSpline(track.controlPoints, 480);
  const collision = new TrackCollision(track, spline);
  const grid = generateStartingGrid({ spline, totalCompetitors: 4, playerStartMode: "back" });

  const aiPhys = new VehiclePhysics({
    vehicleSpec: getVehicleSpec("thunder-x"),
    x: grid.aiSlots[0].x,
    y: grid.aiSlots[0].y,
    z: grid.aiSlots[0].z,
    yaw: grid.aiSlots[0].yaw
  });
  aiPhys.sampleIndex = grid.aiSlots[0].sampleIndex;

  const blockerPhys = new VehiclePhysics({
    vehicleSpec: getVehicleSpec("mountain-beast"),
    x: aiPhys.x - Math.sin(aiPhys.yaw) * 7,
    y: aiPhys.y,
    z: aiPhys.z - Math.cos(aiPhys.yaw) * 7,
    yaw: aiPhys.yaw
  });

  const driver = new AIDriver({
    id: "ai_0",
    name: "Turbo Tiger",
    physics: aiPhys,
    personalityId: "overtaker",
    difficulty: "hard",
    preferredLane: 0
  });

  const lane = computeOvertakeLaneOffset({
    selfRacer: driver,
    allRacers: [driver, { id: "blocker", physics: blockerPhys }],
    trackWidth: track.trackWidth,
    preferredLane: 0,
    aggression: 1.0
  });
  assert.notEqual(lane, 0, "Overtaker should pick passing lane around blocker ahead");

  for (let i = 0; i < 60; i++) {
    const inp = driver.computeInput(1 / 60, spline, collision, [driver]);
    aiPhys.step(1 / 60, inp, collision, "clear", false);
  }
  assert.ok(aiPhys.speed > 10, "AI driver should accelerate smoothly along spline");
});

test("checkpoints, ordered lap detection, wrong-way rejection, positions & standings", () => {
  const track = getTrackSpec("neon-city");
  const spline = new TrackSpline(track.controlPoints, 480);
  const { checkpoints, finishLine } = generateTrackCheckpoints(track, spline);
  const lapMgr = new LapManager({ checkpoints, finishLine, totalLaps: 2 });
  const posMgr = new PositionManager(lapMgr);

  const p1 = new VehiclePhysics({ vehicleSpec: getVehicleSpec("falcon-gt") });
  const p2 = new VehiclePhysics({ vehicleSpec: getVehicleSpec("thunder-x") });
  lapMgr.registerRacer("p1", 0.98);
  lapMgr.registerRacer("p2", 0.98);

  // Wrong-way / skipping checkpoints crossing t=0 must NOT count a lap
  p1.trackT = 0.02;
  p1.yaw = Math.atan2(-finishLine.tangent.x, -finishLine.tangent.z);
  lapMgr.updateRacer("p1", p1, 5000);
  assert.equal(lapMgr.getState("p1").completedLaps, 0);

  // Simulate passing all checkpoints in order for Lap 1 & Lap 2
  for (let lap = 1; lap <= 2; lap++) {
    for (const cp of checkpoints) {
      p1.x = cp.position.x;
      p1.z = cp.position.z;
      p1.yaw = Math.atan2(-cp.tangent.x, -cp.tangent.z);
      p1.trackT = cp.t;
      lapMgr.updateRacer("p1", p1, lap * 20000 + cp.index * 1000);
    }
    p1.trackT = 0.95;
    lapMgr.updateRacer("p1", p1, lap * 30000);
    p1.x = finishLine.position.x;
    p1.z = finishLine.position.z;
    p1.yaw = Math.atan2(-finishLine.tangent.x, -finishLine.tangent.z);
    p1.trackT = 0.02;
    lapMgr.updateRacer("p1", p1, lap * 31000);
  }

  assert.equal(lapMgr.getState("p1").completedLaps, 2);
  assert.equal(lapMgr.getState("p1").finished, true);

  const ordered = posMgr.update([
    { id: "p2", name: "AI", carId: "thunder-x", isPlayer: false, physics: p2 },
    { id: "p1", name: "Player", carId: "falcon-gt", isPlayer: true, physics: p1 }
  ]);
  assert.equal(ordered[0].id, "p1");
  assert.equal(posMgr.getPosition("p1"), 1);

  const standings = computeFinalStandings({
    orderedRacers: ordered,
    lapManager: lapMgr,
    raceElapsedMs: 62000
  });
  assert.equal(standings[0].position, 1);
  assert.equal(standings[0].is_player, true);
  assert.equal(standings[1].position, 2);
});
