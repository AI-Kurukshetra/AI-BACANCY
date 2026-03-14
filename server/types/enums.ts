export type AppRole =
  | 'admin'
  | 'surgeon'
  | 'nurse'
  | 'staff'
  | 'anesthesiologist'
  | 'coordinator';

export type GenderType = 'male' | 'female' | 'other' | 'unknown';

export type OperatingRoomStatus = 'available' | 'occupied' | 'maintenance';

export type SurgeryStatus =
  | 'scheduled'
  | 'preparing'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export type ConsentStatus = 'pending' | 'signed' | 'revoked';

export type AssignmentRole =
  | 'primary_surgeon'
  | 'assistant_surgeon'
  | 'nurse'
  | 'anesthesiologist'
  | 'technician';

export type RoomAvailabilityStatus = 'available' | 'blocked' | 'maintenance';
