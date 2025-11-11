#!/usr/bin/env bash
# db-check.sh - quick PostgreSQL connectivity checker for local development
# Places: backend/scripts/db-check.sh
# Usage: ./db-check.sh [--host HOST] [--port PORT] [--db DBNAME] [--user USER] [--password PASS] [--help]
#
# Behavior:
#  - Uses environment variables if provided: DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD.
#  - Falls back to common defaults matching `application.yaml`.
#  - Tries `psql` first (if available). If not, tries openssl/tcp connect to check port.
#  - Prints actionable suggestions for Spring Boot `application.yaml` or running without Docker.

set -euo pipefail

# Defaults matching application.yaml
HOST_DEFAULT="localhost"
PORT_DEFAULT=5432
DB_DEFAULT="defaultdb"
USER_DEFAULT="postgres"
PASS_DEFAULT="password"

usage() {
  cat <<EOF
Usage: $0 [options]

Options:
  --host HOST        Postgres host (env DB_HOST)
  --port PORT        Postgres port (env DB_PORT)
  --db DBNAME        Database name (env DB_NAME)
  --user USER        DB user (env DB_USER)
  --password PASS    DB password (env DB_PASSWORD)
  --help             Show this help

This script checks connectivity to a local Postgres instance and prints suggestions
for running the Spring Boot app without Docker. It prefers psql if installed.
EOF
}

# Read env defaults
HOST="${DB_HOST:-$HOST_DEFAULT}"
PORT="${DB_PORT:-$PORT_DEFAULT}"
DBNAME="${DB_NAME:-$DB_DEFAULT}"
USER="${DB_USER:-$USER_DEFAULT}"
PASS="${DB_PASSWORD:-$PASS_DEFAULT}"

# Parse CLI args
while [[ $# -gt 0 ]]; do
  case "$1" in
    --host)
      HOST="$2"; shift 2;;
    --port)
      PORT="$2"; shift 2;;
    --db)
      DBNAME="$2"; shift 2;;
    --user)
      USER="$2"; shift 2;;
    --password)
      PASS="$2"; shift 2;;
    --help|-h)
      usage; exit 0;;
    *)
      echo "Unknown argument: $1"; usage; exit 2;;
  esac
done

echo "Checking Postgres connection to ${HOST}:${PORT} (db=${DBNAME}, user=${USER})"

# Helper to print suggestion for application.yaml env
print_suggestion() {
  cat <<EOF

Suggestion: run the Spring Boot app locally using these env vars (example):

export DB_HOST=${HOST}
export DB_PORT=${PORT}
export DB_NAME=${DBNAME}
export DB_USER=${USER}
export DB_PASSWORD=${PASS}
./gradlew bootRun

Alternatively, update backend/src/main/resources/application.yaml to point to your local DB or set the JDBC_DATABASE_URL env var.
EOF
}

# Try using psql if available
if command -v psql >/dev/null 2>&1; then
  echo "psql found. Attempting to connect with provided credentials..."
  # Use PGPASSWORD only for this attempt to avoid storing plaintext in shell history
  PGPASSWORD="$PASS" psql -h "$HOST" -p "$PORT" -U "$USER" -d "$DBNAME" -c '\q' >/dev/null 2>&1 && {
    echo "OK: psql connected successfully."
    print_suggestion
    exit 0
  } || {
    echo "ERROR: psql failed to connect."
    echo "Check: is Postgres running, are credentials correct, and does the database exist?"
    print_suggestion
    exit 1
  }
fi

# If psql isn't installed, try /dev/tcp to check port reachability (bash feature)
if (exec 3<>/dev/tcp/${HOST}/${PORT}) >/dev/null 2>&1; then
  echo "Port ${PORT} reachable on ${HOST}."
  echo "Note: port reachable doesn't guarantee authentication will succeed."
  print_suggestion
  exit 0
else
  echo "Cannot reach ${HOST}:${PORT}. Is Postgres running locally?"
  echo "On many systems you can start Postgres with: sudo service postgresql start"
  print_suggestion
  exit 2
fi
