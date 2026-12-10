# Tasks API Documentation

Base URL: `http://localhost:5000/api/tasks`

---

## `GET /api/tasks`
Lists tasks with optional search, filters, sorting, and pagination.

### Query Parameters
| Param | Type | Default | Description |
|---|---|---|---|
| `search` | string | — | Case-insensitive match on `title`, `description`, `category`, `tags` |
| `status` | `todo` \| `in_progress` \| `completed` | — | Filter by status |
| `priority` | `low` \| `medium` \| `high` | — | Filter by priority |
| `category` | string | — | Exact category match |
| `tag` | string | — | Filter tasks containing tag |
| `goalId` | ObjectId | — | Filter tasks linked to a goal |
| `dueBefore` | ISO 8601 string | — | Tasks with `dueDate <= dueBefore` |
| `dueAfter` | ISO 8601 string | — | Tasks with `dueDate >= dueAfter` |
| `sortBy` | `createdAt` \| `updatedAt` \| `dueDate` \| `priority` \| `title` | `createdAt` | Sort field |
| `sortOrder` | `asc` \| `desc` | `desc` | Sort direction |
| `page` | number (>=1) | `1` | Page number |
| `limit` | number (1..100) | `20` | Items per page |

### Response `200 OK`
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "title": "Build Tasks API",
        "description": "Implement CRUD endpoints",
        "status": "todo",
        "priority": "high",
        "dueDate": "2026-12-15T10:00:00.000Z",
        "category": "backend",
        "tags": ["express", "mongodb"],
        "goalId": null,
        "completedAt": null,
        "createdAt": "2026-12-10T10:00:00.000Z",
        "updatedAt": "2026-12-10T10:00:00.000Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 1,
      "totalPages": 1
    }
  }
}
```

---

## `POST /api/tasks`
Creates a new task.

### Request Body
```json
{
  "title": "Build Tasks API",
  "description": "Implement CRUD endpoints",
  "status": "todo",
  "priority": "high",
  "dueDate": "2026-12-15T10:00:00.000Z",
  "category": "backend",
  "tags": ["express", "mongodb"],
  "goalId": null
}
```
Only `title` is required.

### Response `201 Created`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Build Tasks API",
    "description": "Implement CRUD endpoints",
    "status": "todo",
    "priority": "high",
    "dueDate": "2026-12-15T10:00:00.000Z",
    "category": "backend",
    "tags": ["express", "mongodb"],
    "goalId": null,
    "completedAt": null,
    "createdAt": "2026-12-10T10:00:00.000Z",
    "updatedAt": "2026-12-10T10:00:00.000Z"
  },
  "message": "Task created successfully"
}
```

### Error `400 Bad Request`
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": [{ "path": "title", "message": "Title is required" }]
  }
}
```

---

## `GET /api/tasks/:id`
Returns a single task by ObjectId. Returns `400 VALIDATION_ERROR` for invalid ID or `404 NOT_FOUND` if missing.

---

## `PATCH /api/tasks/:id`
Partially updates a task. At least one field must be provided. Automatically sets or clears `completedAt` when `status` changes to/from `completed`.

---

## `PATCH /api/tasks/:id/toggle`
Toggles a task's status between `completed` and `todo`, updating `completedAt` accordingly.

---

## `DELETE /api/tasks/:id`
Deletes a task by ID and returns the deleted task.
