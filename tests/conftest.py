"""Shared pytest fixtures using isolated temporary world storage."""

from __future__ import annotations

from pathlib import Path
import pytest
from fastapi.testclient import TestClient

from backend.config import AppConfig
from backend.main import create_app


@pytest.fixture()
def temp_config(tmp_path: Path) -> AppConfig:
    worlds_dir = tmp_path / "worlds"
    vr_dir = tmp_path / "velocity-rush"
    users_file = tmp_path / "users.json"
    user_scores_file = tmp_path / "user_scores.json"
    static_dir = tmp_path / "static"
    worlds_dir.mkdir(parents=True, exist_ok=True)
    vr_dir.mkdir(parents=True, exist_ok=True)
    static_dir.mkdir(parents=True, exist_ok=True)
    users_file.write_text('{"users": []}\n', encoding="utf-8")
    user_scores_file.write_text('{"players": {}}\n', encoding="utf-8")
    return AppConfig(
        host="127.0.0.1",
        port=8000,
        data_dir=worlds_dir,
        velocity_rush_dir=vr_dir,
        users_file=users_file,
        user_scores_file=user_scores_file,
        static_dir=static_dir,
        max_payload_bytes=32 * 1024,  # Small 32KB limit in tests for easy 413 testing
        max_import_bytes=64 * 1024,
        log_level="warning",
    )


@pytest.fixture()
def client(temp_config: AppConfig) -> TestClient:
    app = create_app(temp_config)
    with TestClient(app) as test_client:
        yield test_client
