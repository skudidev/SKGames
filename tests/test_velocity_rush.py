"""Comprehensive backend tests for Velocity Rush 3D."""

from __future__ import annotations

from fastapi.testclient import TestClient

from backend.config import AppConfig
from backend.main import create_app


def _sample_standings(competitors: int = 4) -> list[dict[str, object]]:
    rows = [
        {
            "name": "Player",
            "car_id": "falcon-gt",
            "is_player": True,
            "position": 1,
            "total_time_ms": 92000,
            "best_lap_ms": 29500,
        }
    ]
    names = ["Turbo Tiger", "Speedy Fox", "Rocket Racer", "Blue Falcon", "Lightning Leo"]
    for i in range(1, competitors):
        rows.append(
            {
                "name": names[i - 1],
                "car_id": "thunder-x",
                "is_player": False,
                "position": i + 1,
                "total_time_ms": 92000 + i * 1500,
                "best_lap_ms": 30000 + i * 500,
            }
        )
    return rows


def test_velocity_rush_registration_and_catalogs(client: TestClient) -> None:
    games = client.get("/api/v1/games").json()["games"]
    vr = next(g for g in games if g["id"] == "velocity-rush")
    assert vr["name"] == "Velocity Rush 3D"
    assert vr["category"] == "Racing"
    assert vr["status"] == "playable"
    assert vr["route"] == "/games/velocity-rush"

    cars = client.get("/api/v1/velocity-rush/cars").json()
    assert len(cars) == 12
    assert {c["vehicle_class"] for c in cars} == {"sports", "supercar", "offroad", "electric"}

    tracks = client.get("/api/v1/velocity-rush/tracks").json()
    assert len(tracks) == 6
    cfg = client.get("/api/v1/velocity-rush/config").json()
    assert cfg["default_laps"] == 3
    assert cfg["default_competitors"] == 6


def test_profile_customization_persistence_and_restart(temp_config: AppConfig) -> None:
    app1 = create_app(temp_config)
    with TestClient(app1) as c1:
        bundle = c1.get("/api/v1/velocity-rush/profile").json()
        assert bundle["profile"]["revision"] == 1
        assert bundle["profile"]["selected_car_id"] == "falcon-gt"

        patch_resp = c1.patch(
            "/api/v1/velocity-rush/profile",
            json={
                "expected_revision": 1,
                "selected_car_id": "phantom-v12",
                "customizations": {
                    "phantom-v12": {
                        "paint_color": "#0ea5e9",
                        "finish": "pearl",
                        "stripe_style": "chevron",
                        "stripe_color": "#ffffff",
                        "rim_style": "turbine",
                        "rim_color": "#eab308",
                        "decal": "bolt",
                        "spoiler": "gt-wing",
                    }
                },
            },
        )
        assert patch_resp.status_code == 200
        assert patch_resp.json()["profile"]["revision"] == 2

    # Simulate Python server restart
    app2 = create_app(temp_config)
    with TestClient(app2) as c2:
        reloaded = c2.get("/api/v1/velocity-rush/profile").json()
        assert reloaded["profile"]["selected_car_id"] == "phantom-v12"
        assert reloaded["garage"]["customizations"]["phantom-v12"]["paint_color"] == "#0ea5e9"
        assert reloaded["garage"]["customizations"]["phantom-v12"]["spoiler"] == "gt-wing"


