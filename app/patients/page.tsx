import { AppShell } from '@/components/layout/app-shell';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PatientProfileCard } from '@/features/patients/patient-profile-card';
import { PatientsTable } from '@/features/patients/patients-table';
import { patientsData } from '@/lib/view-data';

export default function PatientsPage() {
  return (
    <AppShell title="Patient Management" subtitle="Patient records, history, and procedure readiness">
      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Patient List</CardTitle>
          </CardHeader>
          <CardContent>
            <PatientsTable patients={patientsData} />
          </CardContent>
        </Card>

        <PatientProfileCard patient={patientsData[0]} />
      </div>
    </AppShell>
  );
}
