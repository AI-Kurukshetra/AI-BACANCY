import type {
  AppRole,
  AssignmentRole,
  ConsentStatus,
  GenderType,
  OperatingRoomStatus,
  RoomAvailabilityStatus,
  SurgeryStatus,
} from './enums';

export interface BaseModel {
  id: string;
  created_at: string;
  updated_at?: string;
}

export interface User extends BaseModel {
  auth_user_id: string | null;
  email: string;
  role: AppRole;
  is_active: boolean;
}

export interface Patient extends BaseModel {
  first_name: string;
  last_name: string;
  date_of_birth: string;
  gender: GenderType;
  contact_number: string | null;
  medical_record_number: string;
}

export interface Staff extends BaseModel {
  user_id: string;
  role: AppRole;
  specialization: string | null;
  credentials: Record<string, unknown>;
}

export interface OperatingRoom extends BaseModel {
  room_number: string;
  status: OperatingRoomStatus;
}

export interface Surgery extends BaseModel {
  patient_id: string;
  surgeon_id: string;
  operating_room_id: string;
  scheduled_start: string;
  scheduled_end: string;
  status: SurgeryStatus;
  notes: string | null;
  created_by: string | null;
  updated_by: string | null;
}

export interface SurgeryChecklist extends BaseModel {
  surgery_id: string;
  checklist_item: string;
  completed: boolean;
  completed_by: string | null;
  completed_at: string | null;
}

export interface ConsentForm extends BaseModel {
  patient_id: string;
  surgery_id: string;
  document_url: string;
  status: ConsentStatus;
  signed_at: string | null;
}

export interface SurgeryStatusLog {
  id: string;
  surgery_id: string;
  status: SurgeryStatus;
  updated_by: string | null;
  timestamp: string;
  created_at: string;
}

export interface SurgeryStaffAssignment extends BaseModel {
  surgery_id: string;
  staff_id: string;
  assignment_role: AssignmentRole;
  is_primary: boolean;
}

export interface OperatingRoomAvailability extends BaseModel {
  operating_room_id: string;
  availability_status: RoomAvailabilityStatus;
  start_time: string;
  end_time: string;
  reason: string | null;
  created_by: string | null;
}
