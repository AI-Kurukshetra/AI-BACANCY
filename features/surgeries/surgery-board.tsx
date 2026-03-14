import type { Surgery } from '@/types';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDateTime } from '@/lib/utils';

const statusVariant: Record<Surgery['status'], 'secondary' | 'warning' | 'success' | 'error' | 'default'> = {
  scheduled: 'secondary',
  preparing: 'default',
  in_progress: 'warning',
  completed: 'success',
  cancelled: 'error',
  delayed: 'error'
};

type SurgeryBoardProps = {
  surgeries: Surgery[];
};

export function SurgeryBoard({ surgeries }: SurgeryBoardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Surgery Status Board</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {surgeries.map((surgery) => (
          <div key={surgery.id} className="rounded-lg border border-border bg-white p-4">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-semibold">{surgery.procedure}</p>
                <p className="text-xs text-muted-foreground">
                  {surgery.patientName} · {surgery.surgeonName} · {surgery.operatingRoom}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={statusVariant[surgery.status]}>{surgery.status.replace('_', ' ')}</Badge>
                <span className="text-xs text-muted-foreground">{formatDateTime(surgery.scheduledStart)}</span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
