# CampusConnect Architecture

## Overview

CampusConnect is structured into top-level domain boundaries while keeping root configuration (`package.json`, `tsconfig.json`, `next.config.ts`) at the repository root:

- `frontend/` — Next.js App Router UI (`app/`, `components/`, `styles/`, `lib/`, `types/`, `public/`)
- `backend/` — Reserved for server-side services, validators, and API logic (Phase 1+)
- `database/` — Reserved for migrations, seeds, and policies (Phase 1+)
- `docs/` — Architecture and developer documentation

## Phase 0 Scope

Phase 0 delivers the responsive landing page using illustrative sample data in `frontend/lib/events.ts` and `frontend/lib/navigation.ts`.
