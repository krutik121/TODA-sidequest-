# Backend to Frontend Requests

## Breaking changes
- **2026-12-10 (`be/foundation`)**:
  - Health endpoint moved from `GET /api/v1/health` to `GET /api/health` (API prefix is now `/api`).
  - `GET /api/health` `data` now includes `services: { express, mongodb, ollama }`.
  - `ApiResponse` no longer includes `statusCode` in the JSON body (`{ success: true, data, message? }`).
  - Error responses now use `{ success: false, error: { code, message, details? } }`.
  - `CORS` no longer sets `credentials: true` since authentication/cookies were removed per `change.md`.

## Root file changes
- None
