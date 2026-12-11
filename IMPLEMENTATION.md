## Status
Current step: 5 (Basic working Tasks app complete; ready for live browser check / optional Step 6)

## Done
- **Step 1 — Tasks API**: `server/src/modules/tasks/` (`model.ts`, `service.ts`, `controller.ts`, `routes.ts`, `validation.ts`, `constants.ts`, `tasks.test.ts`, `API.doc.md`), mounted at `/api/tasks`, 17/17 server tests passing.
- **Step 2 — Tasks UI**: `client/src/services/tasksService.ts`, `client/src/features/tasks/` (`TasksPage.tsx`, `TaskItem.tsx`, `TaskFormDialog.tsx`, `DeleteTaskDialog.tsx`, `hooks.ts`, `validation.ts`, `utils.ts`, `tasks.test.tsx`), wired to `/tasks` in `client/src/App.tsx`. Includes search, status/priority filters, sort, pagination, React Hook Form + Zod validation, complete toggle, delete confirmation, toasts, overdue & high-priority badges.
- **Step 3 — Home page**: `client/src/pages/HomePage.tsx` updated with live task counts (Total, Done, Pending, Overdue) and Today's Tasks list with quick toggle.
- **Step 4 — API alignment & one-command run**: Aligned `client/src/lib/config.ts` and `client/.env.example` to `/api` (matching server `API_PREFIX = '/api'` and Vite `/api` proxy); root `package.json` runs both via `concurrently`. All 17 server tests, 9 client tests, and `npm run build` pass.

## In progress
- **Step 5 — Live browser check**: Run `npm run dev` outside the sandbox to verify create/edit/complete/delete persistence in MongoDB and online health indicator in the browser.

## Skipped / Later
- **Step 6 — AI suggest (`POST /api/ai/suggest-subtasks`)**: Optional; deferred until user confirms after live browser check.
- **Other modules (Goals, Roadmaps, Mentor, Planner, Notes, Notifications)**: Deferred per `SOLO.md` scope guard.

## Decisions & Shortcuts
- Kept server `API_PREFIX = '/api'` (rather than `/api/v1`) to match existing `server/API.doc.md` and `server/src/modules/tasks/API.doc.md`, and updated `client/src/lib/config.ts` + `client/.env.example` to `/api`.
- Task status enum uses `todo | in_progress | completed` per backend `constants.ts`.
- Home page counts and Today's Tasks are computed client-side from `GET /api/tasks?limit=100` to avoid adding a separate stats endpoint.

## How to run
- `cd learnmate-ai`
- `npm run dev` (starts Express on `http://localhost:5000` and Vite on `http://localhost:5173`)
- `npm test` (runs 17 server tests + 9 client tests)
- `npm run build` (builds server + client)

## Next
- Start `npm run dev` in a normal terminal (outside sandbox) and verify Tasks CRUD + refresh persistence in the browser at `http://localhost:5173`.
- Optionally proceed to Step 6 (`POST /api/ai/suggest-subtasks` with Ollama `gemma3:1b`) if requested.

---

# Implementation Decisions

## Project Setup
- **Monorepo-style root scripts**: Kept `client/` and `server/` as independent npm packages (no npm workspaces hoisting) so their dependencies stay isolated and easy to deploy or split later (e.g., when adding the Flutter client). Root `package.json` uses `concurrently` to run both dev servers together.
- **Tailwind CSS v4 + `@tailwindcss/vite`**: Used Tailwind v4 with the Vite plugin instead of v3 PostCSS config to avoid extra boilerplate while keeping `cn()` (`clsx` + `tailwind-merge`) ready for `shadcn/ui` components.
- **Express app factory (`createApp`)**: Separated `app.ts` from `server.ts` so Supertest/Vitest can test routes and middleware without binding a port or requiring a live MongoDB connection during unit tests.
- **Vite dev proxy**: Configured `/api` proxy in `client/vite.config.ts` to forward to `http://localhost:5000` so frontend requests stay on the same origin in local development without extra CORS friction.

## Change 001: Single-User Local App (No Authentication)
- **Removed authentication & `userId` scoping**: Per `change.md`, the app targets single-user local usage on `localhost`. Skipping `jsonwebtoken`, `bcrypt`, `cookie-parser`, `userId` schema fields, and login/protected routes lets us focus directly on core modules (Tasks, Goals, Roadmap, AI Mentor).
- **Trade-off / shortcut**: Without authentication, anyone who can reach the Express port can read or modify data, and no `userId` fields exist in MongoDB documents. The server should remain bound to local development (`localhost`) with CORS restricted to `CLIENT_URL`; introducing multi-user support later will require adding auth, `userId` fields/indexes, and a data migration.
