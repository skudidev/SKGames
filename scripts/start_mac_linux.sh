#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

if [ ! -f "backend/static/index.html" ]; then
  echo "Frontend bundle not found. Building frontend..."
  (cd frontend && npm install && npm run build)
fi

HOST="${BLOCKWOOD_HOST:-0.0.0.0}"
PORT="${BLOCKWOOD_PORT:-8000}"

exec python3 -m uvicorn backend.main:app --host "$HOST" --port "$PORT"
