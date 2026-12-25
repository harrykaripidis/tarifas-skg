#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"

if [ ! -d node_modules ]; then
  echo "Installing dependencies..."
  npm install
fi

echo "Starting Thessaloniki city server (port 5191)..."
CITY_ID=thessaloniki npm run city &
CITY_PID=$!
trap "kill $CITY_PID 2>/dev/null || true" EXIT

sleep 2
echo "Starting web app at http://localhost:5180/thessaloniki ..."
npx next dev -H localhost -p 5180
