import { ServiceError } from './errors';

export function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}

export async function parseJsonBody<T>(request: Request): Promise<T> {
  try {
    return (await request.json()) as T;
  } catch {
    throw new ServiceError('Invalid JSON payload', 400);
  }
}

export function handleApiError(error: unknown): Response {
  if (error instanceof ServiceError) {
    return jsonResponse(
      {
        error: error.message,
        details: error.details ?? null,
      },
      error.statusCode,
    );
  }

  return jsonResponse(
    {
      error: 'Internal server error',
    },
    500,
  );
}

export function methodNotAllowed(method: string): Response {
  return jsonResponse({ error: `Method ${method} not allowed` }, 405);
}
