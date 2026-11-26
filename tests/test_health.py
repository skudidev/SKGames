"""Tests for health and game catalog endpoints."""

from __future__ import annotations

from fastapi.testclient import TestClient


def test_health_endpoint(client: TestClient) -> None:
    resp = client.get("/api/v1/health")
    assert resp.status_code == 200
    data = resp.json()
    assert data["status"] == "ok"
    assert data["service"] == "Blockwood Game Center"
    assert data["local_only"] is True


def test_games_catalog_endpoint(client: TestClient) -> None:
    resp = client.get("/api/v1/games")
    assert resp.status_code == 200
    data = resp.json()
    assert data["total"] >= 8
    assert data["playable_count"] >= 8
    ids = [g["id"] for g in data["games"]]
    assert "blockwood" in ids
    assert "puzzle-workshop" in ids
    assert "sky-rally" in ids
    assert "space-garden" not in ids
    assert "logic-lab" in ids
    assert "island-adventure" in ids
    assert "tower-builder" not in ids
    assert "mini-sports-arena" in ids
    assert "palace-runner" in ids
    for gid in ids:
        game = next(g for g in data["games"] if g["id"] == gid)
        assert game["status"] == "playable"
    blockwood = next(g for g in data["games"] if g["id"] == "blockwood")
    assert blockwood["featured"] is True