def test_race_history_achievements_and_championship_persistence(temp_config: AppConfig) -> None:
    app1 = create_app(temp_config)
    with TestClient(app1) as c1:
        # Record a race win at Neon City
        race_resp = c1.post(
            "/api/v1/velocity-rush/races",
            json={
                "track_id": "neon-city",
                "car_id": "falcon-gt",
                "laps": 3,
                "competitors": 4,
                "difficulty": "normal",
                "time_of_day": "sunset",
                "weather": "clear",
                "player_position": 1,
                "total_time_ms": 92000,
                "best_lap_ms": 29500,
                "average_lap_ms": 30666,
                "standings": _sample_standings(4),
            },
        )
        assert race_resp.status_code == 201
        race = race_resp.json()
        assert "first_race" in race["newly_unlocked_achievements"]
        assert "first_victory" in race["newly_unlocked_achievements"]

        # Create championship
        champ_resp = c1.post(
            "/api/v1/velocity-rush/championships",
            json={
                "cup_id": "velocity-cup",
                "car_id": "falcon-gt",
                "difficulty": "normal",
                "competitors": 4,
                "laps_per_race": 3,
            },
        )
        assert champ_resp.status_code == 201
        champ = champ_resp.json()
        cid = champ["championship_id"]
        assert champ["track_sequence"][0] == "neon-city"

        adv_resp = c1.patch(
            f"/api/v1/velocity-rush/championships/{cid}",
            json={
                "expected_revision": 1,
                "race_entry": {
                    "race_index": 0,
                    "track_id": "neon-city",
                    "player_position": 1,
                    "points_awarded": 25,
                    "total_time_ms": 92000,
                    "standings": _sample_standings(4),
                },
            },
        )
        assert adv_resp.status_code == 200
        assert adv_resp.json()["current_race_index"] == 1
        assert adv_resp.json()["standings_points"]["Player"] == 25

        # Claim cosmetic reward using earned points
        prof = c1.get("/api/v1/velocity-rush/profile").json()["profile"]
        assert prof["points"] >= 100
        claim = c1.post(
            "/api/v1/velocity-rush/rewards/claim",
            json={"reward_id": "paint-gold", "expected_revision": prof["revision"]},
        )
        assert claim.status_code == 200
        assert "paint-gold" in claim.json()["profile"]["unlocked_cosmetics"]

    # Survives restart
    app2 = create_app(temp_config)
    with TestClient(app2) as c2:
        hist = c2.get("/api/v1/velocity-rush/history").json()
        assert len(hist) == 1
        achs = c2.get("/api/v1/velocity-rush/achievements").json()
        assert any(a["id"] == "first_victory" and a["unlocked"] for a in achs)
        loaded_champ = c2.get(f"/api/v1/velocity-rush/championships/{cid}").json()
        assert loaded_champ["current_race_index"] == 1


def test_validation_conflicts_and_corrupted_recovery(
    client: TestClient, temp_config: AppConfig
) -> None:
    # Invalid car ID
    assert (
        client.patch(
            "/api/v1/velocity-rush/profile",
            json={"expected_revision": 1, "selected_car_id": "not-a-car"},
        ).status_code
        == 400
    )

    # Invalid customization color
    assert (
        client.patch(
            "/api/v1/velocity-rush/profile",
            json={
                "expected_revision": 1,
                "customizations": {"falcon-gt": {"paint_color": "red"}},
            },
        ).status_code
        == 400
    )

    # Invalid track, lap count, competitor count
    assert (
        client.post(
            "/api/v1/velocity-rush/races",
            json={
                "track_id": "invalid-track",
                "car_id": "falcon-gt",
                "laps": 3,
                "competitors": 4,
                "player_position": 1,
                "total_time_ms": 50000,
                "best_lap_ms": 15000,
                "average_lap_ms": 16000,
                "standings": _sample_standings(4),
            },
        ).status_code
        == 400
    )
    assert (
        client.post(
            "/api/v1/velocity-rush/races",
            json={
                "track_id": "neon-city",
                "car_id": "falcon-gt",
                "laps": 99,
                "competitors": 4,
                "player_position": 1,
                "total_time_ms": 50000,
                "best_lap_ms": 15000,
                "average_lap_ms": 16000,
                "standings": _sample_standings(4),
            },
        ).status_code
        == 400
    )
    assert (
        client.post(
            "/api/v1/velocity-rush/races",
            json={
                "track_id": "neon-city",
                "car_id": "falcon-gt",
                "laps": 3,
                "competitors": 3,
                "player_position": 1,
                "total_time_ms": 50000,
                "best_lap_ms": 15000,
                "average_lap_ms": 16000,
                "standings": _sample_standings(2),
            },
        ).status_code
        == 400
    )

    # Invalid reward claim
    assert (
        client.post(
            "/api/v1/velocity-rush/rewards/claim",
            json={"reward_id": "fake-reward", "expected_revision": 1},
        ).status_code
        == 400
    )

    # Revision conflict on profile
    r1 = client.patch(
        "/api/v1/velocity-rush/profile",
        json={"expected_revision": 1, "selected_car_id": "thunder-x"},
    )
    assert r1.status_code == 200
    r2 = client.patch(
        "/api/v1/velocity-rush/profile",
        json={"expected_revision": 1, "selected_car_id": "aero-sprint"},
    )
    assert r2.status_code == 409

    # Corrupted primary profile.json recovers cleanly from backup
    profile_file = temp_config.velocity_rush_dir / "profile.json"
    profile_file.write_text("{corrupt json", encoding="utf-8")
    recovered = client.get("/api/v1/velocity-rush/profile")
    assert recovered.status_code == 200
