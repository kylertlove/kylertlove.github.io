# Milestone: Poe Login and Saves

## Goal

Require a Supabase login to play Poe, and store saved games per user in Supabase.

## Scope

In scope:
- Login and sign-out on the main site (`kylertlove.github.io`)
- Login prompt in Poe: a landing page at `/Poe/` offers login for save/load; the game itself is not gated
- `saved_games` table with row level security
- `save-game` and `load-game` Edge Functions

Out of scope (for now):
- Poe initialization/start menu
- Game state serialization (deferred until game state stabilizes)
- Save/load UI (a temporary hotkey or debug call is enough for testing)

## Architecture

```
kylertlove.github.io (React + MUI, HashRouter)
  └─ /#/login  GitHub OAuth via Supabase Auth
       └─ session stored in localStorage (shared origin)

kylertlove.github.io/Poe/ (Vite + TypeScript canvas game)
  ├─ landing page at /Poe/: play, plus log in to save/load
  ├─ game runs without login
  ├─ save/load: if no session, send user to landing page login
  └─ supabase-js (anon key) ──> Edge Functions ──> Postgres (RLS)
```

Both apps share the origin `https://kylertlove.github.io`, so the Supabase session is readable from Poe without extra plumbing.

## Tasks

### 1. Supabase schema
- Create `saved_games`: `id uuid pk`, `user_id uuid references auth.users`, `slot int`, `state jsonb`, `version int`, `updated_at timestamptz`.
- Unique on `(user_id, slot)`.
- Enable RLS. Policy: `auth.uid() = user_id` for select, insert, update, delete.

### 2. Edge Functions
- `save-game`: verify JWT, validate payload (slot, version, state is an object), upsert row for the caller.
- `load-game`: verify JWT, return the caller's save for a slot.
- CORS allowlist: `https://kylertlove.github.io`, plus local dev origins.
- Secrets via `supabase secrets set`; none in the client bundle.

### 3. Main site login
- Add `supabase-js`; `.env` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (gitignored).
- `/#/login` route with GitHub OAuth; handle `?return=` after login.
- Sign-out control in `Layout`.

### 4. Poe landing page and save/load login
- Add `@supabase/supabase-js` and matching `.env` in `/code/Poe`.
- Landing page at `/Poe/`: "Play" (no login) and "Log in to save/load". Shows signed-in state when a session exists.
- Save/load checks the session; if none exists, the user is sent to the landing page's login option, which returns them to `/Poe/` after sign-in.
- Returning from login must not lose unsaved in-game state. Decide during implementation whether the save action runs in-page or state is preserved before redirect.

### 5. Temporary save/load test
- Hotkey or debug call that invokes `save-game` / `load-game` with a placeholder state.
- Verify a logged-out user gets the login prompt, and a second user cannot read or overwrite the first user's save.

## Acceptance criteria

- Poe loads and plays without login.
- Triggering save or load while logged out sends the user to the landing page's login option and returns them to `/Poe/` afterward.
- A logged-in user can save and load a slot; a different user cannot access it.
- No Supabase service role key or other secret appears in either built bundle.
- Local dev works from both `localhost` origins without CORS errors.

## Risks and notes

- Client-side gating is UX only. RLS and Edge Function checks are the real protection.
- Poe path is case-sensitive: use `/Poe/`.
- Save format is versioned so the game can change without breaking existing saves.
