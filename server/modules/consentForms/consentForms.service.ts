import type { SupabaseClient } from '@supabase/supabase-js';

import type { Database } from '@/types';
import { BaseCrudService } from '@/services/base-crud.service';
import { assertNoSupabaseError } from '@/utils/errors';

type ConsentInsert = Database['public']['Tables']['consent_forms']['Insert'];
type ConsentUpdate = Database['public']['Tables']['consent_forms']['Update'];
type ConsentRow = Database['public']['Tables']['consent_forms']['Row'];

export class ConsentFormsService extends BaseCrudService<ConsentRow, ConsentInsert, ConsentUpdate> {
  constructor(supabase: SupabaseClient<any>) {
    super(supabase, 'consent_forms');
  }

  async listBySurgery(surgeryId: string) {
    const { data, error } = await this.supabase
      .from('consent_forms')
      .select('*')
      .eq('surgery_id', surgeryId)
      .order('created_at', { ascending: false });

    assertNoSupabaseError(error, 'Failed to list consent forms');

    return data ?? [];
  }

  async createConsent(payload: ConsentInsert) {
    return this.create(payload);
  }

  async updateConsent(id: string, payload: ConsentUpdate) {
    return this.update(id, payload);
  }

  async markSigned(id: string) {
    return this.update(id, {
      status: 'signed',
      signed_at: new Date().toISOString(),
    });
  }
}
