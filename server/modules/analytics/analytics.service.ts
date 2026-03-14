import type { SupabaseClient } from '@supabase/supabase-js';

import type { Database } from '@/types';
import { assertNoSupabaseError } from '@/utils/errors';

export class AnalyticsService {
  constructor(private readonly supabase: SupabaseClient<any>) {}

  async getOverview() {
    const { data, error } = await this.supabase.from('dashboard_surgery_counts').select('*');

    assertNoSupabaseError(error, 'Failed to load surgery counts');

    return data ?? [];
  }

  async getActiveSurgeries() {
    const { data, error } = await this.supabase
      .from('dashboard_active_surgeries')
      .select('*')
      .order('scheduled_start', { ascending: true });

    assertNoSupabaseError(error, 'Failed to load active surgeries');

    return data ?? [];
  }

  async getOperatingRoomUtilization() {
    const { data, error } = await this.supabase
      .from('dashboard_operating_room_utilization')
      .select('*')
      .order('room_number', { ascending: true });

    assertNoSupabaseError(error, 'Failed to load operating room utilization');

    return data ?? [];
  }
}
