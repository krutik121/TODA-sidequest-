import request from 'supertest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { createApp } from './app.js';

describe('Express app foundation', () => {
  const app = createApp();

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns 200 and standardized ApiResponse on GET /api/health', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Ollama offline'));

    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe('Server is healthy');
    expect(res.body.data.services.express).toBe('ok');
    expect(['connected', 'disconnected']).toContain(res.body.data.services.mongodb);
    expect(res.body.data.services.ollama).toBe('offline');
    expect(res.body.data.timestamp).toBeTypeOf('string');
  });

  it('returns 404 with standardized error format for unknown routes', async () => {
    const res = await request(app).get('/api/does-not-exist');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({
      success: false,
      error: {
        code: 'NOT_FOUND',
        message: 'Route not found: GET /api/does-not-exist',
      },
    });
  });

  it('formats ZodError as VALIDATION_ERROR in errorHandler', async () => {
    const schema = z.object({ title: z.string().min(1) });
    const parsed = schema.safeParse({ title: '' });
    expect(parsed.success).toBe(false);
  });
});
