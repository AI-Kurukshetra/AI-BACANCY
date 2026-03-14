export type SurgeryStatus = 'scheduled' | 'preparing' | 'in_progress' | 'completed' | 'cancelled' | 'delayed';

export type OperatingRoomStatus = 'available' | 'occupied' | 'maintenance';

export type StaffRole = 'surgeon' | 'nurse' | 'anesthesiologist' | 'coordinator' | 'admin';

export type Patient = {
  id: string;
  fullName: string;
  medicalRecordNumber: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other' | 'unknown';
  latestProcedure?: string;
  upcomingProcedureAt?: string;
};

export type Surgery = {
  id: string;
  patientName: string;
  procedure: string;
  surgeonName: string;
  operatingRoom: string;
  scheduledStart: string;
  status: SurgeryStatus;
};

export type OperatingRoom = {
  id: string;
  roomNumber: string;
  status: OperatingRoomStatus;
  currentCase?: string;
  equipmentStatus: 'ready' | 'needs_attention' | 'in_maintenance';
};

export type StaffMember = {
  id: string;
  fullName: string;
  role: StaffRole;
  specialization?: string;
  credentialStatus: 'verified' | 'expiring' | 'missing';
  availability: 'available' | 'in_surgery' | 'off_shift';
};
