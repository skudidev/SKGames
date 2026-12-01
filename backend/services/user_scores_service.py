"""
Per-user game scores stored in a simple JSON file (default: data/user_scores.json).

Example:
{
  "players": {
    "alex": {
      "puzzle-workshop": { "stars": 12 },
      "sky-rally": { "best": 64.2 },
      "logic-lab": { "score": 40 },
      "island-adventure": { "score": 120 },
      "mini-sports-arena": { "score": 50, "best": 75 }
    }
  }
}
"""

from __future__ import annotations

import json
import threading
from copy import deepcopy
from pathlib import Path
from typing import Any

DEFAULT_GAMES: dict[str, dict[str, float | int]] = {
    "puzzle-workshop": {"stars": 0},
    "sky-rally": {"best": 0},
    "logic-lab": {"score": 0},
    "island-adventure": {"score": 0},
    "mini-sports-arena": {"score": 0, "best": 0},
    "palace-runner": {"best": 0, "levels": 0},
    "neon-bay": {"score": 0, "missions": 0},
}

KNOWN_GAMES = set(DEFAULT_GAMES.keys())


class UserScoresError(Exception):
    def __init__(self, code: str, detail: str) -> None:
        super().__init__(detail)
        self.code = code
        self.detail = detail


class UserScoresService:
    def __init__(self, scores_file: Path) -> None:
        self.scores_file = scores_file
        self._lock = threading.Lock()
        self.scores_file.parent.mkdir(parents=True, exist_ok=True)
        if not self.scores_file.exists():
            self._write({"players": {}})

    def _read(self) -> dict[str, Any]:
        try:
            raw = self.scores_file.read_text(encoding="utf-8")
            data = json.loads(raw) if raw.strip() else {"players": {}}
        except (OSError, json.JSONDecodeError) as exc:
            raise UserScoresError("scores_file_error", "Could not read scores file.") from exc
        if not isinstance(data, dict) or not isinstance(data.get("players"), dict):
            raise UserScoresError("scores_file_error", "Scores file format is invalid.")
        return data

    def _write(self, data: dict[str, Any]) -> None:
        tmp = self.scores_file.with_suffix(".json.tmp")
        tmp.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        tmp.replace(self.scores_file)

    def _empty_profile(self) -> dict[str, dict[str, float | int]]:
        return deepcopy(DEFAULT_GAMES)

    def _normalize_profile(self, profile: Any) -> dict[str, dict[str, float | int]]:
        base = self._empty_profile()
        if not isinstance(profile, dict):
            return base
        for game_id, defaults in DEFAULT_GAMES.items():
            incoming = profile.get(game_id)
            if not isinstance(incoming, dict):
                continue
            cleaned: dict[str, float | int] = {}
            for key, default_val in defaults.items():
                raw = incoming.get(key, default_val)
                try:
                    num = float(raw)
                except (TypeError, ValueError):
                    num = float(default_val)
                cleaned[key] = int(num) if float(num).is_integer() else round(num, 3)
            base[game_id] = cleaned
        return base

    def ensure_player(self, username: str) -> dict[str, dict[str, float | int]]:
        key = username.strip().lower()
        if not key:
            raise UserScoresError("invalid_username", "Username required.")
        with self._lock:
            data = self._read()
            players = data["players"]
            if key not in players:
                players[key] = self._empty_profile()
                self._write(data)
            else:
                players[key] = self._normalize_profile(players[key])
                self._write(data)
            return deepcopy(players[key])

    def get_scores(self, username: str) -> dict[str, dict[str, float | int]]:
        return self.ensure_player(username)

    def get_game_scores(self, username: str, game_id: str) -> dict[str, float | int]:
        if game_id not in KNOWN_GAMES:
            raise UserScoresError("unknown_game", f"Unknown game: {game_id}")
        profile = self.ensure_player(username)
        return deepcopy(profile[game_id])

    def update_game_scores(
        self, username: str, game_id: str, patch: dict[str, Any]
    ) -> dict[str, float | int]:
        if game_id not in KNOWN_GAMES:
            raise UserScoresError("unknown_game", f"Unknown game: {game_id}")
        if not isinstance(patch, dict) or not patch:
            raise UserScoresError("invalid_scores", "Score update payload is empty.")

        key = username.strip().lower()
        with self._lock:
            data = self._read()
            players = data["players"]
            profile = self._normalize_profile(players.get(key))
            current = dict(profile[game_id])
            allowed = DEFAULT_GAMES[game_id]
            for field, value in patch.items():
                if field not in allowed:
                    continue
                try:
                    num = float(value)
                except (TypeError, ValueError) as exc:
                    raise UserScoresError("invalid_scores", f"Invalid value for {field}.") from exc
                if num < 0:
                    num = 0
                # Keep best times/scores as the better value where relevant
                if field == "best" and game_id in ("sky-rally", "palace-runner"):
                    # lower time is better; 0 means unset
                    prev = float(current.get("best") or 0)
                    if prev <= 0 or num < prev:
                        current["best"] = round(num, 3)
                elif field == "best":
                    current["best"] = max(float(current.get("best") or 0), num)
                    if float(current["best"]).is_integer():
                        current["best"] = int(current["best"])
                elif field in ("score", "stars", "levels", "missions"):
                    current[field] = int(max(float(current.get(field) or 0), num))
                else:
                    current[field] = int(num) if float(num).is_integer() else round(num, 3)
            profile[game_id] = current
            players[key] = profile
            self._write(data)
            return deepcopy(current)
