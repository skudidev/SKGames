import test from "node:test";
import assert from "node:assert/strict";

import { BLOCK_IDS, getBlockDef, isValidBlockId } from "../src/games/blockwood/blocks/blockRegistry.js";
import {
  CHUNK_HEIGHT,
  CHUNK_WIDTH,
  findSafeSpawnPoint,
  generateChunkBaseVoxels,
  voxelIndex
} from "../src/games/blockwood/world/terrainGenerator.js";
import { raycastVoxel } from "../src/games/blockwood/player/raycaster.js";
import { InventoryManager } from "../src/games/blockwood/inventory/inventoryManager.js";
import { CRAFTING_RECIPES, executeCraftRecipe } from "../src/games/blockwood/crafting/craftingRecipes.js";
import { MissionManager } from "../src/games/blockwood/missions/missionManager.js";

test("seeded terrain generation is deterministic", () => {
  const c1 = generateChunkBaseVoxels(0, 0, 424242, "balanced");
  const c2 = generateChunkBaseVoxels(0, 0, 424242, "balanced");
  const c3 = generateChunkBaseVoxels(0, 0, 987654, "balanced");

  assert.equal(c1.length, CHUNK_WIDTH * CHUNK_HEIGHT * CHUNK_WIDTH);
  assert.deepEqual(c1, c2);
  assert.notDeepEqual(c1, c3);

  const spawn = findSafeSpawnPoint(424242, "balanced");
  assert.ok(spawn.y > 24 && spawn.y < CHUNK_HEIGHT);
});

test("block placement, removal, and DDA raycasting", () => {
  const voxels = generateChunkBaseVoxels(0, 0, 1111, "meadow");
  const getBlock = (x, y, z) => {
    if (x < 0 || x >= 16 || y < 0 || y >= CHUNK_HEIGHT || z < 0 || z >= 16) return 0;
    return voxels[voxelIndex(x, y, z)];
  };
  const setBlock = (x, y, z, bid) => {
    voxels[voxelIndex(x, y, z)] = bid;
  };

  // Place a brick block in open sky and raycast onto it
  setBlock(5, 60, 5, BLOCK_IDS.BRICKS);
  assert.equal(getBlock(5, 60, 5), BLOCK_IDS.BRICKS);
  assert.equal(isValidBlockId(BLOCK_IDS.BRICKS), true);
  assert.equal(getBlockDef(BLOCK_IDS.BRICKS).solid, true);

  const hit = raycastVoxel(
    { x: 5.5, y: 63.5, z: 5.5 },
    { x: 0, y: -1, z: 0 },
    6,
    getBlock
  );
  assert.equal(hit.hit, true);
  assert.deepEqual(hit.blockPos, { x: 5, y: 60, z: 5 });
  assert.deepEqual(hit.normal, { x: 0, y: 1, z: 0 });
  assert.deepEqual(hit.placePos, { x: 5, y: 61, z: 5 });

  // Place adjacent block and remove original
  setBlock(hit.placePos.x, hit.placePos.y, hit.placePos.z, BLOCK_IDS.GLOW_BLOCK);
  setBlock(hit.blockPos.x, hit.blockPos.y, hit.blockPos.z, BLOCK_IDS.AIR);
  assert.equal(getBlock(5, 61, 5), BLOCK_IDS.GLOW_BLOCK);
  assert.equal(getBlock(5, 60, 5), BLOCK_IDS.AIR);
});

test("inventory management, crafting, and serialization round-trip", () => {
  const inv = new InventoryManager({ gameMode: "adventure" });
  inv.addItem(BLOCK_IDS.OAK_WOOD, 2);
  assert.equal(inv.countItem(BLOCK_IDS.OAK_WOOD), 2);

  const planksRecipe = CRAFTING_RECIPES.find((r) => r.id === "planks_from_oak");
  assert.ok(planksRecipe);
  const crafted = executeCraftRecipe(planksRecipe, inv);
  assert.equal(crafted, true);
  assert.equal(inv.countItem(BLOCK_IDS.OAK_WOOD), 1);
  assert.equal(inv.countItem(BLOCK_IDS.WOODEN_PLANKS), 4);

  // Consume from selected slot where planks live
  const plankSlotIdx = inv.hotbar.findIndex((s) => s.block_id === BLOCK_IDS.WOODEN_PLANKS);
  assert.ok(plankSlotIdx >= 0);
  inv.selectSlot(plankSlotIdx);
  assert.equal(inv.consumeSelected(1), true);
  assert.equal(inv.countItem(BLOCK_IDS.WOODEN_PLANKS), 3);

  // Serialization & deserialization
  const serialized = inv.serialize();
  const restored = new InventoryManager({ gameMode: "adventure", savedInventory: serialized });
  assert.equal(restored.countItem(BLOCK_IDS.WOODEN_PLANKS), 3);
  assert.equal(restored.selectedSlot, plankSlotIdx);
});

test("mission progress unlocks achievement badge", () => {
  const unlocked = [];
  const mgr = new MissionManager({
    onUnlock: (m) => unlocked.push(m.id)
  });
  for (let i = 0; i < 4; i++) {
    mgr.recordBlockPlaced(BLOCK_IDS.FLOWER_RED, 30, BLOCK_IDS.GRASS);
  }
  assert.ok(unlocked.includes("plant_garden"));
  const serialized = mgr.serialize();
  assert.ok(serialized.achievements.unlocked.includes("plant_garden"));
});
