'use client';

import { useNotificationStore } from '@/store/notification-store';

export function useNotifications() {
  const { items, push, remove } = useNotificationStore();

  return {
    items,
    notifySuccess: (title: string, description?: string) =>
      push({ title, description, kind: 'success', durationMs: 3500 }),
    notifyWarning: (title: string, description?: string) =>
      push({ title, description, kind: 'warning', durationMs: 5000 }),
    notifyError: (title: string, description?: string) =>
      push({ title, description, kind: 'error', durationMs: 6500 }),
    notifyInfo: (title: string, description?: string) =>
      push({ title, description, kind: 'info', durationMs: 4000 }),
    remove
  };
}
