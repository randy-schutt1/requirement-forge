#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
PORT=3003
[ ! -d node_modules ] && npm install
echo "Requirement Forge -> http://localhost:$PORT"
npm run dev -- -p "$PORT"
