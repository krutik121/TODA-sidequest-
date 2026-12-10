# Health Module

Provides system health diagnostics for the LearnMate AI backend.

## Responsibilities
- Reports Express server status (`ok`).
- Reports MongoDB connection state (`connected` | `disconnected`).
- Reports local Ollama availability (`online` | `offline`) with a short timeout so offline AI never blocks or fails the endpoint.

## Files
- `service.ts`: Health check logic with injectable dependency checks for testing.
- `controller.ts`: Express request handler returning `ApiResponse`.
- `routes.ts`: Mounts `GET /`.
- `health.test.ts`: Unit and integration tests with mocked MongoDB/Ollama checks.
