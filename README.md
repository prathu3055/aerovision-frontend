# Skyline — Full Stack

Svelte frontend (`skyline-frontend/`) wired to a Fastify + MongoDB backend
(`skyline-backend/`).

## What was connected

The frontend originally ran on a `localStorage`-backed mock database
(`src/lib/data/mockDb.js`). That file has been removed, and every function
in `skyline-frontend/src/lib/api/*.js` now calls the real API through a new
shared client, `skyline-frontend/src/lib/api/http.js`:

- Requests go to `/api/...`, which `vite.config.js` proxies to
  `http://localhost:4000` in dev.
- Admin-only requests (`{ auth: true }`) automatically attach
  `Authorization: Bearer <token>`, reading the token from the same
  `localStorage` session the auth store already manages.
- Non-2xx responses are turned into `Error` objects with `.message`,
  `.code`, and `.status`, so existing UI error handling (e.g.
  `catch (err) { error = err.message }` in `Login.svelte`) needed no changes.
- `getPortfolioItem(slug)` / `getService(slug)` resolve to `null` on a 404
  instead of throwing, matching how `ProjectDetail.svelte` already expected
  "not found" to behave.
- Every function name, parameter list, and return shape is identical to the
  mock version, so **no `.svelte` component was changed** — only the six
  files under `src/lib/api/` (plus the new `http.js`).

A backend `.env` has been generated from `.env.example` with a random
`JWT_SECRET` and the default local-dev `MONGODB_URI` — replace it before
deploying anywhere real.

## Run it

You need a MongoDB instance reachable at `MONGODB_URI` (local `mongod`,
Docker, or Atlas).

```bash
# 1. Backend
cd skyline-backend
npm install
npm run seed     # populates MongoDB + creates the demo admin user
npm run dev      # http://localhost:4000

# 2. Frontend (separate terminal)
cd skyline-frontend
npm install
npm run dev      # http://localhost:5173
```

Open `http://localhost:5173`. The public site reads from the API
immediately; sign in at `/admin/login` with the seeded demo account:

```
email:    admin@skylineaerials.com
password: skyline2026
```

## Notes / things to double check

- **Not runnable in this sandbox**: this environment has no network access
  and no MongoDB, so the wiring was verified by careful static review and
  `node --check` on every changed file, not by actually booting the stack.
  Run the two `npm run dev` commands above locally to do a live smoke test.
- If you deploy the two apps on different origins, update `CORS_ORIGIN` in
  `skyline-backend/.env` to match the frontend's real URL, and point the
  frontend's proxy/base URL at the backend's real URL instead of
  `localhost:4000`.
- Rotate `JWT_SECRET` in `skyline-backend/.env` before using this anywhere
  other than local development.
