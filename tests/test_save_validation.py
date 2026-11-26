"""Tests for validation, path traversal safety, conflicts, and payload limits."""

from __future__ import annotations

from fastapi.testclient import TestClient


def test_invalid_world_ids_and_traversal(client: TestClient) -> None:
    assert client.get("/api/v1/worlds/bad!id").status_code == 400
    assert client.get("/api/v1/worlds/missing_world_123").status_code == 404
    # Path traversal segment
    resp = client.get("/api/v1/worlds/..%2F..%2Fetc")
    assert resp.status_code in (400, 404)


def test_invalid_block_ids_rejected(client: TestClient) -> None:
    world = client.post("/api/v1/worlds", json={"name": "Validation World"}).json()
    wid = world["world_id"]

    resp = client.post(
        f"/api/v1/worlds/{wid}/save",
        json={
            "expected_revision": 1,
            "chunks": [{"chunk_x": 0, "chunk_z": 0, "changes": {"1,20,1": 999}}],
        },
    )
    assert resp.status_code == 400


def test_revision_conflict_detection(client: TestClient) -> None:
    world = client.post("/api/v1/worlds", json={"name": "Shared World"}).json()
    wid = world["world_id"]

    # Device A saves revision 1 -> becomes 2
    r1 = client.post(
        f"/api/v1/worlds/{wid}/save",
        json={"expected_revision": 1, "tutorial_completed": True},
    )
    assert r1.status_code == 200
    assert r1.json()["revision"] == 2

    # Device B still thinks revision is 1 -> 409 Conflict
    r2 = client.post(
        f"/api/v1/worlds/{wid}/save",
        json={"expected_revision": 1, "tutorial_completed": False},
    )
    assert r2.status_code == 409
    err = r2.json()
    assert err["error"] == "revision_conflict"
    assert err["current_revision"] == 2


def test_oversized_save_and_import_rejected(client: TestClient) -> None:
    world = client.post("/api/v1/worlds", json={"name": "Size Check"}).json()
    wid = world["world_id"]

    huge_changes = {f"{x%16},{y%64},{(x//16)%16}": 1 for x in range(256) for y in range(20)}
    resp = client.post(
        f"/api/v1/worlds/{wid}/save",
        json={
            "expected_revision": 1,
            "chunks": [{"chunk_x": 0, "chunk_z": 0, "changes": huge_changes}],
        },
    )
    assert resp.status_code == 413

    bad_import = client.post("/api/v1/worlds/import", json={"export_format": "wrong", "world": {}})
    assert bad_import.status_code == 400
