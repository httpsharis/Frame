
# Frame — Full Stack Project Plan

> **Stack:** Next.js (frontend) + Express.js (backend) + Supabase (PostgreSQL + Auth)
> **APIs:** OMDB (movies + TV) | AniList (anime — future)
> **Goal:** Personal tracker for Movies and TV Shows (anime planned) with per-user auth
>
> **Renamed from "CineTrack" → "Frame".** Pivoted from TMDB to OMDB: OMDB is free to use
> commercially, TMDB's free tier is not licensed for commercial use.

---

## Tech Stack

| Layer      | Technology                                                          | Why                                                    |
| ---------- | ------------------------------------------------------------------- | ------------------------------------------------------ |
| Frontend   | Next.js 14 (App Router) + TypeScript                                | Clean pages, SSR, type safety                          |
| Styling    | Tailwind CSS + shadcn/ui + custom design tokens (see Design System) | Fast, professional UI with a distinct identity         |
| Backend    | Express.js + Node.js                                                | Clean REST API, easy to extend                         |
| Database   | Supabase (PostgreSQL)                                               | Auth + DB in one, Row Level Security                   |
| Auth       | Supabase Auth (JWT verified in middleware)                          | No separate verify endpoint needed                     |
| Media Data | OMDB API                                                            | Free, commercially usable, covers movies + TV together |
| Anime Data | AniList GraphQL API                                                 | Free, no key needed (future phase)                     |
| Deployment | Vercel (frontend) + Render (backend)                                | Both free tier                                         |

---

## Design System

Decided direction: **minimal, sleek, "dark cinema"** — a dark theater-style base with one
warm accent, instead of a generic SaaS palette.

**Color**

| Token        | Hex         | Use                                                              |
| ------------ | ----------- | ---------------------------------------------------------------- |
| Ink          | `#121214` | Base background                                                  |
| Charcoal     | `#1C1C21` | Elevated surfaces / cards                                        |
| Hairline     | `#2B2B31` | Borders, dividers                                                |
| Bone         | `#EDEAE2` | Primary text                                                     |
| Smoke        | `#8D8B95` | Secondary / muted text                                           |
| Marquee Gold | `#D9A653` | Primary accent — ratings, primary actions, "watched" highlights |
| Steel        | `#6E93AC` | Secondary accent — status badges (e.g. "watching"), links       |

**Type**

| Role           | Typeface       | Use                                                 |
| -------------- | -------------- | --------------------------------------------------- |
| Display        | Fraunces       | Page titles, ratings, big numbers — used sparingly |
| Body / UI      | Public Sans    | Nav, buttons, body copy — everything else          |
| Utility / data | JetBrains Mono | Timestamps, season/episode counters, stats          |

**Signature element:** thin "viewfinder" corner brackets framing each poster (on hover/focus)
— a literal nod to the name  **Frame** , replacing generic card shadows/border-radius.

**Navigation:** top navbar, not a sidebar — only 3–4 real nav destinations (Dashboard, Search,
Profile), too few to justify sidebar real estate.

---

## Folder Structure

