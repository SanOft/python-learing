#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."

if [ ! -d node_modules ] || [ package.json -nt node_modules ]; then
  echo "[session-start] Installing dependencies via pnpm..." >&2
  pnpm install --frozen-lockfile >&2 || pnpm install >&2
fi
