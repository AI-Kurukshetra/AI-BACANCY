import type { AppRole, AuthContext } from '@/types';

import { ServiceError } from './errors';

export function assertAuthenticated(auth?: AuthContext): AuthContext {
  if (!auth) {
    throw new ServiceError('Unauthorized', 401);
  }

  return auth;
}

export function assertRole(auth: AuthContext | undefined, allowed: AppRole[]): void {
  const safeAuth = assertAuthenticated(auth);

  if (!allowed.includes(safeAuth.role)) {
    throw new ServiceError('Forbidden', 403);
  }
}
