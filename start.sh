#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="${PROJECT_DIR:-$(cd -- "$(dirname -- "$0")" && pwd)}"
cd "$PROJECT_DIR"
PORT="${PORT:-3000}"
export PORT

timed() { /usr/bin/time -p "$@"; }

if [[ -f package.json ]]; then
  if [[ -f package-lock.json ]]; then
    timed npm ci --no-audit --no-fund
  else
    timed npm install --no-audit --no-fund
  fi
  if timed node -e "const p=require('./package.json');process.exit(p.scripts?.build?0:1)"; then
    timed npm run build
  elif [[ -f public/index.html ]]; then
    timed rm -rf dist
    timed mkdir -p dist
    timed cp -a public/. dist/
  elif [[ -f index.html ]]; then
    timed rm -rf dist
    timed mkdir -p dist
    timed cp -a index.html dist/
  else
    echo 'No build script or static index.html was found.' >&2
    exit 1
  fi
else
  source_dir=''
  if [[ -f public/index.html ]]; then
    source_dir="$PROJECT_DIR/public"
  elif [[ -f index.html ]]; then
    source_dir="$PROJECT_DIR"
  else
    echo 'Expected public/index.html or index.html.' >&2
    exit 1
  fi
  timed rm -rf dist
  timed mkdir -p dist
  timed cp -a "$source_dir"/. dist/
fi

if [[ ! -f dist/index.html ]]; then
  echo 'Build output dist/index.html is missing.' >&2
  exit 1
fi

timed mkdir -p /home/runner/work/_temp/omgithub-web
timed env PROJECT_DIR="$PROJECT_DIR" BUILT_DIR="$PROJECT_DIR/dist" python3 -c 'import json, os; path="/home/runner/work/_temp/omgithub-web/deployment-output.json"; data={"project":os.environ["PROJECT_DIR"],"directory":os.path.abspath(os.environ["BUILT_DIR"])}; open(path,"w",encoding="utf-8").write(json.dumps(data)+"\\n")'
timed python3 -m http.server "$PORT" --bind 0.0.0.0 --directory "$PROJECT_DIR/dist"
