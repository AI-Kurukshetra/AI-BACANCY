import type { Database, HandlerContext, SurgeryStatus } from '@/types';

import { ServiceError } from '@/utils/errors';
import { handleApiError, jsonResponse, parseJsonBody } from '@/utils/http';
import { assertAuthenticated, assertRole } from '@/utils/rbac';

import { SurgeriesService } from './surgeries.service';

type SurgeryInsert = Database['public']['Tables']['surgeries']['Insert'];
type SurgeryUpdate = Database['public']['Tables']['surgeries']['Update'];

interface CancelSurgeryPayload {
  notes?: string;
}

export const SurgeriesHandler = {
  async list(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const status = (new URL(context.request.url).searchParams.get('status') as SurgeryStatus | null) ?? undefined;

      const service = new SurgeriesService(context.supabase);
      const surgeries = await service.listSurgeries(status);
      return jsonResponse(surgeries);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async getById(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing surgery id', 400);

      const service = new SurgeriesService(context.supabase);
      const surgery = await service.getById(id);
      return jsonResponse(surgery);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async create(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'nurse', 'staff']);
      const auth = assertAuthenticated(context.auth);
      const payload = await parseJsonBody<SurgeryInsert>(context.request);
      const service = new SurgeriesService(context.supabase);

      const created = await service.createSurgery({
        ...payload,
        created_by: auth.userId,
        updated_by: auth.userId,
      });

      return jsonResponse(created, 201);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async update(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'nurse', 'staff']);
      const auth = assertAuthenticated(context.auth);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing surgery id', 400);

      const payload = await parseJsonBody<SurgeryUpdate>(context.request);
      const service = new SurgeriesService(context.supabase);
      const updated = await service.updateSurgery(id, {
        ...payload,
        updated_by: auth.userId,
      });

      return jsonResponse(updated);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async cancel(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'nurse', 'staff']);
      const auth = assertAuthenticated(context.auth);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing surgery id', 400);

      const payload = await parseJsonBody<CancelSurgeryPayload>(context.request);
      const service = new SurgeriesService(context.supabase);
      const cancelled = await service.cancelSurgery(id, auth.userId, payload.notes);
      return jsonResponse(cancelled);
    } catch (error) {
      return handleApiError(error);
    }
  },
};
