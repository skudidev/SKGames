"""Tests for local username/password auth and users.json storage."""

from __future__ import annotations

import json
from pathlib import Path

from fastapi.testclient import TestClient

from backend.config import AppConfig


def test_register_login_and_me(client: TestClient, temp_config: AppConfig) -> None:
    reg = client.post(
        "/api/v1/auth/register",
        json={"name": "Alex Kid", "username": "alex", "password": "play12"},
    )
    assert reg.status_code == 200
    body = reg.json()
    assert body["user"]["username"] == "alex"
    assert body["user"]["name"] == "Alex Kid"
    assert body["token"]

    users_path: Path = temp_config.users_file
    saved = json.loads(users_path.read_text(encoding="utf-8"))
    assert len(saved["users"]) == 1
    assert saved["users"][0]["username"] == "alex"
    assert saved["users"][0]["password"] == "play12"

    dup = client.post(
        "/api/v1/auth/register",
        json={"name": "Other", "username": "Alex", "password": "other1"},
    )
    assert dup.status_code == 409

    bad = client.post(
        "/api/v1/auth/login",
        json={"username": "alex", "password": "wrong"},
    )
    assert bad.status_code == 401

    login = client.post(
        "/api/v1/auth/login",
        json={"username": "alex", "password": "play12"},
    )
    assert login.status_code == 200
    token = login.json()["token"]

    me = client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert me.status_code == 200
    assert me.json()["username"] == "alex"

    logout = client.post("/api/v1/auth/logout", headers={"Authorization": f"Bearer {token}"})
    assert logout.status_code == 200
    me_after = client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert me_after.status_code == 401


def test_password_max_eight_chars(client: TestClient) -> None:
    resp = client.post(
        "/api/v1/auth/register",
        json={"name": "Sam", "username": "sam", "password": "toolong99"},
    )
    assert resp.status_code == 400
