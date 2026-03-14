import type { SupabaseClient } from '@supabase/supabase-js';

import type { AuthContext, Database, HandlerContext } from '@/types';
import { ServiceError } from '@/utils/errors';

export async function resolveAuthContext(
  request: Request,
  supabase: SupabaseClient<any>,
): Promise<AuthContext> {
  const authHeader = request.headers.get('authorization');

  if (!authHeader?.startsWith('Bearer ')) {
    throw new ServiceError('Missing Bearer token', 401);
  }

  const token = authHeader.replace('Bearer ', '').trim();
  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data.user) {
    throw new ServiceError('Invalid auth token', 401, error);
  }

  const { data: profile, error: profileError } = await supabase
    .from('users')
    .select('id, email, role, is_active')
    .or(`auth_user_id.eq.${data.user.id},id.eq.${data.user.id}`)
    .maybeSingle();

  if (profileError || !profile) {
    throw new ServiceError('User profile not found', 403, profileError);
  }

  if (!profile.is_active) {
    throw new ServiceError('User is inactive', 403);
  }

  return {
    userId: profile.id,
    email: profile.email,
    role: profile.role,
  };
}

export async function createHandlerContext(
  request: Request,
  supabase: SupabaseClient<any>,
  params: Record<string, string> = {},
  options: {
    requireAuth?: boolean;
  } = {},
): Promise<HandlerContext> {
  const requireAuth = options.requireAuth ?? true;
  let auth: AuthContext | undefined;

  if (requireAuth) {
    auth = await resolveAuthContext(request, supabase);
  } else {
    try {
      auth = await resolveAuthContext(request, supabase);
    } catch {
      auth = undefined;
    }
  }

  return {
    request,
    params,
    auth,
    supabase,
  };
}
