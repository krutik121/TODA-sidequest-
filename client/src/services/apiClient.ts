import { config } from '@/lib/config';

export interface ApiResponseEnvelope<T> {
  statusCode?: number;
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiErrorPayload {
  success: false;
  statusCode?: number;
  message?: string;
  errors?: unknown[];
  error?: {
    code?: string;
    message?: string;
  };
}

export class ApiClientError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly errors: unknown[];

  constructor(
    statusCode: number,
    message: string,
    code = 'REQUEST_ERROR',
    errors: unknown[] = [],
  ) {
    super(message);
    this.name = 'ApiClientError';
    this.statusCode = statusCode;
    this.code = code;
    this.errors = errors;
  }
}

/**
 * Typed fetch wrapper for the local Express REST API.
 */
export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<ApiResponseEnvelope<T>> {
  const response = await fetch(`${config.apiBaseUrl}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const payload = (await response.json().catch(() => null)) as ApiErrorPayload | ApiResponseEnvelope<T> | null;

  if (!response.ok) {
    const errPayload = payload as ApiErrorPayload | null;
    const message =
      errPayload?.error?.message ||
      errPayload?.message ||
      'Request failed';
    const code = errPayload?.error?.code || 'REQUEST_ERROR';
    throw new ApiClientError(
      response.status,
      message,
      code,
      errPayload?.errors || [],
    );
  }

  return payload as ApiResponseEnvelope<T>;
}
