import type { Patient } from '@/types';

import { apiRequest } from './api-client';

export const patientsService = {
  list: async (): Promise<Patient[]> => {
    const response = await apiRequest<Patient[]>('/api/patients');
    return response;
  }
};
