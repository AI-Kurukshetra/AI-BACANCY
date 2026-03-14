import type { SupabaseClient } from '@supabase/supabase-js';

import type { Database } from '@/types';
import { BaseCrudService } from '@/services/base-crud.service';
import { assertNoSupabaseError } from '@/utils/errors';

type PatientInsert = Database['public']['Tables']['patients']['Insert'];
type PatientUpdate = Database['public']['Tables']['patients']['Update'];
type PatientRow = Database['public']['Tables']['patients']['Row'];

export class PatientsService extends BaseCrudService<PatientRow, PatientInsert, PatientUpdate> {
  constructor(supabase: SupabaseClient<any>) {
    super(supabase, 'patients');
  }

  async listPatients(search?: string) {
    let query = this.supabase
      .from('patients')
      .select('*')
      .order('created_at', { ascending: false });

    if (search) {
      query = query.or(
        `first_name.ilike.%${search}%,last_name.ilike.%${search}%,medical_record_number.ilike.%${search}%`,
      );
    }

    const { data, error } = await query;

    assertNoSupabaseError(error, 'Failed to list patients');

    return data ?? [];
  }

  async createPatient(payload: PatientInsert) {
    return this.create(payload);
  }

  async updatePatient(id: string, payload: PatientUpdate) {
    return this.update(id, payload);
  }

  async getSurgeryHistory(patientId: string) {
    const { data, error } = await this.supabase
      .from('surgeries')
      .select('*')
      .eq('patient_id', patientId)
      .order('scheduled_start', { ascending: false });

    assertNoSupabaseError(error, 'Failed to fetch patient surgery history');

    return data ?? [];
  }
}
