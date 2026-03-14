import type { HandlerContext } from '@/types';

import { handleApiError, jsonResponse } from '@/utils/http';
import { assertRole } from '@/utils/rbac';

import { AnalyticsService } from './analytics.service';

export const AnalyticsHandler = {
  async overview(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const service = new AnalyticsService(context.supabase);
      const overview = await service.getOverview();
      return jsonResponse(overview);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async activeSurgeries(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const service = new AnalyticsService(context.supabase);
      const active = await service.getActiveSurgeries();
      return jsonResponse(active);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async operatingRoomUtilization(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const service = new AnalyticsService(context.supabase);
      const utilization = await service.getOperatingRoomUtilization();
      return jsonResponse(utilization);
    } catch (error) {
      return handleApiError(error);
    }
  },
};
