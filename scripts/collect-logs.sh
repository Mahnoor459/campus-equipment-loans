#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
# Set BASE_URL to the running Next.js instance. Use its server-side log
# path as SERVER_LOG. The actual curl response and Pino lines are preserved.
BASE_URL="${BASE_URL:-http://localhost:3000}"
SERVER_LOG="${SERVER_LOG:?Provide the Next.js server log file}"
ID=exam-fa23-bcs-044
{
  echo '$ curl -i -H "x-correlation-id: exam-fa23-bcs-044" '"$BASE_URL"'/api/health'
  curl -sS -i -H "x-correlation-id: $ID" "$BASE_URL/api/health"
  printf '\n\nPino server output for this request:\n'
  sleep 1
  grep -F "\"correlationId\":\"$ID\"" "$SERVER_LOG"
} > evidence/logs.txt
