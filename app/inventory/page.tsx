import { AppShell } from '@/components/layout/app-shell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const inventoryItems = [
  { name: 'Suture Kits', available: 128, threshold: 80 },
  { name: 'Laparoscopic Instruments', available: 32, threshold: 20 },
  { name: 'Sterile Drapes', available: 205, threshold: 150 },
  { name: 'Anesthesia Sets', available: 54, threshold: 40 }
];

export default function InventoryPage() {
  return (
    <AppShell title="Inventory" subtitle="Instrument and supply visibility for surgical readiness">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Critical Inventory Levels</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {inventoryItems.map((item) => (
            <div key={item.name} className="flex items-center justify-between rounded-lg border border-border p-3 text-sm">
              <span>{item.name}</span>
              <span>
                {item.available} available / threshold {item.threshold}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
    </AppShell>
  );
}
