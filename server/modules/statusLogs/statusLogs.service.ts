import type { SupabaseClient } from '@supabase/supabase-js';

import type { Database } from '@/types';
import { BaseCrudService } from '@/services/base-crud.service';
import { assertNoSupabaseError } from '@/utils/errors';

type StatusLogInsert = Database['public']['Tables']['surgery_status_logs']['Insert'];
type StatusLogRow = Database['public']['Tables']['surgery_status_logs']['Row'];
type StatusLogUpdate = Database['public']['Tables']['surgery_status_logs']['Update'];

export class StatusLogsService extends BaseCrudService<StatusLogRow, StatusLogInsert, StatusLogUpdate> {
  constructor(supabase: SupabaseClient<any>) {
    super(supabase, 'surgery_status_logs');
  }

  async listBySurgery(surgeryId: string) {
    const { data, error } = await this.supabase
      .from('surgery_status_logs')
      .select('*')
      .eq('surgery_id', surgeryId)
      .order('timestamp', { ascending: false });

    assertNoSupabaseError(error, 'Failed to list surgery status logs');

    return data ?? [];
  }

  async createStatusLog(payload: StatusLogInsert) {
    return this.create(payload);
  }
}
