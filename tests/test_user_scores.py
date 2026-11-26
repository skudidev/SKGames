"""Tests for per-user game scores stored in user_scores.json."""

from __future__ import annotations

import json
from pathlib import Path

from fastapi.testclient import TestClient

from backend.config import AppConfig


def _register(client: TestClient) -> str:
    resp = client.post(
        "/api/v1/auth/register",
        json={"name": "Riley", "username": "riley", "password": "fun123"},
    )
    assert resp.status_code == 200
    return resp.json()["token"]


def test_scores_created_on_register_and_updated(
    client: TestClient, temp_config: AppConfig
) -> None:
    token = _register(client)
    headers = {"Authorization": f"Bearer {token}"}

    scores_path: Path = temp_config.user_scores_file
    data = json.loads(scores_path.read_text(encoding="utf-8"))
    assert "riley" in data["players"]
    assert data["players"]["riley"]["puzzle-workshop"]["stars"] == 0

    me = client.get("/api/v1/scores/me", headers=headers)
    assert me.status_code == 200
    assert me.json()["username"] == "riley"

    patch = client.patch(
        "/api/v1/scores/me/puzzle-workshop",
        headers=headers,
        json={"scores": {"stars": 5}},
    )
    assert patch.status_code == 200
    assert patch.json()["scores"]["stars"] == 5

    saved = json.loads(scores_path.read_text(encoding="utf-8"))
    assert saved["players"]["riley"]["puzzle-workshop"]["stars"] == 5

    again = client.patch(
        "/api/v1/scores/me/puzzle-workshop",
        headers=headers,
        json={"scores": {"stars": 3}},
    )
    assert again.json()["scores"]["stars"] == 5  # keeps higher score


def test_scores_require_login(client: TestClient) -> None:
    resp = client.get("/api/v1/scores/me")
    assert resp.status_code == 401
