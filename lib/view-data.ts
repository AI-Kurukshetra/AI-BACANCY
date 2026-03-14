import type { OperatingRoom, Patient, StaffMember, Surgery } from '@/types';

export const patientsData: Patient[] = [
  {
    id: 'p-1',
    fullName: 'Ava Thompson',
    medicalRecordNumber: 'MRN-1001',
    dateOfBirth: '1988-05-11',
    gender: 'female',
    latestProcedure: 'Laparoscopic cholecystectomy',
    upcomingProcedureAt: new Date(Date.now() + 1000 * 60 * 60 * 4).toISOString()
  },
  {
    id: 'p-2',
    fullName: 'Noah Ramirez',
    medicalRecordNumber: 'MRN-1002',
    dateOfBirth: '1976-09-03',
    gender: 'male',
    latestProcedure: 'Hernia repair'
  },
  {
    id: 'p-3',
    fullName: 'Liam Brooks',
    medicalRecordNumber: 'MRN-1003',
    dateOfBirth: '1991-01-22',
    gender: 'male',
    latestProcedure: 'Knee arthroscopy',
    upcomingProcedureAt: new Date(Date.now() + 1000 * 60 * 60 * 8).toISOString()
  }
];

export const surgeriesData: Surgery[] = [
  {
    id: 's-1',
    patientName: 'Ava Thompson',
    procedure: 'Laparoscopic cholecystectomy',
    surgeonName: 'Dr. Sophia Martinez',
    operatingRoom: 'OR-01',
    scheduledStart: new Date(Date.now() + 1000 * 60 * 60 * 2).toISOString(),
    status: 'scheduled'
  },
  {
    id: 's-2',
    patientName: 'Noah Ramirez',
    procedure: 'Hernia repair',
    surgeonName: 'Dr. Sophia Martinez',
    operatingRoom: 'OR-02',
    scheduledStart: new Date(Date.now() + 1000 * 60 * 45).toISOString(),
    status: 'in_progress'
  },
  {
    id: 's-3',
    patientName: 'Liam Brooks',
    procedure: 'Knee arthroscopy',
    surgeonName: 'Dr. Marcus Lee',
    operatingRoom: 'OR-03',
    scheduledStart: new Date(Date.now() + 1000 * 60 * 60 * 5).toISOString(),
    status: 'scheduled'
  }
];

export const operatingRoomsData: OperatingRoom[] = [
  { id: 'or-1', roomNumber: 'OR-01', status: 'available', equipmentStatus: 'ready' },
  { id: 'or-2', roomNumber: 'OR-02', status: 'occupied', currentCase: 'Hernia repair', equipmentStatus: 'ready' },
  { id: 'or-3', roomNumber: 'OR-03', status: 'maintenance', equipmentStatus: 'in_maintenance' }
];

export const staffData: StaffMember[] = [
  {
    id: 'st-1',
    fullName: 'Dr. Sophia Martinez',
    role: 'surgeon',
    specialization: 'General Surgery',
    credentialStatus: 'verified',
    availability: 'in_surgery'
  },
  {
    id: 'st-2',
    fullName: 'Rachel Owens',
    role: 'nurse',
    specialization: 'Perioperative Nursing',
    credentialStatus: 'verified',
    availability: 'available'
  },
  {
    id: 'st-3',
    fullName: 'Dr. Daniel Ortiz',
    role: 'anesthesiologist',
    specialization: 'Anesthesiology',
    credentialStatus: 'expiring',
    availability: 'available'
  }
];
