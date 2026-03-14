import type { SupabaseClient } from '@supabase/supabase-js';

import type { Database } from '@/types';
import { BaseCrudService } from '@/services/base-crud.service';
import { assertNoSupabaseError } from '@/utils/errors';

type AvailabilityRow = Database['public']['Tables']['operating_room_availability']['Row'];
type AvailabilityInsert = Database['public']['Tables']['operating_room_availability']['Insert'];
type AvailabilityUpdate = Database['public']['Tables']['operating_room_availability']['Update'];

export class OperatingRoomAvailabilityService extends BaseCrudService<
  AvailabilityRow,
  AvailabilityInsert,
  AvailabilityUpdate
> {
  constructor(supabase: SupabaseClient<any>) {
    super(supabase, 'operating_room_availability');
  }

  async listForRoom(operatingRoomId: string, startIso?: string, endIso?: string) {
    let query = this.supabase
      .from('operating_room_availability')
      .select('*')
      .eq('operating_room_id', operatingRoomId)
      .order('start_time', { ascending: true });

    if (startIso && endIso) {
      query = query.lt('start_time', endIso).gt('end_time', startIso);
    }

    const { data, error } = await query;

    assertNoSupabaseError(error, 'Failed to list operating room availability windows');

    return data ?? [];
  }

  async createWindow(payload: AvailabilityInsert) {
    return this.create(payload);
  }

  async updateWindow(id: string, payload: AvailabilityUpdate) {
    return this.update(id, payload);
  }
}
