#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="${PROJECT_DIR:-$(cd -- "$(dirname -- "$0")" && pwd)}"
cd "$PROJECT_DIR"
CAPTURE_URL="${CAPTURE_URL:?Set CAPTURE_URL to the exact preview URL}"
CAPTURE_DIR="${CAPTURE_DIR:?Set CAPTURE_DIR to the evidence output directory}"
RUNTIME_DIR="${RUNTIME_DIR:?RUNTIME_DIR must point to the worker runtime}"

timed() { /usr/bin/time -p "$@"; }

timed mkdir -p "$CAPTURE_DIR"
export CAPTURE_STRICT=1
timed node "$RUNTIME_DIR/scripts/default-capture.mjs"
