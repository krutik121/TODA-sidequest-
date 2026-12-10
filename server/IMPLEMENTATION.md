# Server Implementation Notes

## Foundation & Change 001 (Single-User Local App)
- **No authentication**: Removed `jsonwebtoken`, `bcrypt`, `cookie-parser`, and `JWT_*` environment variables per `change.md`. All endpoints operate in single-user local mode without `userId` scoping.
- **Standardized envelopes**:
  - `ApiResponse` returns `{ success: true, data, message? }`.
  - `ApiError` and `errorHandler` return `{ success: false, error: { code, message, details? } }` and hide stack traces outside `NODE_ENV=development`.
- **Health endpoint (`/api/health`)**: Pings Ollama's `/api/tags` with a 2s timeout (`OLLAMA_HEALTH_TIMEOUT_MS`) and catches errors so an offline Ollama instance never fails the health check or blocks the app.
- **Injectable health dependencies**: `getHealthStatus` accepts optional `checkMongo` and `checkOllama` callbacks so unit tests run without a live MongoDB or Ollama process.

## Module 2: Tasks
- **Optional `goalId` field**: Included `goalId` (`ObjectId | null`) on the `Task` schema early so the upcoming Goals and Roadmap modules can link converted subtasks directly to a goal without a breaking schema migration.
- **`completedAt` lifecycle**: Managed automatically in `tasks/service.ts` whenever `status` transitions to or from `'completed'`.
- **Regex escaping**: Escaped user search strings before building `RegExp` in `listTasks` to prevent regex injection or syntax errors.