```
frame/
├── frontend/                          ← Next.js App
│   ├── app/
│   │   ├── layout.tsx                 ← Root layout (navbar, providers)
│   │   ├── page.tsx                   ← Redirects to /login or /dashboard
│   │   ├── (auth)/                    ← Auth route group (no navbar)
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   └── register/
│   │   │       └── page.tsx
│   │   ├── (app)/                     ← Protected route group (with navbar)
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx           ← Watchlist + trending + recommendations
│   │   │   ├── search/
│   │   │   │   └── page.tsx           ← Search OMDB (movies + TV together)
│   │   │   ├── title/
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx       ← Shared detail page for any media type
│   │   │   └── profile/
│   │   │       └── page.tsx           ← User profile + stats
│   │   └── api/
│   │       └── auth/
│   │           └── callback/
│   │               └── route.ts       ← Supabase OAuth callback
│   │
│   ├── components/
│   │   ├── ui/                        ← shadcn/ui base components
│   │   ├── layout/
│   │   │   └── Navbar.tsx             ← Top navbar (no Sidebar — see Design System)
│   │   ├── cards/
│   │   │   ├── MediaCard.tsx          ← Movie/TV card (shared, OMDB-shaped)
│   │   │   └── WatchlistCard.tsx
│   │   ├── modals/
│   │   │   └── AddToWatchlistModal.tsx
│   │   └── shared/
│   │       ├── SearchBar.tsx
│   │       ├── StatusBadge.tsx        ← Watching / Watched / Plan to Watch
│   │       └── RatingStars.tsx
│   │
│   ├── lib/
│   │   ├── supabase.ts                ← Supabase client
│   │   ├── api.ts                     ← Axios instance pointing to backend
│   │   └── utils.ts
│   │
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useWatchlist.ts
│   │   └── useSearch.ts               ← Debounced search
│   │
│   ├── types/
│   │   ├── media.ts                   ← OMDB-shaped Movie/TV types (string imdbID, not numeric)
│   │   ├── watchlist.ts
│   │   └── user.ts
│   │
│   └── middleware.ts                  ← Route protection (redirect if not logged in)
│
└── backend/                           ← Express API
    ├── src/
    │   ├── index.ts                   ← Entry point, starts server
    │   ├── app.ts                     ← Express app setup, mounts feature routes
    │   │
    │   ├── omdb/                      ← Search + detail lookups (replaces movies/tv)
    │   │   ├── omdbRoutes.ts          ← GET /search, /details/:id
    │   │   ├── omdbController.ts
    │   │   └── omdbService.ts         ← OMDB API calls
    │   │
    │   ├── watchlist/                 ← Per-user CRUD
    │   │   ├── watchlistRoutes.ts     ← GET/POST/PATCH/DELETE /
    │   │   ├── watchlistController.ts
    │   │   └── watchlistService.ts    ← Supabase DB queries
    │   │
    │   ├── dashboard/                 ← Cross-user aggregation (new)
    │   │   ├── dashboardRoutes.ts     ← GET /trending, /recommendations
    │   │   ├── dashboardController.ts
    │   │   └── dashboardService.ts
    │   │
    │   ├── anime/                     ← Future phase (unchanged)
    │   │   ├── anime.routes.ts
    │   │   ├── anime.controller.ts
    │   │   └── anime.service.ts       ← AniList GraphQL calls
    │   │
    │   ├── middlewares/
    │   │   ├── authMiddleware.ts      ← Verifies Supabase JWT directly (requireAuth)
    │   │   └── error.middleware.ts    ← Global error handler (TODO — not yet built)
    │   │
    │   ├── config/
    │   │   ├── supabase.ts            ← Supabase client
    │   │   └── env.ts                 ← Centralized env vars (TODO — currently scattered)
    │   │
    │   ├── utils/
    │   │   └── query.ts               ← getQueryString() — safely narrows req.query/params
    │   │
    │   └── types/
    │       └── index.ts               ← Barrel: WatchlistItem, CreateWatchlistItemDTO,
    │                                      OmdbSearchResponse, User
    │
    ├── .env
    └── tsconfig.json
```

---

## Database Schema (Supabase / PostgreSQL)

```sql
-- Supabase handles the users table automatically via Auth

CREATE TABLE watchlist (
    id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id         UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    media_id        TEXT NOT NULL,        -- OMDB IMDb ID, e.g. "tt1375666" (NOT integer — see note)
    media_type      TEXT CHECK (media_type IN ('movie', 'tv', 'anime')) NOT NULL,
    title           TEXT NOT NULL,
    poster_url      TEXT,                 -- OMDB returns a full URL directly, no base path needed
    genre           TEXT,                 -- comma-separated, from OMDB's `Genre` field — powers recommendations
    status          TEXT CHECK (status IN ('plan_to_watch', 'watching', 'watched', 'dropped')) NOT NULL,
    rating          SMALLINT CHECK (rating BETWEEN 1 AND 10),
    notes           TEXT,
    current_season  SMALLINT DEFAULT 1,   -- TV progress tracking (simple counter — see note)
    current_episode SMALLINT DEFAULT 1,
    added_at        TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at      TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, media_id, media_type)
);

-- Row Level Security (each user sees only their own data)
ALTER TABLE watchlist ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can only access their own watchlist"
ON watchlist FOR ALL
USING (auth.uid() = user_id);
```

**Notes on this schema:**

* `media_id` is `TEXT`, not `INTEGER` — the original plan assumed TMDB's numeric IDs. OMDB
  uses string IMDb IDs, so this must be `TEXT` or every insert will fail.
* `genre` and the two progress columns were added after the initial build (see Phase 2.5 below).
* **TV episode tracking decision:** went with the simple counter (`current_season` /
  `current_episode`) rather than a full per-episode watched/unwatched table. Covers "where am
  I in this show" with minimal added complexity. Can upgrade to a separate
  `episode_progress` table later without losing this data, if a full per-episode checklist
  is ever wanted.

---

## API Endpoints (Express Backend)

### Auth

No dedicated route. `authMiddleware.ts` verifies the Supabase JWT directly
(`supabase.auth.getUser(token)`) on every protected request via `requireAuth`.

### Media Search (OMDB proxy)

```
GET    /api/omdb/search?q=&page=     ← search movies + TV together (OMDB doesn't split them)
GET    /api/omdb/details/:id         ← full detail by IMDb ID
```

### Watchlist (protected — needs JWT)

```
GET    /api/watchlist                ← get user's full watchlist
GET    /api/watchlist/stats          ← counts by status + media type (route BEFORE /:id)
POST   /api/watchlist                ← add item to watchlist
PATCH  /api/watchlist/:id            ← update status, rating, notes, season/episode (whitelisted fields only)
DELETE /api/watchlist/:id            ← remove from watchlist
```

### Dashboard (protected — needs JWT) — new in Phase 2.5

