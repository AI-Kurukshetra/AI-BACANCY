import type { OperatingRoom, Patient, StaffMember, Surgery } from './domain';

export type DashboardSummary = {
  todaysSurgeries: number;
  inProgressSurgeries: number;
  delayedCases: number;
  availableRooms: number;
  staffedRooms: number;
};

export type DashboardPayload = {
  summary: DashboardSummary;
  upcomingSurgeries: Surgery[];
  roomStatuses: OperatingRoom[];
  alerts: { id: string; message: string; level: 'warning' | 'error' | 'info' }[];
};

export type ApiResponse<T> = {
  data: T;
  error?: string;
};

export type PlatformData = {
  patients: Patient[];
  surgeries: Surgery[];
  operatingRooms: OperatingRoom[];
  staff: StaffMember[];
};
