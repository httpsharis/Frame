# Frame Architecture & Documentation

Welcome to the internal documentation for **Frame**, a premium, cinematic media tracking application. This document outlines the core architecture, state management, and functionality that powers the application.

## 🏗️ Architecture Overview

Frame utilizes a modern, hybrid-rendering stack designed for performance, edge-caching, and secure data interactions.

### Tech Stack
- **Frontend Framework**: [Next.js (App Router)](https://nextjs.org/)
- **Styling**: Tailwind CSS & Framer Motion
- **State Management**: [Redux Toolkit (RTK) Query](https://redux-toolkit.js.org/)
- **Backend & Auth**: [Supabase](https://supabase.com/)
- **Icons**: Lucide React
- **External Data**: OMDB API

### Directory Structure
```
frontend/
├── app/                  # Next.js App Router (Pages & API Routes)
│   ├── api/              # Secure backend endpoints (Watchlist, Stats, Search)
│   ├── auth/             # Login & Signup flows
│   ├── dashboard/        # Main hub for tracking and stats
│   ├── profile/          # User profile and recent additions
│   ├── search/           # Global OMDB media search
│   ├── settings/         # Account preferences
│   └── tracker/          # Detailed watchlist management
├── components/           # Reusable UI components
│   ├── dashboard/        # Dashboard-specific modules (Continue Watching, Grids)
│   ├── layout/           # Global Navbar & boundaries
│   ├── shared/           # Cross-page components (MediaCard, StatusBadge)
│   └── ui/               # Primitive shadcn-style components (Buttons, Dropdowns)
├── hooks/                # Custom React hooks (useProfile)
├── lib/                  # Utilities and Supabase clients
└── store/                # Redux store & RTK Query APIs
```

---

## 🔐 Authentication & Security

### Supabase Integration
Frame relies on Supabase for a robust PostgreSQL backend and seamless Authentication.

1. **Middleware (`middleware.ts`)**: Every request is intercepted by Next.js middleware which interacts with `@supabase/ssr`. This ensures that secure routes (`/dashboard`, `/tracker`, `/settings`) cannot be accessed without an active session. Unauthenticated users are aggressively redirected to `/auth/login`.
2. **Row Level Security (RLS)**: The database is secured at the table level. Policies ensure that a user can only `SELECT`, `INSERT`, `UPDATE`, or `DELETE` rows in the `watchlist` and `profiles` tables where `user_id = auth.uid()`.
3. **Session Fallbacks**: The custom `useProfile` hook handles fetching user metadata intelligently, falling back to secure login metadata (like emails) if the `profiles` table lacks information.

---

## ⚡ State Management

### RTK Query
Instead of manually managing loading states and `useEffect` hooks, Frame utilizes **RTK Query** for declarative, cached data fetching. 

- **Cache Invalidation**: Mutations (like updating an episode count or changing a status) automatically invalidate the `Watchlist` and `WatchlistStats` tags. This ensures that the Dashboard stats, the Tracker list, and the Profile feed all instantly re-render with fresh data without requiring page reloads.
- **Transformations**: The raw data returned from the Supabase API (e.g., `media_id`, `poster_url`, `byStatus`) is transformed securely in `watchlist.utils.ts` to match strict TypeScript domain models for the frontend components.

---

## 🎬 Core Features

### 1. Cinematic Dashboard
The Dashboard serves as the central hub. It features:
- **Dynamic Header**: Greets the user based on the time of day and provides a high-level summary of their lifetime statistics.
- **Continue Watching Rail**: A tailored list of series currently marked as `watching`. It features a built-in step counter to increment/decrement episodes.
  - *Smart Completion*: If a user increments an episode counter to match the `totalEpisodes`, the application automatically updates the database status to `completed`.
- **Watchlist Grid**: A quick-access grid with filtered tabs for easy viewing.

### 2. Global Search (OMDB)
The Search module integrates deeply with the OMDB API.
- **Debounced Queries**: Inputs are debounced to prevent API rate limiting.
- **Direct Additions**: Users can add items directly to their watchlist from the search results without navigating away.
- **Rich Details**: Each result pulls high-res posters and parses the correct media type (`movie` vs `series`).

### 3. Media Cards
The `MediaCard` is the workhorse component used across the application. 
- It handles complex state logic internally, seamlessly executing `POST` or `PATCH` requests depending on whether an item already exists in the user's watchlist.
- Features a premium aesthetic with glassmorphism hover effects and dynamic Status Badges.

---

## 🎨 Design System

Frame strictly adheres to a "Cinematic Dark Mode" design language to evoke a premium theater experience.

- **Backgrounds**: Deep blacks and slate (`bg-zinc-950`, `bg-zinc-900`).
- **Accents**: Subtle translucency (`border-white/10`) and focused glows (Emerald for success, Amber for accents).
- **Typography**: San-serif display fonts designed for high contrast and readability.
- **Animations**: Entrance animations and micro-interactions powered by `framer-motion` and Tailwind `animate-in` utility classes.
