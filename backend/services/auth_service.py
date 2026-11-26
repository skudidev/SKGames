"""
Simple file-based user accounts for Blockwood Game Center.

Accounts are stored in a plain JSON file (default: data/users.json) so parents
can open and maintain usernames/passwords on the home LAN server.

Example data/users.json:
{
  "users": [
    { "name": "Alex", "username": "alex", "password": "play1234" }
  ]
}

Passwords are limited to 8 characters (max) as a kid-friendly rule.
"""

from __future__ import annotations

import json
import re
import secrets
import threading
from pathlib import Path
from typing import Any

USERNAME_RE = re.compile(r"^[A-Za-z0-9_]{1,24}$")
NAME_RE = re.compile(r"^[\w \-'.]{1,40}$", re.UNICODE)


class AuthError(Exception):
    def __init__(self, code: str, detail: str) -> None:
        super().__init__(detail)
        self.code = code
        self.detail = detail


class AuthService:
    """Register / login against a single JSON users file."""

    def __init__(self, users_file: Path) -> None:
        self.users_file = users_file
        self._lock = threading.Lock()
        self._sessions: dict[str, dict[str, str]] = {}
        self.users_file.parent.mkdir(parents=True, exist_ok=True)
        if not self.users_file.exists():
            self._write({"users": []})

    def _read(self) -> dict[str, Any]:
        try:
            raw = self.users_file.read_text(encoding="utf-8")
            data = json.loads(raw) if raw.strip() else {"users": []}
        except (OSError, json.JSONDecodeError) as exc:
            raise AuthError("users_file_error", "Could not read users file.") from exc
        if not isinstance(data, dict) or not isinstance(data.get("users"), list):
            raise AuthError("users_file_error", "Users file format is invalid.")
        return data

    def _write(self, data: dict[str, Any]) -> None:
        tmp = self.users_file.with_suffix(".json.tmp")
        tmp.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        tmp.replace(self.users_file)

    @staticmethod
    def _normalize_username(username: str) -> str:
        return username.strip()

    @staticmethod
    def _validate_fields(name: str, username: str, password: str) -> tuple[str, str, str]:
        name = name.strip()
        username = username.strip()
        password = password.strip()
        if not name or not NAME_RE.match(name):
            raise AuthError("invalid_name", "Name must be 1–40 letters/numbers.")
        if not USERNAME_RE.match(username):
            raise AuthError(
                "invalid_username",
                "Username must be 1–24 letters, numbers, or underscores.",
            )
        if not password or len(password) > 8:
            raise AuthError("invalid_password", "Password must be 1–8 characters.")
        return name, username, password

    def register(self, name: str, username: str, password: str) -> dict[str, str]:
        name, username, password = self._validate_fields(name, username, password)
        with self._lock:
            data = self._read()
            for user in data["users"]:
                if str(user.get("username", "")).lower() == username.lower():
                    raise AuthError("username_taken", "That username is already taken.")
            data["users"].append(
                {"name": name, "username": username, "password": password}
            )
            self._write(data)
            return self._create_session(name, username)

    def login(self, username: str, password: str) -> dict[str, str]:
        username = self._normalize_username(username)
        password = (password or "").strip()
        if not username or not password or len(password) > 8:
            raise AuthError("invalid_credentials", "Invalid username or password.")
        with self._lock:
            data = self._read()
            for user in data["users"]:
                if str(user.get("username", "")).lower() != username.lower():
                    continue
                if str(user.get("password", "")) != password:
                    raise AuthError("invalid_credentials", "Invalid username or password.")
                name = str(user.get("name") or user.get("username"))
                return self._create_session(name, str(user.get("username")))
            raise AuthError("invalid_credentials", "Invalid username or password.")

    def _create_session(self, name: str, username: str) -> dict[str, str]:
        token = secrets.token_hex(16)
        self._sessions[token] = {"name": name, "username": username}
        return {"token": token, "name": name, "username": username}

    def logout(self, token: str | None) -> None:
        if not token:
            return
        with self._lock:
            self._sessions.pop(token, None)

    def get_user(self, token: str | None) -> dict[str, str] | None:
        if not token:
            return None
        with self._lock:
            user = self._sessions.get(token)
            return dict(user) if user else None
