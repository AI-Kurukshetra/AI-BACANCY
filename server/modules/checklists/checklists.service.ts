import type { SupabaseClient } from '@supabase/supabase-js';

import type { Database } from '@/types';
import { BaseCrudService } from '@/services/base-crud.service';
import { assertNoSupabaseError } from '@/utils/errors';

type ChecklistInsert = Database['public']['Tables']['surgery_checklists']['Insert'];
type ChecklistUpdate = Database['public']['Tables']['surgery_checklists']['Update'];
type ChecklistRow = Database['public']['Tables']['surgery_checklists']['Row'];

export class ChecklistsService extends BaseCrudService<
  ChecklistRow,
  ChecklistInsert,
  ChecklistUpdate
> {
  constructor(supabase: SupabaseClient<any>) {
    super(supabase, 'surgery_checklists');
  }

  async listBySurgery(surgeryId: string) {
    const { data, error } = await this.supabase
      .from('surgery_checklists')
      .select('*')
      .eq('surgery_id', surgeryId)
      .order('created_at', { ascending: true });

    assertNoSupabaseError(error, 'Failed to list checklist items');

    return data ?? [];
  }

  async createChecklistItem(payload: ChecklistInsert) {
    return this.create(payload);
  }

  async updateChecklistItem(id: string, payload: ChecklistUpdate) {
    return this.update(id, payload);
  }

  async completeChecklistItem(id: string, staffId: string) {
    return this.update(id, {
      completed: true,
      completed_by: staffId,
      completed_at: new Date().toISOString(),
    });
  }
}
