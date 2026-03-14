import type { SupabaseClient } from '@supabase/supabase-js';

import type { AppRole, Database } from '@/types';
import { BaseCrudService } from '@/services/base-crud.service';

type UserRow = Database['public']['Tables']['users']['Row'];
type UserInsert = Database['public']['Tables']['users']['Insert'];
type UserUpdate = Database['public']['Tables']['users']['Update'];

interface SignUpInput {
  email: string;
  password: string;
}

interface LoginInput {
  email: string;
  password: string;
}

interface RefreshInput {
  refreshToken: string;
}

export class AuthService extends BaseCrudService<UserRow, UserInsert, UserUpdate> {
  constructor(supabase: SupabaseClient<any>) {
    super(supabase, 'users');
  }

  async getProfileById(userId: string) {
    return this.getById(userId);
  }

  async getProfileByEmail(email: string) {
    const { data, error } = await this.supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (error) {
      throw error;
    }

    return data;
  }

  async listUsers() {
    return this.list();
  }

  async updateRole(userId: string, role: AppRole) {
    return this.update(userId, { role });
  }

  async signUpWithEmail({ email, password }: SignUpInput) {
    const { data, error } = await this.supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      throw error;
    }

    return data;
  }

  async loginWithEmail({ email, password }: LoginInput) {
    const { data, error } = await this.supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw error;
    }

    return data;
  }

  async refresh({ refreshToken }: RefreshInput) {
    const { data, error } = await this.supabase.auth.refreshSession({
      refresh_token: refreshToken,
    });

    if (error) {
      throw error;
    }

    return data;
  }

  async bootstrapCurrentUserProfile(): Promise<string> {
    const { data, error } = await this.supabase.rpc('bootstrap_current_user_profile');

    if (error) {
      throw error;
    }

    return data as string;
  }
}
