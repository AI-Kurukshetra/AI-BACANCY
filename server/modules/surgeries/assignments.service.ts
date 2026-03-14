import type { SupabaseClient } from '@supabase/supabase-js';

import type { Database } from '@/types';
import { BaseCrudService } from '@/services/base-crud.service';
import { assertNoSupabaseError } from '@/utils/errors';

type AssignmentRow = Database['public']['Tables']['surgery_staff_assignments']['Row'];
type AssignmentInsert = Database['public']['Tables']['surgery_staff_assignments']['Insert'];
type AssignmentUpdate = Database['public']['Tables']['surgery_staff_assignments']['Update'];

export class SurgeryAssignmentsService extends BaseCrudService<
  AssignmentRow,
  AssignmentInsert,
  AssignmentUpdate
> {
  constructor(supabase: SupabaseClient<any>) {
    super(supabase, 'surgery_staff_assignments');
  }

  async listBySurgery(surgeryId: string) {
    const { data, error } = await this.supabase
      .from('surgery_staff_assignments')
      .select('*')
      .eq('surgery_id', surgeryId)
      .order('created_at', { ascending: true });

    assertNoSupabaseError(error, 'Failed to list surgery assignments');

    return data ?? [];
  }

  async createAssignment(payload: AssignmentInsert) {
    return this.create(payload);
  }

  async updateAssignment(id: string, payload: AssignmentUpdate) {
    return this.update(id, payload);
  }
}
