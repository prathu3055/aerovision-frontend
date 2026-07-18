# Skyline — Frontend (Svelte)

Cinematic aerial photography/videography studio site, converted from the
original single-page design into a full multi-page Svelte app with an
admin dashboard for editing site content.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Pages

Public site:
- `/` — Home
- `/services` — Services
- `/portfolio` — Portfolio grid with category filter
- `/portfolio/:slug` — Individual project page
- `/about` — Studio story, values, team, fleet
- `/contact` — Contact form (writes to the "messages" collection)

Admin dashboard:
- `/admin/login` — Sign in
- `/admin` — Overview
- `/admin/hero` — Edit homepage hero content + stats
- `/admin/services` — CRUD services
- `/admin/portfolio` — CRUD portfolio projects
- `/admin/testimonials` — CRUD testimonials
- `/admin/team` — CRUD team members
- `/admin/messages` — View contact form submissions
- `/admin/settings` — Site-wide settings (contact info, socials, footer)

**Demo admin login:** `admin@skylineaerials.com` / `skyline2026`
(defined in `src/lib/data/seed.js` — replace with real auth once the
backend exists).

There's also a discreet "Studio Access" link in the site footer that goes
to `/admin/login`.

## Architecture — wired to the Node/Fastify/MongoDB backend

Every screen reads and writes content through `src/lib/api/*.js`. Those
functions now call the real Fastify API over `fetch('/api/...')` via the
shared `src/lib/api/http.js` client (dev requests are proxied to
`http://localhost:4000` by `vite.config.js`, see below). Every function
name, argument, and return shape is unchanged from the original mock-DB
version, so no component code needed to change during the swap.

`http.js` also attaches `Authorization: Bearer <token>` to admin-only
calls, reading the token from the same `localStorage` session
`src/lib/stores/auth.js` already writes, and normalizes API error
responses into `Error` objects with `.message` / `.code` / `.status` so
existing `catch (err) { ... err.message }` UI code keeps working as-is.

**Running the full stack:** start the backend first (`skyline-backend`,
see its README — needs MongoDB and `npm run seed`), then `npm run dev`
here. The `/admin/login` demo credentials come from the backend's seed
data: `admin@skylineaerials.com` / `skyline2026`.

```
src/lib/api/
  settings.js      getSettings, updateSettings
  services.js      getServices, getService, createService, updateService, deleteService
  portfolio.js     getPortfolioItems, getPortfolioItem, getPortfolioCategories,
                    createPortfolioItem, updatePortfolioItem, deletePortfolioItem
  testimonials.js  getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial
  team.js          getTeamMembers, createTeamMember, updateTeamMember, deleteTeamMember
  messages.js      submitMessage, getMessages, updateMessageStatus, deleteMessage
  auth.js          login, logout
```

Each of those files has a comment block listing the intended REST route
and method, e.g.:

```js
// GET    /api/services
// GET    /api/services/:slug
// POST   /api/admin/services          (auth required)
// PUT    /api/admin/services/:id      (auth required)
// DELETE /api/admin/services/:id      (auth required)
```

### Data shapes (→ MongoDB collections)

`src/lib/data/seed.js` defines the same demo content used to seed the
backend's MongoDB collections, and its field names match them exactly:
`settings` (singleton), `services`, `portfolioItems`, `testimonials`,
`teamMembers`, `messages`, `users`. `seedProcess` is the one export that
stays purely front-end (Home page "how it works" steps) — there's no
backend endpoint for it.

### Auth

`src/lib/stores/auth.js` stores `{ user, token }` in `localStorage` and
exposes `authStore.login()` / `authStore.logout()`. `AdminLayout.svelte`
guards every admin page and redirects to `/admin/login` if there's no
session. `login()` in `api/auth.js` calls `POST /api/admin/login`, which
verifies the password against a bcrypt hash and returns a real JWT.

### Routing

No router library — `src/lib/router/router.js` + `Router.svelte` +
`Link.svelte` are a ~60-line hand-rolled client-side router (path store,
`navigate()`, `:param` matching). Keeps the dependency list small and
every route is declared in one place: `src/App.svelte`.

### Proxy for local dev

`vite.config.js` proxies `/api/*` to `http://localhost:4000` so once the
Fastify server is running, frontend calls to `/api/...` won't hit CORS
issues — just point `api/*.js` at `fetch('/api/...')`.

## Design system

Tokens live in `src/app.css` (`:root` custom properties) — dark,
fog-and-amber palette with a drone-telemetry motif (`TelemetryBadge.svelte`,
monospace HUD labels) as the page's signature element. Typefaces: Fraunces
(display), Inter (body), JetBrains Mono (labels/data), loaded from Google
Fonts in `index.html`.

## Known placeholders to swap later

- Portfolio/testimonial/team images use `picsum.photos` placeholder URLs —
  replace via the admin dashboard once real photography is ready.
- The hero image (`public/images/hero-aerial.jpg`) is the drone photo from
  the original design file.
