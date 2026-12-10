import mongoose from 'mongoose';
import { config } from '../../config/config.js';

export type MongoStatus = 'connected' | 'disconnected';
export type OllamaStatus = 'online' | 'offline';

export interface HealthStatus {
  status: 'ok' | 'degraded';
  environment: string;
  timestamp: string;
  services: {
    express: 'ok';
    mongodb: MongoStatus;
    ollama: OllamaStatus;
  };
}

export interface HealthDependencies {
  checkMongo?: () => MongoStatus;
  checkOllama?: () => Promise<OllamaStatus>;
}

/**
 * Checks whether Mongoose has an active MongoDB connection.
 */
export function defaultCheckMongo(): MongoStatus {
  return mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
}

/**
 * Pings the local Ollama server with a short timeout.
 * Never throws; returns 'offline' if Ollama is unreachable or times out.
 */
export async function defaultCheckOllama(): Promise<OllamaStatus> {
  try {
    const response = await fetch(`${config.ollama.baseUrl}/api/tags`, {
      method: 'GET',
      signal: AbortSignal.timeout(config.ollama.healthTimeoutMs),
    });
    return response.ok ? 'online' : 'offline';
  } catch {
    return 'offline';
  }
}

/**
 * Collects Express, MongoDB, and Ollama health statuses.
 */
export async function getHealthStatus(
  deps: HealthDependencies = {},
): Promise<HealthStatus> {
  const checkMongo = deps.checkMongo ?? defaultCheckMongo;
  const checkOllama = deps.checkOllama ?? defaultCheckOllama;

  const mongodb = checkMongo();
  const ollama = await checkOllama();

  return {
    status: mongodb === 'connected' ? 'ok' : 'degraded',
    environment: config.nodeEnv,
    timestamp: new Date().toISOString(),
    services: {
      express: 'ok',
      mongodb,
      ollama,
    },
  };
}
