import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const availability = [
  { label: 'Available now', value: '22 clinicians' },
  { label: 'In surgery', value: '14 clinicians' },
  { label: 'Off shift', value: '9 clinicians' }
];

export function StaffAvailability() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Staff Availability</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {availability.map((item) => (
          <div key={item.label} className="flex items-center justify-between rounded-lg border border-border p-3">
            <span className="text-sm text-muted-foreground">{item.label}</span>
            <span className="text-sm font-semibold">{item.value}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
