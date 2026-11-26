/**
 * Centralized REST API client for Blockwood Game Center.
 * All requests go to the same origin (/api/v1/*).
 */

import { authHeaders, clearAuthSession } from "./authSession.js";

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
      ...(options.headers || {})
    },
    ...options
  });

  let data = null;
  const text = await response.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { detail: text };
    }
  }

  if (!response.ok) {
    if (response.status === 401 && url.includes("/api/v1/auth/me")) {
      clearAuthSession();
    }
    const err = new Error(data?.detail || `Request failed (${response.status})`);
    err.status = response.status;
    err.code = data?.error || "api_error";
    err.payload = data;
    throw err;
  }
  return data;
}

export const api = {
  register(payload) {
    return requestJson("/api/v1/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  login(payload) {
    return requestJson("/api/v1/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  getMe() {
    return requestJson("/api/v1/auth/me");
  },
  logout() {
    return requestJson("/api/v1/auth/logout", { method: "POST" });
  },
  getMyScores() {
    return requestJson("/api/v1/scores/me");
  },
  getMyGameScores(gameId) {
    return requestJson(`/api/v1/scores/me/${encodeURIComponent(gameId)}`);
  },
  patchMyGameScores(gameId, scores) {
    return requestJson(`/api/v1/scores/me/${encodeURIComponent(gameId)}`, {
      method: "PATCH",
      body: JSON.stringify({ scores }),
    });
  },
  getHealth() {
    return requestJson("/api/v1/health");
  },
  getGames() {
    return requestJson("/api/v1/games");
  },
  listWorlds() {
    return requestJson("/api/v1/worlds");
  },
  createWorld(payload) {
    return requestJson("/api/v1/worlds", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },
  getWorld(worldId) {
    return requestJson(`/api/v1/worlds/${encodeURIComponent(worldId)}`);
  },
  renameWorld(worldId, name) {
    return requestJson(`/api/v1/worlds/${encodeURIComponent(worldId)}`, {
      method: "PATCH",
      body: JSON.stringify({ name })
    });
  },
  deleteWorld(worldId) {
    return requestJson(`/api/v1/worlds/${encodeURIComponent(worldId)}`, {
      method: "DELETE"
    });
  },
  getChunk(worldId, chunkX, chunkZ) {
    return requestJson(
      `/api/v1/worlds/${encodeURIComponent(worldId)}/chunks/${chunkX}/${chunkZ}`
    );
  },
  saveWorld(worldId, savePayload) {
    return requestJson(`/api/v1/worlds/${encodeURIComponent(worldId)}/save`, {
      method: "POST",
      body: JSON.stringify(savePayload)
    });
  },
  exportWorldUrl(worldId) {
    return `/api/v1/worlds/${encodeURIComponent(worldId)}/export`;
  },
  importWorld(bundle) {
    return requestJson("/api/v1/worlds/import", {
      method: "POST",
      body: JSON.stringify(bundle)
    });
  },
  // Velocity Rush 3D endpoints
  vrGetCars() {
    return requestJson("/api/v1/velocity-rush/cars");
  },
  vrGetTracks() {
    return requestJson("/api/v1/velocity-rush/tracks");
  },
  vrGetConfig() {
    return requestJson("/api/v1/velocity-rush/config");
  },
  vrGetProfile() {
    return requestJson("/api/v1/velocity-rush/profile");
  },
  vrPatchProfile(payload) {
    return requestJson("/api/v1/velocity-rush/profile", {
      method: "PATCH",
      body: JSON.stringify(payload)
    });
  },
  vrRecordRace(payload) {
    return requestJson("/api/v1/velocity-rush/races", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },
  vrGetHistory() {
    return requestJson("/api/v1/velocity-rush/history");
  },
  vrGetLeaderboard() {
    return requestJson("/api/v1/velocity-rush/leaderboard");
  },
  vrGetAchievements() {
    return requestJson("/api/v1/velocity-rush/achievements");
  },
  vrClaimReward(payload) {
    return requestJson("/api/v1/velocity-rush/rewards/claim", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },
  vrListChampionships() {
    return requestJson("/api/v1/velocity-rush/championships");
  },
  vrCreateChampionship(payload) {
    return requestJson("/api/v1/velocity-rush/championships", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },
  vrAdvanceChampionship(championshipId, payload) {
    return requestJson(
      `/api/v1/velocity-rush/championships/${encodeURIComponent(championshipId)}`,
      {
        method: "PATCH",
        body: JSON.stringify(payload)
      }
    );
  }
};
