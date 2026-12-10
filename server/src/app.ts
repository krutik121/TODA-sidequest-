import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import { config } from './config/config.js';
import { API_PREFIX, JSON_PAYLOAD_LIMIT } from './config/constants.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFound } from './middleware/notFound.js';
import healthRouter from './modules/health/routes.js';
import tasksRouter from './modules/tasks/routes.js';

/**
 * Builds and configures the Express application without binding a port.
 */
export function createApp(): Express {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: config.clientUrl,
    }),
  );
  app.use(express.json({ limit: JSON_PAYLOAD_LIMIT }));
  app.use(express.urlencoded({ extended: true, limit: JSON_PAYLOAD_LIMIT }));

  app.use(`${API_PREFIX}/health`, healthRouter);
  app.use(`${API_PREFIX}/tasks`, tasksRouter);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
