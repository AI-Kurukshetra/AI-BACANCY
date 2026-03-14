import type { StaffMember } from '@/types';

import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const credentialVariant: Record<StaffMember['credentialStatus'], 'success' | 'warning' | 'error'> = {
  verified: 'success',
  expiring: 'warning',
  missing: 'error'
};

type StaffTableProps = {
  staff: StaffMember[];
};

export function StaffTable({ staff }: StaffTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Role</TableHead>
          <TableHead>Specialization</TableHead>
          <TableHead>Credentials</TableHead>
          <TableHead>Availability</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {staff.map((member) => (
          <TableRow key={member.id}>
            <TableCell className="font-medium">{member.fullName}</TableCell>
            <TableCell className="capitalize">{member.role}</TableCell>
            <TableCell>{member.specialization ?? 'General'}</TableCell>
            <TableCell>
              <Badge variant={credentialVariant[member.credentialStatus]}>{member.credentialStatus}</Badge>
            </TableCell>
            <TableCell className="capitalize">{member.availability.replace('_', ' ')}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
