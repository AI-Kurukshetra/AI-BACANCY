import { AppShell } from '@/components/layout/app-shell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StaffAvailability } from '@/features/staff-management/staff-availability';
import { StaffTable } from '@/features/staff-management/staff-table';
import { staffData } from '@/lib/view-data';

export default function StaffPage() {
  return (
    <AppShell title="Staff Management" subtitle="Profiles, credentials, availability, and assigned responsibilities">
      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Staff Directory</CardTitle>
          </CardHeader>
          <CardContent>
            <StaffTable staff={staffData} />
          </CardContent>
        </Card>

        <StaffAvailability />
      </div>
    </AppShell>
  );
}
