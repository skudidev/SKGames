/**
 * Extensible Crafting Recipe Registry for Blockwood.
 * Pure JS module (zero browser/Three dependency).
 */

import { BLOCK_IDS } from "../blocks/blockRegistry.js";

export const CRAFTING_RECIPES = [
  {
    id: "planks_from_oak",
    name: "Wooden Planks (from Oak)",
    category: "building",
    ingredients: [{ blockId: BLOCK_IDS.OAK_WOOD, count: 1 }],
    result: { blockId: BLOCK_IDS.WOODEN_PLANKS, count: 4 }
  },
  {
    id: "planks_from_pine",
    name: "Wooden Planks (from Pine)",
    category: "building",
    ingredients: [{ blockId: BLOCK_IDS.PINE_WOOD, count: 1 }],
    result: { blockId: BLOCK_IDS.WOODEN_PLANKS, count: 4 }
  },
  {
    id: "glass_from_sand",
    name: "Clear Glass",
    category: "building",
    ingredients: [{ blockId: BLOCK_IDS.SAND, count: 2 }],
    result: { blockId: BLOCK_IDS.GLASS, count: 2 }
  },
  {
    id: "stone_bricks",
    name: "Carved Stone Bricks",
    category: "building",
    ingredients: [{ blockId: BLOCK_IDS.COBBLESTONE, count: 2 }],
    result: { blockId: BLOCK_IDS.STONE_BRICKS, count: 4 }
  },
  {
    id: "red_bricks",
    name: "Red Bricks",
    category: "building",
    ingredients: [{ blockId: BLOCK_IDS.CLAY, count: 2 }],
    result: { blockId: BLOCK_IDS.BRICKS, count: 4 }
  },
  {
    id: "craft_bench",
    name: "Craft Table",
    category: "furniture",
    ingredients: [{ blockId: BLOCK_IDS.WOODEN_PLANKS, count: 4 }],
    result: { blockId: BLOCK_IDS.CRAFT_BENCH, count: 1 }
  },
  {
    id: "timber_pillar",
    name: "Timber Pillars",
    category: "building",
    ingredients: [{ blockId: BLOCK_IDS.OAK_WOOD, count: 2 }],
    result: { blockId: BLOCK_IDS.TIMBER_PILLAR, count: 4 }
  },
  {
    id: "cozy_roof_tile",
    name: "Cozy Roof Tiles",
    category: "building",
    ingredients: [
      { blockId: BLOCK_IDS.CLAY, count: 2 },
      { blockId: BLOCK_IDS.BRICKS, count: 2 }
    ],
    result: { blockId: BLOCK_IDS.ROOF_TILE, count: 4 }
  },
  {
    id: "garden_planter",
    name: "Garden Planter",
    category: "garden",
    ingredients: [
      { blockId: BLOCK_IDS.WOODEN_PLANKS, count: 2 },
      { blockId: BLOCK_IDS.DIRT, count: 1 },
      { blockId: BLOCK_IDS.FLOWER_RED, count: 1 }
    ],
    result: { blockId: BLOCK_IDS.GARDEN_PLANTER, count: 2 }
  },
  {
    id: "amber_lantern",
    name: "Amber Glow Lantern",
    category: "decor",
    ingredients: [
      { blockId: BLOCK_IDS.WOODEN_PLANKS, count: 2 },
      { blockId: BLOCK_IDS.SAND, count: 1 }
    ],
    result: { blockId: BLOCK_IDS.GLOW_BLOCK, count: 2 }
  },
  {
    id: "star_crystal",
    name: "Starlight Block",
    category: "decor",
    ingredients: [
      { blockId: BLOCK_IDS.GLASS, count: 2 },
      { blockId: BLOCK_IDS.GLOW_BLOCK, count: 1 }
    ],
    result: { blockId: BLOCK_IDS.STAR_CRYSTAL, count: 2 }
  }
];

export function canCraftRecipe(recipe, inventory) {
  return inventory.hasItems(recipe.ingredients);
}

export function executeCraftRecipe(recipe, inventory) {
  if (!canCraftRecipe(recipe, inventory)) return false;
  if (!inventory.consumeItems(recipe.ingredients)) return false;
  inventory.addItem(recipe.result.blockId, recipe.result.count);
  return true;
}
