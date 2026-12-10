# Implementation Decisions

## Project Setup
- **Monorepo-style root scripts**: Kept `client/` and `server/` as independent npm packages (no npm workspaces hoisting) so their dependencies stay isolated and easy to deploy or split later (e.g., when adding the Flutter client). Root `package.json` uses `concurrently` to run both dev servers together.
- **Tailwind CSS v4 + `@tailwindcss/vite`**: Used Tailwind v4 with the Vite plugin instead of v3 PostCSS config to avoid extra boilerplate while keeping `cn()` (`clsx` + `tailwind-merge`) ready for `shadcn/ui` components.
- **Express app factory (`createApp`)**: Separated `app.ts` from `server.ts` so Supertest/Vitest can test routes and middleware without binding a port or requiring a live MongoDB connection during unit tests.
- **Vite dev proxy**: Configured `/api` proxy in `client/vite.config.ts` to forward to `http://localhost:5000` so frontend requests stay on the same origin in local development without extra CORS friction.

## Change 001: Single-User Local App (No Authentication)
- **Removed authentication & `userId` scoping**: Per `change.md`, the app targets single-user local usage on `localhost`. Skipping `jsonwebtoken`, `bcrypt`, `cookie-parser`, `userId` schema fields, and login/protected routes lets us focus directly on core modules (Tasks, Goals, Roadmap, AI Mentor).
- **Trade-off / shortcut**: Without authentication, anyone who can reach the Express port can read or modify data, and no `userId` fields exist in MongoDB documents. The server should remain bound to local development (`localhost`) with CORS restricted to `CLIENT_URL`; introducing multi-user support later will require adding auth, `userId` fields/indexes, and a data migration.