```
GET    /api/dashboard/trending        ← most-added items site-wide
GET    /api/dashboard/recommendations ← personalized, scored by genre overlap with your watchlist
```

### Anime (Future)

```
GET    /api/anime/trending           ← AniList trending
GET    /api/anime/search?q=          ← AniList search
GET    /api/anime/:id                ← AniList detail
```

---

## Frontend Pages (6 total)

| Page         | Route           | Notes                                                                                   |
| ------------ | --------------- | --------------------------------------------------------------------------------------- |
| Login        | `/login`      |                                                                                         |
| Register     | `/register`   |                                                                                         |
| Search       | `/search`     | Results from `/api/omdb/search`                                                       |
| Title detail | `/title/[id]` | One shared page for any media type — OMDB doesn't split movie/TV cleanly like TMDB did |
| Dashboard    | `/dashboard`  | Watchlist + Trending + Recommendations, all on one page                                 |
| Profile      | `/profile`    | Stats from `/api/watchlist/stats`                                                     |

No separate `/movies/[id]`, `/tv/[id]`, landing page, or anime page (anime still future-phase).

---

## Development Phases

### Phase 1 — Foundation

* [X] Init Express backend
* [ ] Init Next.js frontend — not started yet
* [X] Supabase project + watchlist table + RLS
* [X] Express app running with health check route
* [X] Supabase auth middleware working

### Phase 2 — Backend API

* [X] OMDB service — search + details (replaces TMDB service)
* [X] Watchlist routes — full CRUD
* [X] Auth middleware protecting watchlist routes
* [ ] Test all routes with Postman or curl

### Phase 2.5 — Dashboard & Hardening (added, not in original plan)

* [X] `genre` column added to `watchlist` for recommendations
* [X] Dashboard feature — trending (cross-user aggregation) + recommendations (genre overlap)
* [X] `current_season` / `current_episode` columns for TV progress
* [ ] Mass assignment fix on `updateListItem` — whitelist fields instead of raw `req.body`
* [ ] OMDB `Response: "False"` handling on the `/details/:id` path
* [ ] Centralize env vars in `config/env.ts`
* [ ] Global error middleware (`error.middleware.ts`)
* [ ] Request validation (zod) on watchlist create/update
* [ ] Lock down CORS to `CLIENT_URL` only (currently wide open)
* [ ] Rate limiting on `/api/omdb/*` (unauthenticated, shares your OMDB quota)

### Phase 3 — Frontend Core — not started

* [ ] Supabase auth — login + register pages
* [ ] Route protection via Next.js middleware
* [ ] Search page with debounced input
* [ ] Title detail page with Add to Watchlist button (sends `genre` from OMDB response)

### Phase 4 — Dashboard UI — not started

* [ ] Dashboard page: watchlist + trending rail + recommendations rail
* [ ] Filter watchlist by status + media type
* [ ] Update status / rating / episode progress inline
* [ ] Profile page with stats

### Phase 5 — Polish (if time allows)

* [ ] Loading skeletons
* [ ] Toast notifications
* [ ] Mobile responsive
* [ ] Deploy frontend to Vercel + backend to Render

### Phase 6 — Anime Integration (future)

* [ ] AniList GraphQL service in backend
* [ ] Anime search + detail pages in frontend
* [ ] Merge search results (movies + TV + anime in one search)

---

## Environment Variables

### backend/.env

```
PORT=5000
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_KEY=your_service_role_key     # NOT the anon key
OMDB_API_KEY=your_omdb_api_key
CLIENT_URL=http://localhost:3000
```

### frontend/.env.local

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## Key Dependencies

### Backend

```json
{
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "axios": "^1.6.0",
    "@supabase/supabase-js": "^2.38.0",
    "zod": "^3.23.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "ts-node-dev": "^2.0.0",
    "@types/express": "^4.17.21",
    "@types/cors": "^2.8.17"
  }
}
```

*(`zod` is planned for Phase 2.5 request validation — not installed yet.)*

### Frontend

```json
{
  "dependencies": {
    "next": "14.0.0",
    "@supabase/supabase-js": "^2.38.0",
    "@supabase/ssr": "^0.0.10",
    "axios": "^1.6.0",
    "tailwindcss": "^3.3.0",
    "zustand": "^4.4.0"
  }
}
```

---

## Notes

* OMDB returns a **full poster URL** directly in its `Poster` field (or `"N/A"`) — unlike TMDB,
  there's no base URL to concatenate with a path.
* OMDB has **no trending endpoint** — "trending" is computed from your own `watchlist` table
  (most-added items site-wide), not pulled from the API.
* AniList API is GraphQL, no API key needed — just POST to `https://graphql.anilist.co`.
* Supabase Row Level Security means even if someone gets your anon key, they can't see other
  users' data.
* Keep anime as a separate feature folder — adding it later = zero changes to existing code.
* Any value coming from `req.query` or `req.params` should go through `utils/query.ts`'s
  `getQueryString()` rather than an `as string` assertion — Express types these as
  `string | string[]`, and the helper safely narrows both sources the same way.
