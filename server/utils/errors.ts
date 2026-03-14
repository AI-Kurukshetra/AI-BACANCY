export class ServiceError extends Error {
  statusCode: number;
  details?: unknown;

  constructor(message: string, statusCode = 500, details?: unknown) {
    super(message);
    this.name = 'ServiceError';
    this.statusCode = statusCode;
    this.details = details;
  }
}

export function assertNoSupabaseError(
  error: { message: string } | null,
  message: string,
  statusCode = 500,
): void {
  if (error) {
    throw new ServiceError(message, statusCode, error);
  }
}

export function ensureFound<T>(value: T | null, entityName: string): T {
  if (!value) {
    throw new ServiceError(`${entityName} not found`, 404);
  }

  return value;
}
