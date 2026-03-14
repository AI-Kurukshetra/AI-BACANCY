import type { SupabaseClient } from '@supabase/supabase-js';

import type { AppRole, Database } from '@/types';
import { BaseCrudService } from '@/services/base-crud.service';
import { assertNoSupabaseError } from '@/utils/errors';

type StaffInsert = Database['public']['Tables']['staff']['Insert'];
type StaffUpdate = Database['public']['Tables']['staff']['Update'];
type StaffRow = Database['public']['Tables']['staff']['Row'];

export class StaffService extends BaseCrudService<StaffRow, StaffInsert, StaffUpdate> {
  constructor(supabase: SupabaseClient<any>) {
    super(supabase, 'staff');
  }

  async listStaff(role?: AppRole) {
    let query = this.supabase.from('staff').select('*').order('created_at', { ascending: false });

    if (role) {
      query = query.eq('role', role);
    }

    const { data, error } = await query;

    assertNoSupabaseError(error, 'Failed to list staff');

    return data ?? [];
  }

  async createStaff(payload: StaffInsert) {
    return this.create(payload);
  }

  async updateStaff(id: string, payload: StaffUpdate) {
    return this.update(id, payload);
  }
}
