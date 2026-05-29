# Operations Hub

A business operations web app built with **Spring Boot** (Java) and **React** — designed as a portfolio project for Java backend roles in Portugal and worldwide.

**Deploy entirely in the cloud** — no local Docker required. Push to GitHub, deploy to Render + Vercel.

## Live stack (recommended)

| Layer | Cloud service |
|---|---|
| Code | GitHub |
| Database | Render PostgreSQL |
| Backend API | Render (Docker) |
| Frontend | Vercel |
| CI | GitHub Actions |

**Deploy guide:** **[docs/CLOUD-DEPLOY.md](docs/CLOUD-DEPLOY.md)** ← start here

## What it demonstrates

- REST API with CRUD (Suppliers, Products, Orders)
- JWT authentication + role-based authorization (`ADMIN`, `MANAGER`, `STAFF`)
- PostgreSQL persistence with JPA/Hibernate
- React admin dashboard
- Swagger API docs
- Cloud deployment with GitHub CI/CD

## Project structure

```text
java/
├── backend/              # Spring Boot API (Java 21)
├── frontend/             # React + Vite UI
├── render.yaml           # One-click Render deploy (API + Postgres)
├── .github/workflows/    # CI on every push
└── docs/
    ├── CLOUD-DEPLOY.md   # Cloud deployment (primary)
    ├── LEARNING.md       # Java basics for JS developers
    └── 5-DAY-PLAN.md     # Build + ship schedule
```

## Quick deploy (3 steps)

```bash
# 1. Push to GitHub
git add .
git commit -m "Add Operations Hub"
git push origin main

# 2. Render → New Blueprint → connect repo (uses render.yaml)
# 3. Vercel → Import repo → root: frontend → set VITE_API_URL
```

Full instructions: **[docs/CLOUD-DEPLOY.md](docs/CLOUD-DEPLOY.md)**

## Demo login

| Email | Password | Role |
|---|---|---|
| admin@operationshub.com | Password123! | ADMIN |
| manager@operationshub.com | Password123! | MANAGER |
| staff@operationshub.com | Password123! | STAFF |

## Local development (optional)

If you want to run locally without Docker, point the backend at a cloud database (Neon/Render Postgres) using env vars. See `docs/CLOUD-DEPLOY.md`.

## Learning path

1. Deploy to cloud first — **[docs/CLOUD-DEPLOY.md](docs/CLOUD-DEPLOY.md)**
2. Read Java basics — **[docs/LEARNING.md](docs/LEARNING.md)**
3. Follow build schedule — **[docs/5-DAY-PLAN.md](docs/5-DAY-PLAN.md)**

## Resume one-liner

> Built Operations Hub — a Spring Boot REST API with JWT auth, RBAC, and PostgreSQL for supplier/inventory/order management, with a React dashboard. Deployed on Render + Vercel with GitHub CI/CD.
