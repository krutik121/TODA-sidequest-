# Backend Status

## Module 1: Foundation & Health (`be/foundation`) — 2026-12-10
- **Status**: Merged to `main`
- **Endpoints added**:
  - `GET /api/health` — Returns `{ success: true, data: { status, environment, timestamp, services: { express, mongodb, ollama } }, message }`
- **Notes for Frontend**:
  - API prefix is `/api` (not `/api/v1`).
  - Standardized response envelopes:
    - Success: `{ success: true, data, message? }`
    - Error: `{ success: false, error: { code, message, details? } }`
  - Auth packages (`jsonwebtoken`, `bcrypt`, `cookie-parser`) and `JWT_*` config have been removed per `change.md`.
  - See `server/API.doc.md` for full contract.

## Module 2: Tasks (`be/tasks-api`) — 2026-12-10
- **Status**: Merged to `main`
- **Endpoints added**:
  - `GET /api/tasks` — List tasks with `search`, `status`, `priority`, `category`, `tag`, `goalId`, `dueBefore`, `dueAfter`, `sortBy`, `sortOrder`, `page`, `limit`
  - `POST /api/tasks` — Create a task
  - `GET /api/tasks/:id` — Get task by ID
  - `PATCH /api/tasks/:id` — Update task
  - `PATCH /api/tasks/:id/toggle` — Toggle task completion (`completed` <-> `todo`)
  - `DELETE /api/tasks/:id` — Delete task
- **Notes for Frontend**:
  - Full contract in `server/src/modules/tasks/API.doc.md` (linked from `server/API.doc.md`).
  - `goalId` is optional (`null` by default) and ready for Goals/Roadmap integration.
