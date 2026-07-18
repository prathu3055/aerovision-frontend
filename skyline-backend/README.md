# Skyline — Backend (Fastify + MongoDB)

The API the `skyline-frontend` app was built to talk to. Every route,
collection name, and field shape here matches `src/lib/api/*.js` and
`src/lib/data/seed.js` in the frontend exactly, so swapping the frontend's
mock DB for real `fetch()` calls needs no changes beyond the URL.

## Setup

```bash
npm install
cp .env.example .env
# edit .env — at minimum set MONGODB_URI and a real JWT_SECRET

npm run seed   # populates MongoDB with the same demo content as the frontend
npm run dev    # starts the API on http://localhost:4000
```

Requires a running MongoDB instance (local `mongod`, Docker, or Atlas — just
point `MONGODB_URI` at it).

The frontend's `vite.config.js` already proxies `/api/*` to
`http://localhost:4000`, so once both are running, point the frontend's
`src/lib/api/*.js` files at `fetch('/api/...')` and it'll work with zero
other changes.

## Routes

```
GET    /api/settings
PUT    /api/admin/settings              (auth)

GET    /api/services
GET    /api/services/:slug
POST   /api/admin/services              (auth)
PUT    /api/admin/services/:id          (auth)
DELETE /api/admin/services/:id          (auth)

GET    /api/portfolio    (?category=City+Skylines)
GET    /api/portfolio/:slug
POST   /api/admin/portfolio             (auth)
PUT    /api/admin/portfolio/:id         (auth)
DELETE /api/admin/portfolio/:id         (auth)

GET    /api/testimonials
POST   /api/admin/testimonials          (auth)
PUT    /api/admin/testimonials/:id      (auth)
DELETE /api/admin/testimonials/:id      (auth)

GET    /api/team
POST   /api/admin/team                  (auth)
PUT    /api/admin/team/:id              (auth)
DELETE /api/admin/team/:id              (auth)

POST   /api/contact                     (public — contact form)
GET    /api/admin/messages              (auth)
PUT    /api/admin/messages/:id          (auth — update status)
DELETE /api/admin/messages/:id          (auth)

POST   /api/admin/login    -> { token, user }
POST   /api/admin/logout   -> { success: true }
GET    /api/admin/me       -> { user }             (auth)

GET    /health
```

`auth` routes require `Authorization: Bearer <token>`, where `<token>` is
the JWT returned by `/api/admin/login`.

## Collections

`settings` (singleton, `_id: "settings"`), `services`, `portfolioItems`,
`testimonials`, `teamMembers`, `messages`, `users` — same names and field
shapes as `seed.js` on the frontend.

## Demo admin login

```
email:    admin@skylineaerials.com
password: skyline2026
```

Created by `npm run seed`, password stored as a bcrypt hash (never
plaintext) in the `users` collection.

## Project structure

```
src/
  server.js               Fastify app, plugin + route registration
  config.js                Env-driven config
  db.js                     MongoDB connection + indexes
  middleware/authGuard.js  JWT preHandler decorator (fastify.authenticate)
  utils/id.js               Id generator (matches frontend's mock id scheme)
  routes/
    settings.routes.js
    services.routes.js
    portfolio.routes.js
    testimonials.routes.js
    team.routes.js
    messages.routes.js
    auth.routes.js
  seed/
    seedData.js             Same content as the frontend's seed.js
    seed.js                 Run with `npm run seed`
```

## Notes

- IDs are plain strings (`svc-l3x9a1-4f9k2`, etc.), stored as Mongo's
  `_id`, matching what the frontend's mock DB already produced — no ObjectId
  serialization to deal with on the frontend.
- JWTs are stateless (7-day expiry by default); `/api/admin/logout` is a
  no-op provided for symmetry with `api/auth.js`.
- CORS is restricted to `CORS_ORIGIN` in `.env` (defaults to the Vite dev
  server at `http://localhost:5173`).
