"""Tests for world CRUD endpoints."""

from __future__ import annotations

from fastapi.testclient import TestClient


def test_create_list_load_rename_delete_world(client: TestClient) -> None:
    # Create world
    create_resp = client.post(
        "/api/v1/worlds",
        json={
            "name": "Sunny Meadow",
            "seed": 123456,
            "game_mode": "creative",
            "biome_preference": "meadow",
            "world_size": "standard",
            "render_distance": 4,
        },
    )
    assert create_resp.status_code == 201
    created = create_resp.json()
    world_id = created["world_id"]
    assert created["name"] == "Sunny Meadow"
    assert created["seed"] == 123456
    assert created["revision"] == 1

    # List worlds
    list_resp = client.get("/api/v1/worlds")
    assert list_resp.status_code == 200
    worlds = list_resp.json()
    assert len(worlds) == 1
    assert worlds[0]["world_id"] == world_id

    # Load world
    load_resp = client.get(f"/api/v1/worlds/{world_id}")
    assert load_resp.status_code == 200
    assert load_resp.json()["name"] == "Sunny Meadow"

    # Rename world
    rename_resp = client.patch(
        f"/api/v1/worlds/{world_id}",
        json={"name": "Sunny Treehouse"},
    )
    assert rename_resp.status_code == 200
    renamed = rename_resp.json()
    assert renamed["name"] == "Sunny Treehouse"
    assert renamed["revision"] == 2

    # Delete world
    del_resp = client.delete(f"/api/v1/worlds/{world_id}")
    assert del_resp.status_code == 200
    assert client.get(f"/api/v1/worlds/{world_id}").status_code == 404
    assert client.get("/api/v1/worlds").json() == []
