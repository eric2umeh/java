#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

# Java 21 (Homebrew) — fixes "Unable to locate a Java Runtime"
export PATH="/usr/local/opt/openjdk@21/bin:$PATH"
export JAVA_HOME="/usr/local/opt/openjdk@21"

if [[ ! -f dev.env ]]; then
  echo "Missing backend/dev.env"
  echo "Run: cp dev.env.example dev.env"
  echo "Then paste your Render Postgres credentials from:"
  echo "  Render dashboard → operations-hub-db → Connect → External Database URL"
  exit 1
fi

set -a
source dev.env
set +a

echo "Starting backend on http://localhost:8080 (using Render cloud DB)..."
./mvnw spring-boot:run
