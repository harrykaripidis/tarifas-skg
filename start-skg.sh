#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"

if ! command -v node >/dev/null 2>&1; then
  echo "[ERROR] Node.js is not installed. Install Node.js 24 from https://nodejs.org/"
  exit 1
fi

if [ "$(node -p 'parseInt(process.versions.node, 10)')" -lt 24 ]; then
  echo "[ERROR] Node.js 24 or newer is required (found $(node --version))."
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "Installing dependencies..."
  npm ci
fi

echo "Preparing database..."
if ! node tools/db.mjs; then
  echo "Database error detected, resetting local .data/db..."
  rm -rf .data/db
  node tools/db.mjs || echo "Warning: continuing without pre-initialized DB"
fi

if [ ! -f public/pieces/first.json ] || [ ! -f public/thessaloniki/pieces/first.json ]; then
  echo "Generating map pieces for Athens and Thessaloniki (first run only, this can take a few minutes)..."
  node tools/pieces.mjs all
fi

echo "Starting Thessaloniki city server (port 5191)..."
CITY_ID=thessaloniki npm run city &
CITY_PID=$!
trap "kill $CITY_PID 2>/dev/null || true" EXIT

# Open the browser once the web app is listening.
(
  for _ in $(seq 1 120); do
    if node -e "const s=require('net').connect(5180,'localhost');s.on('connect',()=>process.exit(0));s.on('error',()=>process.exit(1))" 2>/dev/null; then
      if command -v open >/dev/null 2>&1; then open "http://localhost:5180/thessaloniki"
      elif command -v xdg-open >/dev/null 2>&1; then xdg-open "http://localhost:5180/thessaloniki"
      fi
      break
    fi
    sleep 1
  done
) &

echo "Starting web app at http://localhost:5180/thessaloniki ..."
npx next dev -H localhost -p 5180
