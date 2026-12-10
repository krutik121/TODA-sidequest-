# Tasks Module

Manages single-user to-do tasks for LearnMate AI (no `userId` scoping).

## Responsibilities
- CRUD operations (`POST /api/tasks`, `GET /api/tasks`, `GET /api/tasks/:id`, `PATCH /api/tasks/:id`, `PATCH /api/tasks/:id/toggle`, `DELETE /api/tasks/:id`).
- Search across `title`, `description`, `category`, and `tags`.
- Filtering by `status`, `priority`, `category`, `tag`, `goalId`, `dueBefore`, `dueAfter`.
- Sorting (`createdAt`, `updatedAt`, `dueDate`, `priority`, `title`) and pagination (`page`, `limit`).
- Automatic `completedAt` timestamp management when `status` transitions to/from `completed`.

## Files
- `constants.ts`: Statuses, priorities, sort fields, and pagination defaults.
- `model.ts`: Mongoose schema, timestamps, and indexes (`status`, `priority`, `dueDate`, `category`, `goalId`).
- `validation.ts`: Zod schemas for params, query, create, and update payloads.
- `service.ts`: Database query & business logic.
- `controller.ts`: Express request handlers returning `ApiResponse`.
- `routes.ts`: Express router mounted at `/api/tasks`.
- `tasks.test.ts`: Unit & Supertest endpoint tests.
- `API.doc.md`: Tasks API contract for the frontend.
