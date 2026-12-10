import { ERROR_CODES } from '../config/constants.js';

/**
 * Standardized application error for centralized HTTP error handling.
 */
export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: unknown;
  public readonly isOperational: boolean;

  constructor(
    statusCode: number,
    code: string = ERROR_CODES.INTERNAL_ERROR,
    message = 'Something went wrong',
    details?: unknown,
    stack = '',
  ) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.isOperational = true;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}
