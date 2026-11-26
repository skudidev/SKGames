/**
 * Fair AI Difficulty Profiles (no cheating/teleportation).
 * Pure JS module.
 */

export const AI_DIFFICULTY = {
  easy: {
    id: "easy",
    throttleCap: 0.78,
    corneringScale: 0.82,
    overtakeRate: 0.4,
    lookAheadBonus: 0
  },
  normal: {
    id: "normal",
    throttleCap: 0.9,
    corneringScale: 0.95,
    overtakeRate: 0.75,
    lookAheadBonus: 2
  },
  hard: {
    id: "hard",
    throttleCap: 0.99,
    corneringScale: 1.06,
    overtakeRate: 1.0,
    lookAheadBonus: 4
  }
};

export function getDifficultyConfig(level = "normal") {
  return AI_DIFFICULTY[level] || AI_DIFFICULTY.normal;
}
