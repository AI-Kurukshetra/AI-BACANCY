import type { Patient } from '@/types';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type PatientProfileCardProps = {
  patient: Patient;
};

export function PatientProfileCard({ patient }: PatientProfileCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Patient Snapshot</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Name</span>
          <span className="font-medium">{patient.fullName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">MRN</span>
          <span>{patient.medicalRecordNumber}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Date of Birth</span>
          <span>{patient.dateOfBirth}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Gender</span>
          <span className="capitalize">{patient.gender}</span>
        </div>
      </CardContent>
    </Card>
  );
}
