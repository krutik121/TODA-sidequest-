import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import { config } from './config/config.js';
import { API_PREFIX, JSON_PAYLOAD_LIMIT } from './config/constants.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFound } from './middleware/notFound.js';
import { ApiResponse } from './utils/ApiResponse.js';

/**
 * Builds and configures the Express application without binding a port.
 */
export function createApp(): Express {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: config.clientUrl,
      credentials: true,
    }),
  );
  app.use(express.json({ limit: JSON_PAYLOAD_LIMIT }));
  app.use(express.urlencoded({ extended: true, limit: JSON_PAYLOAD_LIMIT }));
  app.use(cookieParser());

  app.get(`${API_PREFIX}/health`, (_req, res) => {
    res.status(200).json(
      new ApiResponse(
        200,
        {
          status: 'ok',
          environment: config.nodeEnv,
          timestamp: new Date().toISOString(),
        },
        'Server is healthy',
      ),
    );
  });

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
