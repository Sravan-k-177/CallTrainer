#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BACKEND_PY="$ROOT_DIR/backend/venv/bin/python"

if [ ! -x "$BACKEND_PY" ]; then
  BACKEND_PY="python3"
fi

cleanup() {
  if [ -n "${BACKEND_PID:-}" ] && kill -0 "$BACKEND_PID" 2>/dev/null; then
    kill "$BACKEND_PID" 2>/dev/null || true
  fi
}

trap cleanup EXIT INT TERM

"$BACKEND_PY" "$ROOT_DIR/backend/app.py" &
BACKEND_PID=$!

echo "Backend:  http://127.0.0.1:5000"
echo "Frontend: http://127.0.0.1:5173"

VITE_API_URL="${VITE_API_URL:-http://127.0.0.1:5000}" \
  npm --prefix "$ROOT_DIR/frontend" run dev -- --host 0.0.0.0
