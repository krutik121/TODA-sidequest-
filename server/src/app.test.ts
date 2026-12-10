import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from './app.js';

describe('Express app setup', () => {
  const app = createApp();

  it('returns 200 and standardized ApiResponse on GET /api/v1/health', async () => {
    const res = await request(app).get('/api/v1/health');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.statusCode).toBe(200);
    expect(res.body.message).toBe('Server is healthy');
    expect(res.body.data.status).toBe('ok');
    expect(res.body.data.timestamp).toBeTypeOf('string');
  });

  it('returns 404 with standardized error format for unknown routes', async () => {
    const res = await request(app).get('/api/v1/does-not-exist');

    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.statusCode).toBe(404);
    expect(res.body.message).toContain('Route not found');
  });
});
