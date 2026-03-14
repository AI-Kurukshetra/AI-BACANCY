import type { Database, HandlerContext } from '@/types';

import { ServiceError } from '@/utils/errors';
import { handleApiError, jsonResponse, parseJsonBody } from '@/utils/http';
import { assertRole } from '@/utils/rbac';

import { SurgeryAssignmentsService } from './assignments.service';

type AssignmentInsert = Database['public']['Tables']['surgery_staff_assignments']['Insert'];
type AssignmentUpdate = Database['public']['Tables']['surgery_staff_assignments']['Update'];

export const SurgeryAssignmentsHandler = {
  async listBySurgery(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const surgeryId = context.params.surgeryId;
      if (!surgeryId) throw new ServiceError('Missing surgery id', 400);

      const service = new SurgeryAssignmentsService(context.supabase);
      const assignments = await service.listBySurgery(surgeryId);
      return jsonResponse(assignments);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async create(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'nurse', 'staff']);
      const surgeryId = context.params.surgeryId;
      if (!surgeryId) throw new ServiceError('Missing surgery id', 400);

      const payload = await parseJsonBody<Omit<AssignmentInsert, 'surgery_id'>>(context.request);
      const service = new SurgeryAssignmentsService(context.supabase);
      const created = await service.createAssignment({
        ...payload,
        surgery_id: surgeryId,
      } as AssignmentInsert);

      return jsonResponse(created, 201);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async update(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'nurse', 'staff']);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing assignment id', 400);

      const payload = await parseJsonBody<AssignmentUpdate>(context.request);
      const service = new SurgeryAssignmentsService(context.supabase);
      const updated = await service.updateAssignment(id, payload);

      return jsonResponse(updated);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async remove(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator']);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing assignment id', 400);

      const service = new SurgeryAssignmentsService(context.supabase);
      await service.remove(id);

      return jsonResponse({ success: true });
    } catch (error) {
      return handleApiError(error);
    }
  },
};
