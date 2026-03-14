'use client';

import { useQuery, type UseQueryOptions } from '@tanstack/react-query';

export function useApiQuery<TData>(
  key: string[],
  queryFn: () => Promise<TData>,
  options?: Omit<UseQueryOptions<TData>, 'queryKey' | 'queryFn'>
) {
  return useQuery({
    queryKey: key,
    queryFn,
    ...options
  });
}
