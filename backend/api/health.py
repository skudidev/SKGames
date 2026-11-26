"""Health and local-server status API endpoints."""

from __future__ import annotations

from fastapi import APIRouter, Request

from scripts.get_lan_ip import detect_lan_ips

router = APIRouter(prefix="/api/v1", tags=["health"])


@router.get("/health")
def get_health(request: Request) -> dict[str, object]:
    config = request.app.state.config
    lan_ips = detect_lan_ips()
    primary_ip = lan_ips[0] if lan_ips else None
    network_url = f"http://{primary_ip}:{config.port}" if primary_ip else None
    return {
        "status": "ok",
        "service": "Blockwood Game Center",
        "version": "1.0.0",
        "local_only": True,
        "port": config.port,
        "lan_ip": primary_ip,
        "network_url": network_url,
    }
