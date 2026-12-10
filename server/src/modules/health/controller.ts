import type { Request, Response } from 'express';
import { ApiResponse } from '../../utils/ApiResponse.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { getHealthStatus } from './service.js';

/**
 * GET /api/health
 * Returns Express, MongoDB, and Ollama status.
 */
export const getHealth = asyncHandler(async (_req: Request, res: Response) => {
  const health = await getHealthStatus();
  res.status(200).json(new ApiResponse(health, 'Server is healthy'));
});
