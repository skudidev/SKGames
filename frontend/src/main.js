import "./styles/main.css";
import { api } from "./services/api.js";
import {
  clearAuthSession,
  getAuthToken,
  getStoredUser,
} from "./services/authSession.js";
import { renderHeader } from "./components/header.js";
import { renderHomePage } from "./pages/homePage.js";
import { renderAuthPage } from "./pages/authPage.js";
import { renderBlockwoodLobbyPage } from "./pages/blockwoodLobbyPage.js";
import { mountBlockwoodGame } from "./games/blockwood/main.js";
import { mountVelocityRushGame } from "./games/velocity-rush/main.js";
import { mountPuzzleWorkshopGame } from "./games/puzzle-workshop/main.js";
import { mountSkyRallyGame } from "./games/sky-rally/main.js";
import { mountLogicLabGame } from "./games/logic-lab/main.js";
import { mountIslandAdventureGame } from "./games/island-adventure/main.js";
import { mountMiniSportsArenaGame } from "./games/mini-sports-arena/main.js";
import { mountPalaceRunnerGame } from "./games/palace-runner/main.js";
import { mountNeonBayGame } from "./games/neon-bay/main.js";

const appEl = document.getElementById("app");
let activeCleanup = null;
let currentUser = getStoredUser();

const SIMPLE_GAME_MOUNTERS = {
  "/games/velocity-rush": mountVelocityRushGame,
  "/games/puzzle-workshop": mountPuzzleWorkshopGame,
  "/games/sky-rally": mountSkyRallyGame,
  "/games/logic-lab": mountLogicLabGame,
  "/games/island-adventure": mountIslandAdventureGame,
  "/games/mini-sports-arena": mountMiniSportsArenaGame,
  "/games/palace-runner": mountPalaceRunnerGame,
  "/games/neon-bay": mountNeonBayGame,
};

async function ensureAuthenticated() {
  const token = getAuthToken();
  if (!token) {
    currentUser = null;
    return false;
  }
  try {
    currentUser = await api.getMe();
    return true;
  } catch {
    clearAuthSession();
    currentUser = null;
    return false;
  }
}

function showAuthScreen() {
  if (typeof activeCleanup === "function") {
    activeCleanup();
    activeCleanup = null;
  }
  appEl.innerHTML = "";
  appEl.appendChild(
    renderAuthPage({
      onAuthenticated: (user) => {
        currentUser = user;
        renderRoute(window.location.pathname || "/", false);
      },
    })
  );
}

async function handleLogout() {
  try {
    await api.logout();
  } catch {
    /* ignore */
  }
  clearAuthSession();
  currentUser = null;
  showAuthScreen();
}

async function renderRoute(path, push = false) {
  const ok = await ensureAuthenticated();
  if (!ok) {
    showAuthScreen();
    return;
  }

  if (push && window.location.pathname !== path) {
    window.history.pushState({}, "", path);
  }

  if (typeof activeCleanup === "function") {
    activeCleanup();
    activeCleanup = null;
  }

  const normalized = path.replace(/\/+$/, "") || "/";
  const headerOpts = {
    health: null,
    user: currentUser,
    onNavigate: navigate,
    onLogout: handleLogout,
  };

  const simpleMounter = SIMPLE_GAME_MOUNTERS[normalized];
  if (simpleMounter) {
    appEl.innerHTML = "";
    activeCleanup = await simpleMounter({
      container: appEl,
      onExitToHome: () => navigate("/"),
    });
    return;
  }

  const playMatch = normalized.match(/^\/games\/blockwood\/play\/([a-zA-Z0-9_-]+)$/);
  if (playMatch) {
    const worldId = decodeURIComponent(playMatch[1]);
    appEl.innerHTML = "";
    activeCleanup = await mountBlockwoodGame({
      container: appEl,
      worldId,
      onExitToLobby: () => navigate("/games/blockwood"),
      onExitToHome: () => navigate("/"),
    });
    return;
  }

  if (normalized === "/games/blockwood") {
    const [health, worlds] = await Promise.all([
      api.getHealth().catch(() => null),
      api.listWorlds().catch(() => []),
    ]);
    appEl.innerHTML = "";
    appEl.appendChild(
      renderHeader({
        ...headerOpts,
        activeNav: "games",
        health,
      })
    );
    appEl.appendChild(
      renderBlockwoodLobbyPage({ initialWorlds: worlds, onNavigate: navigate })
    );
    return;
  }

  const [health, gamesCatalog, worlds] = await Promise.all([
    api.getHealth().catch(() => null),
    api.getGames().catch(() => ({ games: [] })),
    api.listWorlds().catch(() => []),
  ]);
  appEl.innerHTML = "";
  appEl.appendChild(
    renderHeader({
      ...headerOpts,
      activeNav: "home",
      health,
    })
  );
  appEl.appendChild(
    renderHomePage({ gamesCatalog, worlds, health, onNavigate: navigate })
  );
}

export function navigate(path) {
  renderRoute(path, true);
}

window.addEventListener("popstate", () => {
  renderRoute(window.location.pathname, false);
});

renderRoute(window.location.pathname, false);
