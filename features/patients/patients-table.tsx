import type { Patient } from '@/types';

import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatDateTime } from '@/lib/utils';

type PatientsTableProps = {
  patients: Patient[];
};

export function PatientsTable({ patients }: PatientsTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Patient</TableHead>
          <TableHead>MRN</TableHead>
          <TableHead>Latest Procedure</TableHead>
          <TableHead>Upcoming Procedure</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {patients.map((patient) => (
          <TableRow key={patient.id}>
            <TableCell className="font-medium">{patient.fullName}</TableCell>
            <TableCell>{patient.medicalRecordNumber}</TableCell>
            <TableCell>{patient.latestProcedure ?? 'N/A'}</TableCell>
            <TableCell>
              {patient.upcomingProcedureAt ? (
                <Badge variant="secondary">{formatDateTime(patient.upcomingProcedureAt)}</Badge>
              ) : (
                'No procedure'
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
