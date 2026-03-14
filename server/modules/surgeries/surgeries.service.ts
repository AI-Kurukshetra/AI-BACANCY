import type { SupabaseClient } from '@supabase/supabase-js';

import type { Database, SurgeryStatus } from '@/types';
import { BaseCrudService } from '@/services/base-crud.service';
import { assertNoSupabaseError } from '@/utils/errors';

type SurgeryInsert = Database['public']['Tables']['surgeries']['Insert'];
type SurgeryUpdate = Database['public']['Tables']['surgeries']['Update'];
type SurgeryRow = Database['public']['Tables']['surgeries']['Row'];

export class SurgeriesService extends BaseCrudService<SurgeryRow, SurgeryInsert, SurgeryUpdate> {
  constructor(supabase: SupabaseClient<any>) {
    super(supabase, 'surgeries');
  }

  async listSurgeries(status?: SurgeryStatus) {
    let query = this.supabase.from('surgeries').select('*').order('scheduled_start', { ascending: true });

    if (status) {
      query = query.eq('status', status);
    }

    const { data, error } = await query;

    assertNoSupabaseError(error, 'Failed to list surgeries');

    return data ?? [];
  }

  async createSurgery(payload: SurgeryInsert) {
    return this.create(payload);
  }

  async updateSurgery(id: string, payload: SurgeryUpdate) {
    return this.update(id, payload);
  }

  async cancelSurgery(id: string, updatedBy: string, notes?: string) {
    return this.update(id, {
      status: 'cancelled',
      updated_by: updatedBy,
      notes: notes ?? null,
    });
  }
}
