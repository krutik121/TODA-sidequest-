/**
 * Standardized API success response envelope.
 */
export class ApiResponse<T = unknown> {
  public readonly success: boolean;
  public readonly data: T;
  public readonly message?: string;

  constructor(data: T, message?: string) {
    this.success = true;
    this.data = data;
    if (message !== undefined) {
      this.message = message;
    }
  }
}
