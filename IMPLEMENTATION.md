# Implementation Decisions

## Project Setup
- **Monorepo-style root scripts**: Kept `client/` and `server/` as independent npm packages (no npm workspaces hoisting) so their dependencies stay isolated and easy to deploy or split later (e.g., when adding the Flutter client). Root `package.json` uses `concurrently` to run both dev servers together.
- **Tailwind CSS v4 + `@tailwindcss/vite`**: Used Tailwind v4 with the Vite plugin instead of v3 PostCSS config to avoid extra boilerplate while keeping `cn()` (`clsx` + `tailwind-merge`) ready for `shadcn/ui` components.
- **Express app factory (`createApp`)**: Separated `app.ts` from `server.ts` so Supertest/Vitest can test routes and middleware without binding a port or requiring a live MongoDB connection during unit tests.
- **Vite dev proxy**: Configured `/api` proxy in `client/vite.config.ts` to forward to `http://localhost:5000` so httpOnly cookies work seamlessly on the same origin in local development.
