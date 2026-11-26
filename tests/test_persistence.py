"""Tests for world metadata, chunk persistence, restart survival, and export/import."""

from __future__ import annotations

import json
from fastapi.testclient import TestClient

from backend.config import AppConfig
from backend.main import create_app


def test_save_chunks_and_survive_app_restart(temp_config: AppConfig) -> None:
    app1 = create_app(temp_config)
    with TestClient(app1) as c1:
        world = c1.post(
            "/api/v1/worlds",
            json={"name": "Castle Valley", "seed": 7777, "game_mode": "adventure"},
        ).json()
        wid = world["world_id"]

        save_resp = c1.post(
            f"/api/v1/worlds/{wid}/save",
            json={
                "expected_revision": 1,
                "player": {
                    "position": {"x": 20.5, "y": 41.0, "z": -5.2},
                    "rotation": {"yaw": 1.25, "pitch": -0.3},
                },
                "tutorial_completed": True,
                "chunks": [
                    {
                        "chunk_x": 1,
                        "chunk_z": -1,
                        "changes": {"3,35,4": 13, "3,36,4": 19, "2,30,1": 0},
                    }
                ],
            },
        )
        assert save_resp.status_code == 200
        saved = save_resp.json()
        assert saved["revision"] == 2
        assert saved["saved_chunks"] == 1

    # Simulate full Python server restart by instantiating a brand new app pointing at temp_config
    app2 = create_app(temp_config)
    with TestClient(app2) as c2:
        loaded = c2.get(f"/api/v1/worlds/{wid}").json()
        assert loaded["revision"] == 2
        assert loaded["player"]["position"]["x"] == 20.5
        assert loaded["tutorial_completed"] is True

        chunk_resp = c2.get(f"/api/v1/worlds/{wid}/chunks/1/-1")
        assert chunk_resp.status_code == 200
        chunk = chunk_resp.json()
        assert chunk["changes"] == {"3,35,4": 13, "3,36,4": 19, "2,30,1": 0}

        # Untouched chunk returns empty changes
        empty_chunk = c2.get(f"/api/v1/worlds/{wid}/chunks/5/5").json()
        assert empty_chunk["changes"] == {}


def test_backup_recovery_on_corrupted_primary_and_export_import(
    client: TestClient, temp_config: AppConfig
) -> None:
    world = client.post("/api/v1/worlds", json={"name": "Backup Isle", "seed": 999}).json()
    wid = world["world_id"]

    # First save creates world.json.bak
    res = client.post(
        f"/api/v1/worlds/{wid}/save",
        json={
            "expected_revision": 1,
            "chunks": [{"chunk_x": 0, "chunk_z": 0, "changes": {"5,30,5": 11}}],
        },
    )
    assert res.status_code == 200

    # Export world before corruption check
    export_resp = client.get(f"/api/v1/worlds/{wid}/export")
    assert export_resp.status_code == 200
    bundle = export_resp.json()
    assert bundle["export_format"] == "blockwood-world-v1"
    assert len(bundle["chunks"]) == 1

    # Import into a new world
    bundle_import = {
        "export_format": bundle["export_format"],
        "world": bundle["world"],
        "chunks": bundle["chunks"],
        "new_name": "Cloned Isle",
    }
    imp_resp = client.post("/api/v1/worlds/import", json=bundle_import)
    assert imp_resp.status_code == 201
    imported = imp_resp.json()
    assert imported["world_id"] != wid
    assert imported["name"] == "Cloned Isle"
    assert imported["revision"] == 1
    imp_chunk = client.get(f"/api/v1/worlds/{imported['world_id']}/chunks/0/0").json()
    assert imp_chunk["changes"] == {"5,30,5": 11}

    # Corrupt primary world.json and verify backup fallback works, then corrupt both -> 500 safely
    world_file = temp_config.data_dir / wid / "world.json"
    world_file.write_text("{broken json!!!", encoding="utf-8")
    recovered = client.get(f"/api/v1/worlds/{wid}")
    assert recovered.status_code == 200

    backup_file = temp_config.data_dir / wid / "backups" / "world.json.bak"
    backup_file.write_text("{also broken", encoding="utf-8")
    corrupt_resp = client.get(f"/api/v1/worlds/{wid}")
    assert corrupt_resp.status_code == 500
    assert "temp" not in json.dumps(corrupt_resp.json()).lower()
