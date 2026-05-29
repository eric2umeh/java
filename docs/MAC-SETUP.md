# Mac setup guide

Install these three tools on your Mac before running the project.

## Prerequisites: Homebrew

If you don't have Homebrew:

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

---

## 1. JDK 21 (required)

Java is **required**. Maven is bundled in the project as `./mvnw`.

```bash
brew install openjdk@21
```

Add Java to your shell (run once, then restart Terminal):

```bash
echo 'export PATH="/usr/local/opt/openjdk@21/bin:$PATH"' >> ~/.zshrc
echo 'export JAVA_HOME="/usr/local/opt/openjdk@21"' >> ~/.zshrc
source ~/.zshrc
```

On Apple Silicon Macs, Homebrew paths may be `/opt/homebrew` instead of `/usr/local`:

```bash
echo 'export PATH="/opt/homebrew/opt/openjdk@21/bin:$PATH"' >> ~/.zshrc
echo 'export JAVA_HOME="/opt/homebrew/opt/openjdk@21"' >> ~/.zshrc
```

Verify:

```bash
java -version
# should show openjdk 21
```

---

## 2. Docker Desktop (recommended)

Use Docker to run PostgreSQL — no local Postgres install needed.

1. Download: https://www.docker.com/products/docker-desktop/
2. Install and open Docker Desktop
3. Wait until it says "Docker is running"

Verify:

```bash
docker --version
docker compose version
```

Start the database for this project:

```bash
cd /Users/MAC/Desktop/eric/java
docker compose up -d
```

---

## 3. Maven — optional

The backend includes **Maven Wrapper** (`./mvnw`). You do not need to install Maven separately.

If you want it globally anyway:

```bash
brew install maven
mvn -version
```

---

## 4. Node.js (frontend)

You likely already have this as a React developer.

```bash
node -version
npm -version
```

If missing:

```bash
brew install node
```

---

## PostgreSQL: Docker vs local install

| Option | Recommendation |
|---|---|
| **Docker only** | **Use this.** One command starts Postgres, same on every machine, easy to reset. |
| Local Postgres install | More setup, version conflicts, harder to clean up. Skip for now. |

This project is configured for **Docker PostgreSQL** on port `5432`.

---

## Full verify checklist

Run these — all should succeed:

```bash
java -version          # openjdk 21
docker compose version # Docker Compose v2+
node -version          # v18+
cd backend && ./mvnw -version
```

Then start the app:

```bash
# Terminal 1 — database
docker compose up -d

# Terminal 2 — backend
cd backend && ./mvnw spring-boot:run

# Terminal 3 — frontend
cd frontend && npm install && npm run dev
```

Open http://localhost:5173 and log in with `manager@operationshub.com` / `Password123!`
