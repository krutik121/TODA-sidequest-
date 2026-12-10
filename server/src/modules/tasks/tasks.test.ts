import request from 'supertest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app.js';
import { ERROR_CODES } from '../../config/constants.js';
import { ApiError } from '../../utils/ApiError.js';
import * as taskService from './service.js';
import {
  createTaskSchema,
  listTasksQuerySchema,
  updateTaskSchema,
} from './validation.js';

describe('Tasks validation schemas', () => {
  it('applies defaults on createTaskSchema', () => {
    const parsed = createTaskSchema.parse({ title: 'Learn TypeScript' });
    expect(parsed).toEqual({
      title: 'Learn TypeScript',
      description: '',
      status: 'todo',
      priority: 'medium',
      dueDate: null,
      category: 'general',
      tags: [],
      goalId: null,
    });
  });

  it('rejects empty updateTaskSchema payload', () => {
    const result = updateTaskSchema.safeParse({});
    expect(result.success).toBe(false);
  });

  it('coerces pagination params on listTasksQuerySchema', () => {
    const parsed = listTasksQuerySchema.parse({ page: '2', limit: '10' });
    expect(parsed.page).toBe(2);
    expect(parsed.limit).toBe(10);
    expect(parsed.sortBy).toBe('createdAt');
    expect(parsed.sortOrder).toBe('desc');
  });
});

describe('Tasks API endpoints', () => {
  const app = createApp();
  const validId = '507f1f77bcf86cd799439011';
  const sampleTask = {
    _id: validId,
    title: 'Build Tasks API',
    description: 'Implement CRUD endpoints',
    status: 'todo',
    priority: 'high',
    dueDate: '2026-12-15T10:00:00.000Z',
    category: 'backend',
    tags: ['express', 'mongodb'],
    goalId: null,
    completedAt: null,
    createdAt: '2026-12-10T10:00:00.000Z',
    updatedAt: '2026-12-10T10:00:00.000Z',
  };

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('POST /api/tasks creates a task and returns 201', async () => {
    vi.spyOn(taskService, 'createTask').mockResolvedValue(sampleTask as never);

    const res = await request(app).post('/api/tasks').send({
      title: 'Build Tasks API',
      priority: 'high',
      category: 'backend',
      tags: ['express', 'mongodb'],
    });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.title).toBe('Build Tasks API');
    expect(res.body.message).toBe('Task created successfully');
  });

  it('POST /api/tasks returns 400 VALIDATION_ERROR when title is missing', async () => {
    const res = await request(app).post('/api/tasks').send({ priority: 'high' });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe(ERROR_CODES.VALIDATION_ERROR);
  });

  it('GET /api/tasks returns paginated list', async () => {
    vi.spyOn(taskService, 'listTasks').mockResolvedValue({
      items: [sampleTask as never],
      pagination: { page: 1, limit: 20, total: 1, totalPages: 1 },
    });

    const res = await request(app).get('/api/tasks?status=todo&priority=high');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.items).toHaveLength(1);
    expect(res.body.data.pagination.total).toBe(1);
  });

  it('GET /api/tasks/:id returns 400 for invalid ObjectId', async () => {
    const res = await request(app).get('/api/tasks/not-an-id');

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe(ERROR_CODES.VALIDATION_ERROR);
  });

  it('GET /api/tasks/:id returns 404 when task does not exist', async () => {
    vi.spyOn(taskService, 'getTaskById').mockRejectedValue(
      new ApiError(404, ERROR_CODES.NOT_FOUND, 'Task not found'),
    );

    const res = await request(app).get(`/api/tasks/${validId}`);

    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe(ERROR_CODES.NOT_FOUND);
  });

  it('PATCH /api/tasks/:id updates a task', async () => {
    const updated = { ...sampleTask, status: 'in_progress' };
    vi.spyOn(taskService, 'updateTask').mockResolvedValue(updated as never);

    const res = await request(app)
      .patch(`/api/tasks/${validId}`)
      .send({ status: 'in_progress' });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('in_progress');
  });

  it('PATCH /api/tasks/:id/toggle toggles completion status', async () => {
    const toggled = {
      ...sampleTask,
      status: 'completed',
      completedAt: '2026-12-10T12:00:00.000Z',
    };
    vi.spyOn(taskService, 'toggleTaskStatus').mockResolvedValue(toggled as never);

    const res = await request(app).patch(`/api/tasks/${validId}/toggle`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('completed');
  });

  it('DELETE /api/tasks/:id deletes a task', async () => {
    vi.spyOn(taskService, 'deleteTask').mockResolvedValue(sampleTask as never);

    const res = await request(app).delete(`/api/tasks/${validId}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe('Task deleted successfully');
  });
});
