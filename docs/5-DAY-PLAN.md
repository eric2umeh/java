# 5-day sprint plan (2–5 days to ship)

Aggressive but doable because you already know React, HTTP, and CRUD apps.  
Focus **70% on backend Java** — that's what gets you the Java job interview.

---

## Day 1 — Setup + run + understand (4–6 hours)

### Morning
- [ ] Install JDK 21 + Docker Desktop ([MAC-SETUP.md](./MAC-SETUP.md))
- [ ] `docker compose up -d`
- [ ] `./mvnw spring-boot:run` in `backend/`
- [ ] `npm run dev` in `frontend/`
- [ ] Login and click through all pages

### Afternoon
- [ ] Read [LEARNING.md](./LEARNING.md) (1 hour)
- [ ] Trace `SupplierController` → `SupplierService` → `SupplierRepository`
- [ ] Open Swagger and test endpoints manually
- [ ] Commit: `feat: scaffold operations hub backend and frontend`

**Done when:** App runs locally, you can explain the 4 layers.

---

## Day 2 — Auth + roles + one new feature (5–7 hours)

### Learn
- Spring Security flow: login → JWT → filter → `@PreAuthorize`
- Compare to NextAuth or JWT middleware in Express

### Build
- [ ] Test all 3 roles: STAFF cannot delete suppliers, MANAGER can approve orders
- [ ] Add one small feature yourself, e.g.:
  - `GET /api/products/low-stock` (already exists — study it)
  - Or add `notes` field to Supplier (full stack through all layers)

### Practice
- [ ] Write 2–3 sentences explaining JWT flow out loud (interview prep)

**Done when:** You can explain authN vs authZ with your project as example.

---

## Day 3 — Orders workflow + polish API (5–7 hours)

### Build
- [ ] Create order as STAFF → approve as MANAGER → verify stock decreases
- [ ] Test error cases: approve with insufficient stock
- [ ] Improve frontend: loading states, error messages (you know React — fast for you)

### Learn
- [ ] `@Transactional` in `OrderService` — why it matters for stock updates
- [ ] JPA relationships: `@ManyToOne`, `@OneToMany` in Order/OrderItem

**Done when:** Full order lifecycle works end-to-end.

---

## Day 4 — Docker + deploy backend (5–8 hours)

### Dockerize backend
Create `backend/Dockerfile`:

```dockerfile
FROM eclipse-temurin:21-jdk-alpine AS build
WORKDIR /app
COPY . .
RUN ./mvnw -q -DskipTests package

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

### Deploy
Pick one (free tiers available):

| Service | Backend | Database |
|---|---|---|
| **Railway** | Spring Boot jar / Docker | Railway Postgres |
| **Render** | Docker | Render Postgres |
| **Fly.io** | Docker | Neon (external Postgres) |

Steps:
1. Push repo to GitHub (already connected)
2. Create Postgres on host
3. Set env vars: `SPRING_DATASOURCE_URL`, `USERNAME`, `PASSWORD`, `APP_JWT_SECRET`
4. Deploy backend, verify Swagger on live URL

**Done when:** Backend live, login works via Swagger on production URL.

---

## Day 5 — Deploy frontend + portfolio (4–6 hours)

### Frontend deploy (Vercel — fastest for you)
1. Import GitHub repo on vercel.com
2. Set root directory: `frontend`
3. Env: `VITE_API_URL=https://your-backend-url.com`
4. Deploy

### Portfolio polish
- [ ] Update README with live demo links
- [ ] Add screenshot or 30-second Loom walkthrough
- [ ] Update LinkedIn: "Built Operations Hub with Spring Boot..."
- [ ] Pin GitHub repo

### Interview prep (30 min)
Prepare answers for:
1. "Walk me through your project architecture"
2. "How does authentication work?"
3. "Why Spring Boot over Node for this?"
4. "Explain JPA and how you modeled orders"

**Done when:** Live demo URL on resume + LinkedIn.

---

## 2-day compressed version

If you only have 2 days:

| Day | Focus |
|---|---|
| **Day 1** | Setup, run, LEARNING.md, trace code, test all CRUD + auth locally |
| **Day 2** | Deploy backend + frontend, polish README, update LinkedIn |

Skip: writing new features, extensive tests.  
Keep: understanding auth flow and being able to demo live.

---

## What NOT to skip (even in a rush)

1. **Running the app locally** — you must demo it in interviews
2. **Understanding JWT + roles** — every Java job asks this
3. **Live deployed URL** — recruiters click links
4. **Clean GitHub README** — first impression

---

## After shipping: job search (parallel track)

### Java track (primary)
- Search: "Java Spring Boot Portugal", "Java Developer Lisbon remote"
- Apply with: GitHub link + live demo + "Open to relocation/sponsorship"

### JavaScript track (Kachi backup)
- Keep React/Next.js profile active
- Kachi routes JS job descriptions to agents

### Weekly rhythm
- 5 applications/day with personalized message
- 1 hour Java reading (Effective Java, Baeldung Spring tutorials)
- Improve one thing on the project per week (tests, CI, new endpoint)

---

## Realistic expectation

| Timeline | Outcome |
|---|---|
| 2–5 days | Working portfolio app + deployment |
| 2–4 weeks | First interviews with portfolio |
| 1–3 months | Job offer (depends on applications + visa timing) |

The app gets you the interview. Kachi's network + consistent applying gets you the offer.
