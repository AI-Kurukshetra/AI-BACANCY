import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const timelineItems = [
  { room: 'OR-01', time: '07:00 - 09:30', status: 'Scheduled Procedure' },
  { room: 'OR-02', time: '09:45 - 10:30', status: 'Cleaning & Setup' },
  { room: 'OR-03', time: '11:00 - 15:00', status: 'Long Case Blocked' },
  { room: 'OR-04', time: '13:00 - 14:00', status: 'Maintenance Window' }
];

export function AvailabilityTimeline() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Room Availability Timeline</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {timelineItems.map((item) => (
          <div key={`${item.room}-${item.time}`} className="rounded-lg border border-border bg-muted/40 p-3 text-sm">
            <p className="font-medium">{item.room}</p>
            <p className="text-muted-foreground">{item.time}</p>
            <p>{item.status}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
