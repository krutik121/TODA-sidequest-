import { API_BASE_URL } from '@/lib/constants';

export interface ApiResponseEnvelope<T> {
  statusCode: number;
  data: T;
  message: string;
  success: boolean;
}

export class ApiClientError extends Error {
  public readonly statusCode: number;
  public readonly errors: unknown[];

  constructor(statusCode: number, message: string, errors: unknown[] = []) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

/**
 * Typed fetch wrapper that includes credentials for httpOnly JWT cookies.
 */
export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<ApiResponseEnvelope<T>> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiClientError(
      response.status,
      payload?.message || 'Request failed',
      payload?.errors || [],
    );
  }

  return payload as ApiResponseEnvelope<T>;
}
