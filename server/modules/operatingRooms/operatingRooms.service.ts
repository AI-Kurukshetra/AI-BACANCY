import type { SupabaseClient } from '@supabase/supabase-js';

import type { Database } from '@/types';
import { BaseCrudService } from '@/services/base-crud.service';
import { assertNoSupabaseError } from '@/utils/errors';

type OperatingRoomInsert = Database['public']['Tables']['operating_rooms']['Insert'];
type OperatingRoomUpdate = Database['public']['Tables']['operating_rooms']['Update'];
type OperatingRoomRow = Database['public']['Tables']['operating_rooms']['Row'];

export class OperatingRoomsService extends BaseCrudService<
  OperatingRoomRow,
  OperatingRoomInsert,
  OperatingRoomUpdate
> {
  constructor(supabase: SupabaseClient<any>) {
    super(supabase, 'operating_rooms');
  }

  async createOperatingRoom(payload: OperatingRoomInsert) {
    return this.create(payload);
  }

  async updateOperatingRoom(id: string, payload: OperatingRoomUpdate) {
    return this.update(id, payload);
  }

  async listAvailableRooms(startIso: string, endIso: string) {
    const { data: activeSurgeries, error: surgeriesError } = await this.supabase
      .from('surgeries')
      .select('operating_room_id')
      .in('status', ['scheduled', 'preparing', 'in_progress'])
      .lt('scheduled_start', endIso)
      .gt('scheduled_end', startIso);

    assertNoSupabaseError(surgeriesError, 'Failed to fetch room allocations');

    const busyRoomIds = new Set((activeSurgeries ?? []).map((row) => row.operating_room_id));

    const { data: blockedWindows, error: blockedError } = await this.supabase
      .from('operating_room_availability')
      .select('operating_room_id')
      .in('availability_status', ['blocked', 'maintenance'])
      .lt('start_time', endIso)
      .gt('end_time', startIso);

    assertNoSupabaseError(blockedError, 'Failed to fetch room availability blocks');

    const blockedRoomIds = new Set((blockedWindows ?? []).map((row) => row.operating_room_id));

    const { data: rooms, error: roomsError } = await this.supabase
      .from('operating_rooms')
      .select('*')
      .eq('status', 'available')
      .order('room_number', { ascending: true });

    assertNoSupabaseError(roomsError, 'Failed to fetch operating rooms');

    return (rooms ?? []).filter((room) => !busyRoomIds.has(room.id) && !blockedRoomIds.has(room.id));
  }
}
