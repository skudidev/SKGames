"""Detect usable LAN IPv4 address for Blockwood Game Center."""

from __future__ import annotations

import ipaddress
import socket
import subprocess
import sys


def _is_usable_lan_ip(ip_str: str) -> bool:
    try:
        ip_obj = ipaddress.ip_address(ip_str)
    except ValueError:
        return False
    if ip_obj.version != 4:
        return False
    if ip_obj.is_loopback or ip_obj.is_link_local or ip_obj.is_unspecified or ip_obj.is_multicast:
        return False
    return True


def detect_lan_ips() -> list[str]:
    """Return candidate LAN IPv4 addresses sorted with private RFC1918 addresses first."""
    candidates: list[str] = []

    # Primary: UDP socket trick (does not transmit packets)
    for target in ("192.168.1.1", "10.0.0.1", "172.16.0.1", "8.8.8.8"):
        try:
            with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
                sock.settimeout(0.2)
                sock.connect((target, 80))
                ip = sock.getsockname()[0]
                if _is_usable_lan_ip(ip) and ip not in candidates:
                    candidates.append(ip)
        except OSError:
            pass

    # Secondary: hostname resolution
    try:
        hostname = socket.gethostname()
        for info in socket.getaddrinfo(hostname, None, socket.AF_INET):
            ip = info[4][0]
            if _is_usable_lan_ip(ip) and ip not in candidates:
                candidates.append(ip)
    except OSError:
        pass

    # Tertiary: OS network utility fallback
    if not candidates:
        try:
            if sys.platform.startswith("win"):
                out = subprocess.check_output(["ipconfig"], text=True, timeout=2, errors="ignore")
                for line in out.splitlines():
                    if "IPv4" in line and ":" in line:
                        ip = line.split(":", 1)[1].strip()
                        if _is_usable_lan_ip(ip) and ip not in candidates:
                            candidates.append(ip)
            else:
                out = subprocess.check_output(["ifconfig"], text=True, timeout=2, errors="ignore")
                for token in out.split():
                    if _is_usable_lan_ip(token) and token not in candidates:
                        candidates.append(token)
        except Exception:
            pass

    def _priority(ip_str: str) -> tuple[int, str]:
        ip_obj = ipaddress.ip_address(ip_str)
        # Prefer standard home RFC1918 subnets (192.168.x.x, 10.x.x.x, 172.16-31.x.x)
        if ip_str.startswith("192.168."):
            return (0, ip_str)
        if ip_str.startswith("10."):
            return (1, ip_str)
        if ip_obj.is_private:
            return (2, ip_str)
        return (3, ip_str)

    candidates.sort(key=_priority)
    return candidates


def get_primary_lan_ip() -> str | None:
    ips = detect_lan_ips()
    return ips[0] if ips else None


if __name__ == "__main__":
    ips = detect_lan_ips()
    if ips:
        print(ips[0])
        for extra in ips[1:]:
            print(f"(alt) {extra}")
    else:
        print("Unable to auto-detect LAN IP. On Windows run 'ipconfig'; on macOS/Linux run 'ifconfig' or 'ip addr'.")
