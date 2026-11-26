"""Centralized environment-driven configuration for Blockwood Game Center."""

from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env", override=False)


def _int_env(name: str, default: int) -> int:
    raw = os.getenv(name)
    if raw is None:
        return default
    try:
        return int(raw)
    except ValueError:
        return default


@dataclass(frozen=True)
class AppConfig:
    host: str
    port: int
    data_dir: Path
    velocity_rush_dir: Path
    users_file: Path
    user_scores_file: Path
    static_dir: Path
    max_payload_bytes: int
    max_import_bytes: int
    log_level: str

    @property
    def worlds_dir(self) -> Path:
        return self.data_dir


def load_config() -> AppConfig:
    raw_data_dir = os.getenv("BLOCKWOOD_DATA_DIR", str(BASE_DIR / "data" / "worlds"))
    data_path = Path(raw_data_dir)
    if not data_path.is_absolute():
        data_path = (BASE_DIR / data_path).resolve()
    else:
        data_path = data_path.resolve()

    raw_vr_dir = os.getenv("VELOCITY_RUSH_DATA_DIR", str(data_path.parent / "velocity-rush"))
    vr_path = Path(raw_vr_dir)
    if not vr_path.is_absolute():
        vr_path = (BASE_DIR / vr_path).resolve()
    else:
        vr_path = vr_path.resolve()

    raw_users = os.getenv("BLOCKWOOD_USERS_FILE", str(BASE_DIR / "data" / "users.json"))
    users_file = Path(raw_users)
    if not users_file.is_absolute():
        users_file = (BASE_DIR / users_file).resolve()
    else:
        users_file = users_file.resolve()

    raw_scores = os.getenv(
        "BLOCKWOOD_USER_SCORES_FILE", str(BASE_DIR / "data" / "user_scores.json")
    )
    user_scores_file = Path(raw_scores)
    if not user_scores_file.is_absolute():
        user_scores_file = (BASE_DIR / user_scores_file).resolve()
    else:
        user_scores_file = user_scores_file.resolve()

    static_dir = (Path(__file__).resolve().parent / "static").resolve()
    data_path.mkdir(parents=True, exist_ok=True)
    vr_path.mkdir(parents=True, exist_ok=True)
    users_file.parent.mkdir(parents=True, exist_ok=True)
    user_scores_file.parent.mkdir(parents=True, exist_ok=True)
    static_dir.mkdir(parents=True, exist_ok=True)

    return AppConfig(
        host=os.getenv("BLOCKWOOD_HOST", "0.0.0.0"),
        port=_int_env("BLOCKWOOD_PORT", 8000),
        data_dir=data_path,
        velocity_rush_dir=vr_path,
        users_file=users_file,
        user_scores_file=user_scores_file,
        static_dir=static_dir,
        max_payload_bytes=_int_env("BLOCKWOOD_MAX_PAYLOAD_BYTES", 5 * 1024 * 1024),
        max_import_bytes=_int_env("BLOCKWOOD_MAX_IMPORT_BYTES", 10 * 1024 * 1024),
        log_level=os.getenv("BLOCKWOOD_LOG_LEVEL", "info"),
    )
