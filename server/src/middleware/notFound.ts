import type { NextFunction, Request, Response } from 'express';
import { ERROR_CODES } from '../config/constants.js';
import { ApiError } from '../utils/ApiError.js';

/**
 * Handles requests that do not match any defined route.
 */
export function notFound(req: Request, _res: Response, next: NextFunction): void {
  next(
    new ApiError(
      404,
      ERROR_CODES.NOT_FOUND,
      `Route not found: ${req.method} ${req.originalUrl}`,
    ),
  );
}
