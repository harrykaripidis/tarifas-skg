#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"

open_url() {
  if command -v open >/dev/null 2>&1; then open "$1"
  elif command -v xdg-open >/dev/null 2>&1; then xdg-open "$1"
  fi
}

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

# PGlite allows only one process per database, so the city server runs only with a real Postgres from .env.keys.
if node -e "import('./lib/keys.ts').then(({keyring})=>process.exit(keyring()('DATABASE_URL')?0:1))" >/dev/null 2>&1; then
  SOLO=""
  GAME_URL="http://localhost:5180/thessaloniki"
else
  SOLO=1
  GAME_URL="http://localhost:5180/thessaloniki?alone"
fi

if node -e "const s=require('net').connect(5180,'localhost');s.on('connect',()=>process.exit(0));s.on('error',()=>process.exit(1))" 2>/dev/null; then
  echo "The game is already running. Opening $GAME_URL ..."
  open_url "$GAME_URL"
  exit 0
fi

echo "Preparing database..."
if ! node tools/db.mjs; then
  echo "Database error detected, resetting local .data/db..."
  rm -rf .data/db
  node tools/db.mjs || echo "Warning: continuing without pre-initialized DB"
fi

if [ ! -f public/pieces/first.json ] || [ ! -f public/thessaloniki/pieces/first.json ]; then
  echo "Generating map pieces for Athens and Thessaloniki. First run only, this can take a few minutes..."
  node tools/pieces.mjs all
fi

export NEXT_TELEMETRY_DISABLED=1
if ! node tools/build-check.mjs; then
  echo "Building the web app for production. First run or after an update, this can take a few minutes..."
  npm run build
fi

if [ -z "$SOLO" ]; then
  echo "Starting Thessaloniki city server (port 5191)..."
  CITY_ID=thessaloniki npm run city &
  CITY_PID=$!
  trap "kill $CITY_PID 2>/dev/null || true" EXIT
else
  echo "No Postgres DATABASE_URL in .env.keys: starting in solo mode, without the city server."
fi

# Open the browser once the web app is listening.
(
  for _ in $(seq 1 120); do
    if node -e "const s=require('net').connect(5180,'localhost');s.on('connect',()=>process.exit(0));s.on('error',()=>process.exit(1))" 2>/dev/null; then
      open_url "$GAME_URL"
      break
    fi
    sleep 1
  done
) &

echo "Starting web app at $GAME_URL ..."
node node_modules/next/dist/bin/next start -H localhost -p 5180
