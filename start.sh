#!/usr/bin/env bash
# Install, build, publish deployment metadata, and serve the static build
# in the foreground on PORT (default 3000).
set -euo pipefail

PROJECT_DIR="${PROJECT_DIR:-$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)}"
PORT="${PORT:-3000}"
DIST_DIR="$PROJECT_DIR/dist"
WEB_DIR="${OPENCODE_WEB_DIR:?OPENCODE_WEB_DIR must be set for deployment metadata}"
export PROJECT_DIR PORT OPENCODE_WEB_DIR="$WEB_DIR"

run_timed() {
  local label="$1"
  shift
  echo "[timing] start: $label"
  /usr/bin/time -p "$@"
}

cd "$PROJECT_DIR"
run_timed "prepare metadata directory" mkdir -p "$WEB_DIR"

if [[ -f package-lock.json ]]; then
  run_timed "install dependencies" npm ci --no-audit --no-fund
else
  run_timed "install dependencies" npm install --no-audit --no-fund
fi

run_timed "build static output" npm run build
run_timed "verify build output" test -f "$DIST_DIR/index.html"

run_timed "write deployment-output.json" node -e '
const fs = require("node:fs");
const path = require("node:path");
const project = path.resolve(process.env.PROJECT_DIR);
const directory = path.resolve(project, "dist");
fs.writeFileSync(
  path.join(process.env.OPENCODE_WEB_DIR, "deployment-output.json"),
  JSON.stringify({ project, directory }) + "\n",
);
'

echo "[timing] start: serve $DIST_DIR on 0.0.0.0:$PORT (foreground)"
exec /usr/bin/time -p node "$PROJECT_DIR/node_modules/vite/bin/vite.js" preview \
  --host 0.0.0.0 --port "$PORT" --strictPort
