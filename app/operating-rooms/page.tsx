import { AppShell } from '@/components/layout/app-shell';
import { AvailabilityTimeline } from '@/features/or-management/availability-timeline';
import { OperatingRoomGrid } from '@/features/or-management/operating-room-grid';
import { operatingRoomsData } from '@/lib/view-data';

export default function OperatingRoomsPage() {
  return (
    <AppShell title="Operating Room Management" subtitle="Room availability, active procedures, and equipment readiness">
      <div className="space-y-4">
        <OperatingRoomGrid rooms={operatingRoomsData} />
        <AvailabilityTimeline />
      </div>
    </AppShell>
  );
}
