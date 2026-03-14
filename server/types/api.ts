import type { SupabaseClient } from '@supabase/supabase-js';

import type { AppRole } from './enums';
import type { Database } from './database';

export interface AuthContext {
  userId: string;
  email: string;
  role: AppRole;
}

export interface HandlerContext {
  request: Request;
  params: Record<string, string>;
  auth?: AuthContext;
  supabase: SupabaseClient<any>;
}

export type RouteHandler = (context: HandlerContext) => Promise<Response>;
