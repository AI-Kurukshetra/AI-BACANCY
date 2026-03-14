import type { OperatingRoom } from '@/types';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const statusVariant: Record<OperatingRoom['status'], 'success' | 'warning' | 'error'> = {
  available: 'success',
  occupied: 'warning',
  maintenance: 'error'
};

type OperatingRoomGridProps = {
  rooms: OperatingRoom[];
};

export function OperatingRoomGrid({ rooms }: OperatingRoomGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {rooms.map((room) => (
        <Card key={room.id}>
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-base">
              {room.roomNumber}
              <Badge variant={statusVariant[room.status]}>{room.status}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Current Surgery</span>
              <span>{room.currentCase ?? 'None'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Equipment</span>
              <span className="capitalize">{room.equipmentStatus.replace('_', ' ')}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
