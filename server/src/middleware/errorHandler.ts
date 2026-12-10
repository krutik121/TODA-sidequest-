import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { config } from '../config/config.js';
import { ERROR_CODES } from '../config/constants.js';
import { ApiError } from '../utils/ApiError.js';

/**
 * Centralized Express error-handling middleware.
 * Hides stack traces outside development.
 */
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  const isDev = config.nodeEnv === 'development';

  if (err instanceof ApiError) {
    res.status(err.statusCode).json({
      success: false,
      error: {
        code: err.code,
        message: err.message,
        ...(err.details !== undefined ? { details: err.details } : {}),
        ...(isDev && err.stack ? { stack: err.stack } : {}),
      },
    });
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      success: false,
      error: {
        code: ERROR_CODES.VALIDATION_ERROR,
        message: 'Validation failed',
        details: err.errors.map((issue) => ({
          path: issue.path.join('.'),
          message: issue.message,
        })),
      },
    });
    return;
  }

  const statusCode =
    typeof err === 'object' &&
    err !== null &&
    'statusCode' in err &&
    typeof err.statusCode === 'number'
      ? err.statusCode
      : typeof err === 'object' &&
          err !== null &&
          'status' in err &&
          typeof err.status === 'number'
        ? err.status
        : 500;

  const message =
    err instanceof Error ? err.message : 'Internal server error';

  res.status(statusCode).json({
    success: false,
    error: {
      code: ERROR_CODES.INTERNAL_ERROR,
      message,
      ...(isDev && err instanceof Error && err.stack ? { stack: err.stack } : {}),
    },
  });
}
