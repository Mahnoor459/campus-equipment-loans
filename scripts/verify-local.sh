#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
export API_BASE_URL="http://127.0.0.1:4000"
export NEXTAUTH_URL="http://localhost:3000"
export NEXTAUTH_SECRET="$(node -e "console.log(require('crypto').randomBytes(32).toString('base64'))")"
API_DB_FILE="$(mktemp -d)/db.json"; export API_DB_FILE
npm run build > evidence/build-output.txt 2>&1
node backend/server.mjs > /tmp/campus-evidence-api.log 2>&1 &
api_pid=$!
node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3000 > /tmp/campus-evidence-next.log 2>&1 &
web_pid=$!
trap 'kill "$api_pid" "$web_pid" 2>/dev/null || true; rm -rf "$(dirname "$API_DB_FILE")"' EXIT
for i in $(seq 1 60); do if curl -sf http://localhost:3000/api/health >/dev/null; then break; fi; sleep 1; done
SERVER_LOG=/tmp/campus-evidence-next.log bash scripts/collect-logs.sh
capture_status=0
node scripts/capture-evidence.mjs || capture_status=$?
kill "$api_pid"; wait "$api_pid" || true
{
  echo '$ curl -i http://localhost:3000/api/health (API deliberately stopped)'
  curl -sS -i http://localhost:3000/api/health
} > evidence/health-down.txt

exit "$capture_status"
