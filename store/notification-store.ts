import { create } from 'zustand';

export type NotificationKind = 'success' | 'warning' | 'error' | 'info';

export type NotificationItem = {
  id: string;
  title: string;
  description?: string;
  kind: NotificationKind;
  durationMs?: number;
};

type NotificationStore = {
  items: NotificationItem[];
  push: (item: Omit<NotificationItem, 'id'>) => void;
  remove: (id: string) => void;
};

export const useNotificationStore = create<NotificationStore>((set, get) => ({
  items: [],
  push: (item) => {
    const id = crypto.randomUUID();
    const durationMs = item.durationMs ?? 4500;

    set((state) => ({
      items: [...state.items, { id, ...item }]
    }));

    if (durationMs > 0) {
      setTimeout(() => {
        get().remove(id);
      }, durationMs);
    }
  },
  remove: (id) =>
    set((state) => ({
      items: state.items.filter((entry) => entry.id !== id)
    }))
}));
