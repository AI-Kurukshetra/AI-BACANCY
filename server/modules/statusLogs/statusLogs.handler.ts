import type { Database, HandlerContext } from '@/types';

import { ServiceError } from '@/utils/errors';
import { handleApiError, jsonResponse, parseJsonBody } from '@/utils/http';
import { assertRole } from '@/utils/rbac';

import { StatusLogsService } from './statusLogs.service';

type StatusLogInsert = Database['public']['Tables']['surgery_status_logs']['Insert'];

export const StatusLogsHandler = {
  async listBySurgery(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const surgeryId = context.params.surgeryId;
      if (!surgeryId) throw new ServiceError('Missing surgery id', 400);

      const service = new StatusLogsService(context.supabase);
      const logs = await service.listBySurgery(surgeryId);
      return jsonResponse(logs);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async create(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const payload = await parseJsonBody<StatusLogInsert>(context.request);
      const service = new StatusLogsService(context.supabase);
      const created = await service.createStatusLog(payload);
      return jsonResponse(created, 201);
    } catch (error) {
      return handleApiError(error);
    }
  },
};
