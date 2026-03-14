import type { Surgery } from '@/types';

import { apiRequest } from './api-client';

export const surgeriesService = {
  list: async (): Promise<Surgery[]> => {
    const response = await apiRequest<Surgery[]>('/api/surgeries');
    return response;
  }
};
