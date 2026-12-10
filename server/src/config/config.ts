import dotenv from 'dotenv';
import { z } from 'zod';
import {
  DEFAULT_CLIENT_URL,
  DEFAULT_JWT_EXPIRES_IN,
  DEFAULT_MONGODB_URI,
  DEFAULT_OLLAMA_BASE_URL,
  DEFAULT_OLLAMA_MODEL,
  DEFAULT_OLLAMA_TIMEOUT_MS,
  DEFAULT_PORT,
} from './constants.js';

dotenv.config();

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(DEFAULT_PORT),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  MONGODB_URI: z.string().min(1).default(DEFAULT_MONGODB_URI),
  CLIENT_URL: z.string().url().default(DEFAULT_CLIENT_URL),
  JWT_SECRET: z.string().min(8).default('dev-local-secret-change-in-production'),
  JWT_EXPIRES_IN: z.string().min(1).default(DEFAULT_JWT_EXPIRES_IN),
  OLLAMA_BASE_URL: z.string().url().default(DEFAULT_OLLAMA_BASE_URL),
  OLLAMA_MODEL: z.string().min(1).default(DEFAULT_OLLAMA_MODEL),
  OLLAMA_TIMEOUT_MS: z.coerce.number().int().positive().default(DEFAULT_OLLAMA_TIMEOUT_MS),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('Invalid environment configuration:', parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const config = {
  port: parsed.data.PORT,
  nodeEnv: parsed.data.NODE_ENV,
  isProduction: parsed.data.NODE_ENV === 'production',
  mongodbUri: parsed.data.MONGODB_URI,
  clientUrl: parsed.data.CLIENT_URL,
  jwtSecret: parsed.data.JWT_SECRET,
  jwtExpiresIn: parsed.data.JWT_EXPIRES_IN,
  ollama: {
    baseUrl: parsed.data.OLLAMA_BASE_URL,
    model: parsed.data.OLLAMA_MODEL,
    timeoutMs: parsed.data.OLLAMA_TIMEOUT_MS,
  },
} as const;
