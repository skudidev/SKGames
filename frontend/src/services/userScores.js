/**
 * Load/save per-user game scores from data/user_scores.json via the API.
 */
import { api } from "./api.js";

export async function loadGameScores(gameId) {
  try {
    const data = await api.getMyGameScores(gameId);
    return data?.scores || {};
  } catch {
    return {};
  }
}

export async function saveGameScores(gameId, scores) {
  try {
    const data = await api.patchMyGameScores(gameId, scores);
    return data?.scores || scores;
  } catch {
    return scores;
  }
}
