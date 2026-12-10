# LearnMate AI — Server API Documentation

Base URL: `http://localhost:5000/api`

All endpoints return JSON in one of two standard envelopes:
- **Success**: `{ "success": true, "data": ..., "message": "optional" }`
- **Error**: `{ "success": false, "error": { "code": "ERROR_CODE", "message": "..." } }`

---

## Health Module

### `GET /api/health`
Reports the status of Express, MongoDB, and the local Ollama service. Always responds even when Ollama is offline.

- **Auth required**: No
- **Request body**: None

#### Response `200 OK`
```json
{
  "success": true,
  "data": {
    "status": "ok",
    "environment": "development",
    "timestamp": "2026-12-10T14:58:00.000Z",
    "services": {
      "express": "ok",
      "mongodb": "connected",
      "ollama": "online"
    }
  },
  "message": "Server is healthy"
}
```
- `data.status`: `"ok"` when MongoDB is connected, `"degraded"` when MongoDB is disconnected.
- `data.services.mongodb`: `"connected"` | `"disconnected"`
- `data.services.ollama`: `"online"` | `"offline"`

#### Error Response `404 Not Found` (Unknown Route)
```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Route not found: GET /api/unknown"
  }
}
```

---

## Tasks Module

See [Tasks API Documentation](./src/modules/tasks/API.doc.md) for full request/response schemas and query parameters:
- `GET /api/tasks` — List tasks (search, filter, sort, paginate)
- `POST /api/tasks` — Create task
- `GET /api/tasks/:id` — Get task by ID
- `PATCH /api/tasks/:id` — Update task
- `PATCH /api/tasks/:id/toggle` — Toggle task completion
- `DELETE /api/tasks/:id` — Delete task
