import type { Database, HandlerContext } from '@/types';

import { ServiceError } from '@/utils/errors';
import { handleApiError, jsonResponse, parseJsonBody } from '@/utils/http';
import { assertRole } from '@/utils/rbac';

import { ConsentFormsService } from './consentForms.service';

type ConsentInsert = Database['public']['Tables']['consent_forms']['Insert'];
type ConsentUpdate = Database['public']['Tables']['consent_forms']['Update'];

export const ConsentFormsHandler = {
  async listBySurgery(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const surgeryId = context.params.surgeryId;
      if (!surgeryId) throw new ServiceError('Missing surgery id', 400);

      const service = new ConsentFormsService(context.supabase);
      const forms = await service.listBySurgery(surgeryId);
      return jsonResponse(forms);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async create(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'nurse', 'staff']);
      const payload = await parseJsonBody<ConsentInsert>(context.request);
      const service = new ConsentFormsService(context.supabase);
      const created = await service.createConsent(payload);
      return jsonResponse(created, 201);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async update(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'nurse', 'staff']);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing consent form id', 400);

      const payload = await parseJsonBody<ConsentUpdate>(context.request);
      const service = new ConsentFormsService(context.supabase);
      const updated = await service.updateConsent(id, payload);
      return jsonResponse(updated);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async sign(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'nurse', 'staff']);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing consent form id', 400);

      const service = new ConsentFormsService(context.supabase);
      const signed = await service.markSigned(id);
      return jsonResponse(signed);
    } catch (error) {
      return handleApiError(error);
    }
  },
};
