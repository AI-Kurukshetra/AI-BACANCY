import type { DashboardPayload } from '@/types';

import { apiRequest } from './api-client';

export const dashboardService = {
  getDashboard: () => apiRequest<DashboardPayload>('/api/dashboard')
};
