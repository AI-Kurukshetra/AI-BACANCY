import { apiRequest } from './api-client';

export type AnalyticsKpi = {
  label: string;
  value: string;
  delta?: string;
};

export type AnalyticsResponse = {
  kpis: AnalyticsKpi[];
};

export const analyticsService = {
  overview: () => apiRequest<AnalyticsResponse>('/api/analytics/overview')
};
