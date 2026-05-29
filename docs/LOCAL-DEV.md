# Local development (cloud DB, no Docker)

Run backend + frontend against your **Render PostgreSQL** — same database as production.

## One-time setup

### 1. Fix Java in your terminal

Java is installed but your current terminal may not see it. Run once:

```bash
source ~/.zshrc
java -version
```

You should see `openjdk 21.0.11`. If not:

```bash
echo 'export PATH="/usr/local/opt/openjdk@21/bin:$PATH"' >> ~/.zshrc
echo 'export JAVA_HOME="/usr/local/opt/openjdk@21"' >> ~/.zshrc
source ~/.zshrc
```

### 2. Backend env — connect to Render Postgres

1. Open [Render dashboard](https://dashboard.render.com) → **operations-hub-db** → **Connect**
2. Copy the **External Database URL**, e.g.:
   ```text
   postgresql://operations:AbCdEf123@dpg-xxxxx-a.frankfurt-postgres.render.com/operations_hub
   ```
3. Create your local env file:
   ```bash
   cd backend
   cp dev.env.example dev.env
   ```
4. Fill in `dev.env`:
   ```bash
   SPRING_DATASOURCE_URL=jdbc:postgresql://dpg-xxxxx-a.frankfurt-postgres.render.com/operations_hub?sslmode=require
   SPRING_DATASOURCE_USERNAME=operations
   SPRING_DATASOURCE_PASSWORD=AbCdEf123
   ```
   - **HOST** = part after `@` and before `/operations_hub`
   - **USERNAME** = after `postgresql://` and before `:`
   - **PASSWORD** = between `:` and `@`
   - Always add `?sslmode=require` to the JDBC URL for Render

### 3. Frontend env

```bash
cd frontend
cp .env.example .env.local
```

`.env.local` should contain:

```text
VITE_API_URL=http://localhost:8080
```

---

## Daily dev workflow (2 terminals)

**Terminal 1 — Backend**

```bash
cd backend
chmod +x run-dev.sh   # first time only
./run-dev.sh
```

Or manually:

```bash
source ~/.zshrc
cd backend
source dev.env
./mvnw spring-boot:run
```

**Terminal 2 — Frontend**

```bash
cd frontend
npm run dev
```

Open http://localhost:5173

---

## vs Next.js

| Next.js | This project |
|---|---|
| `npm run dev` → `:3000` | Terminal 1: `./run-dev.sh` → API `:8080` |
| | Terminal 2: `npm run dev` → UI `:5173` |
| One process | Two processes (like Next + Express) |

---

## Deploy after testing

```bash
git add .
git commit -m "your change"
git push origin main
```

Render + Vercel redeploy automatically.
