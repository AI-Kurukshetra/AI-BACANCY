import type { SupabaseClient } from '@supabase/supabase-js';

import { assertNoSupabaseError, ensureFound } from '@/utils/errors';

export abstract class BaseCrudService<
  TRow extends { id: string },
  TInsert extends Record<string, unknown>,
  TUpdate extends Record<string, unknown>,
> {
  protected constructor(
    protected readonly supabase: SupabaseClient<any>,
    private readonly tableName: string,
  ) {}

  async list(): Promise<TRow[]> {
    const { data, error } = await this.supabase
      .from(this.tableName)
      .select('*')
      .order('created_at', { ascending: false });

    assertNoSupabaseError(error, `Failed to list ${this.tableName}`);

    return (data ?? []) as TRow[];
  }

  async getById(id: string): Promise<TRow> {
    const { data, error } = await this.supabase
      .from(this.tableName)
      .select('*')
      .eq('id', id)
      .maybeSingle();

    assertNoSupabaseError(error, `Failed to load ${this.tableName} record`);

    return ensureFound(data as TRow | null, this.tableName);
  }

  async create(payload: TInsert): Promise<TRow> {
    const { data, error } = await this.supabase
      .from(this.tableName)
      .insert(payload)
      .select('*')
      .single();

    assertNoSupabaseError(error, `Failed to create ${this.tableName} record`);

    return data as TRow;
  }

  async update(id: string, payload: TUpdate): Promise<TRow> {
    const { data, error } = await this.supabase
      .from(this.tableName)
      .update(payload)
      .eq('id', id)
      .select('*')
      .maybeSingle();

    assertNoSupabaseError(error, `Failed to update ${this.tableName} record`);

    return ensureFound(data as TRow | null, this.tableName);
  }

  async remove(id: string): Promise<void> {
    const { error } = await this.supabase.from(this.tableName).delete().eq('id', id);

    assertNoSupabaseError(error, `Failed to delete ${this.tableName} record`);
  }
}
