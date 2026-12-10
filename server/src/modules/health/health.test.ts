import { describe, expect, it } from 'vitest';
import { getHealthStatus } from './service.js';

describe('Health service', () => {
  it('returns status ok when MongoDB is connected and Ollama is online', async () => {
    const result = await getHealthStatus({
      checkMongo: () => 'connected',
      checkOllama: async () => 'online',
    });

    expect(result.status).toBe('ok');
    expect(result.services).toEqual({
      express: 'ok',
      mongodb: 'connected',
      ollama: 'online',
    });
    expect(result.timestamp).toBeTypeOf('string');
  });

  it('stays ok when MongoDB is connected even if Ollama is offline', async () => {
    const result = await getHealthStatus({
      checkMongo: () => 'connected',
      checkOllama: async () => 'offline',
    });

    expect(result.status).toBe('ok');
    expect(result.services.ollama).toBe('offline');
  });

  it('returns degraded when MongoDB is disconnected', async () => {
    const result = await getHealthStatus({
      checkMongo: () => 'disconnected',
      checkOllama: async () => 'offline',
    });

    expect(result.status).toBe('degraded');
    expect(result.services.mongodb).toBe('disconnected');
  });
});
