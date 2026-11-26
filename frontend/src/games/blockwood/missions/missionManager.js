/**
 * Child-Friendly Missions & Achievement Badges Tracker.
 * Pure JS module.
 */

import { BLOCK_IDS } from "../blocks/blockRegistry.js";

export const MISSIONS = [
  {
    id: "build_home",
    title: "Build a Cozy Home",
    description: "Place 12 building blocks (planks, bricks, glass, stone, or roof tiles).",
    target: 12,
    statKey: "buildingBlocksPlaced",
    badgeTitle: "Junior Architect"
  },
  {
    id: "plant_garden",
    title: "Plant a Happy Garden",
    description: "Place 4 flowers, mushrooms, or garden planters.",
    target: 4,
    statKey: "gardenBlocksPlaced",
    badgeTitle: "Garden Friend"
  },
  {
    id: "sky_tower",
    title: "Create a Lookout Tower",
    description: "Place a block high up at altitude Y >= 44.",
    target: 1,
    statKey: "highBlocksPlaced",
    badgeTitle: "Cloud Toucher"
  },
  {
    id: "bridge_builder",
    title: "Build a Bridge",
    description: "Place 5 blocks above water or across a valley.",
    target: 5,
    statKey: "bridgeBlocksPlaced",
    badgeTitle: "Bridge Engineer"
  },
  {
    id: "biome_explorer",
    title: "Explore Different Biomes",
    description: "Visit at least 2 biomes (e.g. Meadow, Forest, Desert, Snowy, Mountain).",
    target: 2,
    statKey: "biomesDiscoveredCount",
    badgeTitle: "World Explorer"
  },
  {
    id: "craft_master",
    title: "Workshop Crafter",
    description: "Craft 2 items in the Crafting Station.",
    target: 2,
    statKey: "itemsCrafted",
    badgeTitle: "Master Crafter"
  }
];

const BUILDING_SET = new Set([
  BLOCK_IDS.WOODEN_PLANKS,
  BLOCK_IDS.BRICKS,
  BLOCK_IDS.GLASS,
  BLOCK_IDS.COBBLESTONE,
  BLOCK_IDS.STONE_BRICKS,
  BLOCK_IDS.TIMBER_PILLAR,
  BLOCK_IDS.ROOF_TILE,
  BLOCK_IDS.GLOW_BLOCK,
  BLOCK_IDS.CRAFT_BENCH
]);

const GARDEN_SET = new Set([
  BLOCK_IDS.FLOWER_RED,
  BLOCK_IDS.FLOWER_YELLOW,
  BLOCK_IDS.MUSHROOM,
  BLOCK_IDS.GARDEN_PLANTER
]);

export class MissionManager {
  constructor({ savedAchievements, savedMissions, onUnlock }) {
    this.unlocked = new Set(savedAchievements?.unlocked || []);
    this.stats = { ...(savedAchievements?.stats || {}) };
    this.completed = new Set(savedMissions?.completed || []);
    this.discoveredBiomes = new Set();
    this.onUnlock = onUnlock || (() => {});
  }

  recordBlockPlaced(blockId, y, belowBlockId) {
    this._inc("totalBlocksPlaced", 1);
    if (BUILDING_SET.has(blockId)) this._inc("buildingBlocksPlaced", 1);
    if (GARDEN_SET.has(blockId)) this._inc("gardenBlocksPlaced", 1);
    if (y >= 44) this._inc("highBlocksPlaced", 1);
    if (belowBlockId === BLOCK_IDS.WATER || belowBlockId === BLOCK_IDS.AIR) {
      this._inc("bridgeBlocksPlaced", 1);
    }
    this._evaluate();
  }

  recordBlockBroken() {
    this._inc("blocksBroken", 1);
    this._evaluate();
  }

  recordCraft() {
    this._inc("itemsCrafted", 1);
    this._evaluate();
  }

  recordBiome(biomeName) {
    if (!biomeName || this.discoveredBiomes.has(biomeName)) return;
    this.discoveredBiomes.add(biomeName);
    this.stats.biomesDiscoveredCount = Math.max(
      this.stats.biomesDiscoveredCount || 0,
      this.discoveredBiomes.size
    );
    this._evaluate();
  }

  _inc(key, delta) {
    this.stats[key] = (this.stats[key] || 0) + delta;
  }

  _evaluate() {
    for (const m of MISSIONS) {
      const val = this.stats[m.statKey] || 0;
      if (val >= m.target && !this.completed.has(m.id)) {
        this.completed.add(m.id);
        this.unlocked.add(m.id);
        this.onUnlock(m);
      }
    }
  }

  getMissionList() {
    return MISSIONS.map((m) => {
      const current = Math.min(m.target, this.stats[m.statKey] || 0);
      return {
        ...m,
        current,
        done: this.completed.has(m.id)
      };
    });
  }

  serialize() {
    const progress = {};
    for (const m of MISSIONS) {
      progress[m.id] = this.stats[m.statKey] || 0;
    }
    return {
      achievements: {
        unlocked: Array.from(this.unlocked),
        stats: { ...this.stats }
      },
      missions: {
        completed: Array.from(this.completed),
        progress
      }
    };
  }
}
