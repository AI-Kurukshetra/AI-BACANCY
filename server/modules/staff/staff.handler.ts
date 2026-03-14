import type { AppRole, Database, HandlerContext } from '@/types';

import { ServiceError } from '@/utils/errors';
import { handleApiError, jsonResponse, parseJsonBody } from '@/utils/http';
import { assertRole } from '@/utils/rbac';

import { StaffService } from './staff.service';

type StaffInsert = Database['public']['Tables']['staff']['Insert'];
type StaffUpdate = Database['public']['Tables']['staff']['Update'];

export const StaffHandler = {
  async list(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const role = (new URL(context.request.url).searchParams.get('role') as AppRole | null) ?? undefined;

      const service = new StaffService(context.supabase);
      const records = await service.listStaff(role);
      return jsonResponse(records);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async getById(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing staff id', 400);

      const service = new StaffService(context.supabase);
      const record = await service.getById(id);
      return jsonResponse(record);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async create(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator']);
      const payload = await parseJsonBody<StaffInsert>(context.request);
      const service = new StaffService(context.supabase);
      const created = await service.createStaff(payload);
      return jsonResponse(created, 201);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async update(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator']);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing staff id', 400);

      const payload = await parseJsonBody<StaffUpdate>(context.request);
      const service = new StaffService(context.supabase);
      const updated = await service.updateStaff(id, payload);
      return jsonResponse(updated);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async remove(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin']);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing staff id', 400);

      const service = new StaffService(context.supabase);
      await service.remove(id);
      return jsonResponse({ success: true });
    } catch (error) {
      return handleApiError(error);
    }
  },
};
