import type { Database, HandlerContext } from '@/types';

import { ServiceError } from '@/utils/errors';
import { handleApiError, jsonResponse, parseJsonBody } from '@/utils/http';
import { assertRole } from '@/utils/rbac';

import { ChecklistsService } from './checklists.service';

type ChecklistInsert = Database['public']['Tables']['surgery_checklists']['Insert'];
type ChecklistUpdate = Database['public']['Tables']['surgery_checklists']['Update'];

interface CompleteChecklistPayload {
  completed_by: string;
}

export const ChecklistsHandler = {
  async listBySurgery(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const surgeryId = context.params.surgeryId;
      if (!surgeryId) throw new ServiceError('Missing surgery id', 400);

      const service = new ChecklistsService(context.supabase);
      const items = await service.listBySurgery(surgeryId);
      return jsonResponse(items);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async create(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const payload = await parseJsonBody<ChecklistInsert>(context.request);
      const service = new ChecklistsService(context.supabase);
      const created = await service.createChecklistItem(payload);
      return jsonResponse(created, 201);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async update(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing checklist id', 400);

      const payload = await parseJsonBody<ChecklistUpdate>(context.request);
      const service = new ChecklistsService(context.supabase);
      const updated = await service.updateChecklistItem(id, payload);
      return jsonResponse(updated);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async complete(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing checklist id', 400);

      const payload = await parseJsonBody<CompleteChecklistPayload>(context.request);
      const service = new ChecklistsService(context.supabase);
      const completed = await service.completeChecklistItem(id, payload.completed_by);
      return jsonResponse(completed);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async remove(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator']);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing checklist id', 400);

      const service = new ChecklistsService(context.supabase);
      await service.remove(id);
      return jsonResponse({ success: true });
    } catch (error) {
      return handleApiError(error);
    }
  },
};
