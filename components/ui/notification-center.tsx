'use client';

import { AnimatePresence, motion } from 'framer-motion';

import { useNotifications } from '@/hooks/use-notifications';
import { cn } from '@/lib/utils';

const kindStyles = {
  success: 'border-success/50 bg-success/10',
  warning: 'border-warning/50 bg-warning/10',
  error: 'border-destructive/50 bg-destructive/10',
  info: 'border-secondary/40 bg-secondary/10'
};

export function NotificationCenter() {
  const { items, remove } = useNotifications();

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[100] flex w-[340px] flex-col gap-3">
      <AnimatePresence>
        {items.map((item) => (
          <motion.button
            key={item.id}
            onClick={() => remove(item.id)}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className={cn(
              'pointer-events-auto rounded-lg border px-4 py-3 text-left transition hover:opacity-90',
              kindStyles[item.kind]
            )}
          >
            <p className="text-sm font-semibold truncate" title={item.title}>
              {item.title}
            </p>
            {item.description ? (
              <p className="text-xs text-muted-foreground truncate" title={item.description}>
                {item.description}
              </p>
            ) : null}
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}
