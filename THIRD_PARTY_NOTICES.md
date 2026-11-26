# Third-Party Software Notices

This project distinguishes strictly between:
1. **Original Proprietary Game Assets** (documented in `ASSET_PROVENANCE.md`) — created from scratch in this repository.
2. **Original Project Source Code** — Python backend and JavaScript game modules authored for Blockwood Game Center and Velocity Rush 3D.
3. **Third-Party Open-Source Software Libraries** — listed below with exact versions and licenses. We do not claim ownership of these third-party libraries.

---

## Frontend Dependencies (`frontend/package.json`)

| Package | Version | Role | License |
|---|---|---|---|
| `three` | `0.170.0` | WebGL2 3D rendering engine | MIT |
| `vite` | `6.4.6` (dev/build only) | Local static ES module bundler | MIT |

## Backend Python Dependencies (`requirements.txt`)

| Package | Pinned / Installed Version | Role | License |
|---|---|---|---|
| `fastapi` | `0.163.0` | HTTP REST API framework | MIT |
| `uvicorn` | `0.54.0` | ASGI local HTTP server | BSD-3-Clause |
| `pydantic` | `2.14.3` | Request/response schema validation | MIT |
| `pydantic_core` | `2.50.4` | Pydantic validation core | MIT |
| `starlette` | `1.10.0` | ASGI toolkit used by FastAPI | BSD-3-Clause |
| `python-dotenv` | `1.2.4` | `.env` configuration loader | BSD-3-Clause |
| `anyio` | `4.16.0` | Async compatibility layer | MIT |
| `click` | `8.5.1` | CLI utilities used by Uvicorn | BSD-3-Clause |
| `h11` | `0.16.0` | HTTP/1.1 protocol parser | MIT |
| `typing_extensions` | `4.16.0` | Typing backports | PSF-2.0 |
| `typing-inspection` | `0.4.5` | Type introspection | MIT |
| `annotated-types` | `0.8.0` | Validation constraints | MIT |
| `annotated-doc` | `0.0.6` | Documentation annotations | MIT |
| `pytest` | `9.2.0` (test only) | Automated test runner | MIT |
| `httpx` | `0.28.1` (test only) | Test HTTP client | BSD-3-Clause |
| `httpcore` | `1.0.9` (test only) | HTTP transport for httpx | BSD-3-Clause |
| `certifi` | `2026.10.23` (test only) | CA bundle for httpx | MPL-2.0 |
| `idna` | `3.20` (test only) | Internationalized domain support | BSD-3-Clause |
| `pluggy` | `1.7.0` (test only) | Pytest plugin system | MIT |
| `iniconfig` | `2.3.1` (test only) | INI parsing for pytest | MIT |
| `packaging` | `26.3` (test only) | Version utilities | Apache-2.0 / BSD-2-Clause |
| `Pygments` | `2.21.0` (test only) | Pytest output formatting | BSD-2-Clause |
| `colorama` | `0.4.6` (test only) | Windows terminal colors | BSD-3-Clause |

---

## Offline Packaging Instructions

Once dependencies are installed on a connected build machine, the entire application runs offline:
1. Build frontend assets (`cd frontend && npm run build`) which bundles `three` into `backend/static/assets/`.
2. For offline Python wheel archiving, run:
   ```bash
   pip download -r requirements.txt -d ./offline_wheels
   ```
   and install on an offline Mac mini or Windows machine using:
   ```bash
   pip install --no-index --find-links=./offline_wheels -r requirements.txt
   ```
