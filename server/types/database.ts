import type {
  AppRole,
  AssignmentRole,
  ConsentStatus,
  GenderType,
  OperatingRoomStatus,
  RoomAvailabilityStatus,
  SurgeryStatus,
} from './enums';

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          auth_user_id: string | null;
          email: string;
          role: AppRole;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          auth_user_id?: string | null;
          email: string;
          role?: AppRole;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          auth_user_id?: string | null;
          email?: string;
          role?: AppRole;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      patients: {
        Row: {
          id: string;
          first_name: string;
          last_name: string;
          date_of_birth: string;
          gender: GenderType;
          contact_number: string | null;
          medical_record_number: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          first_name: string;
          last_name: string;
          date_of_birth: string;
          gender?: GenderType;
          contact_number?: string | null;
          medical_record_number: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          first_name?: string;
          last_name?: string;
          date_of_birth?: string;
          gender?: GenderType;
          contact_number?: string | null;
          medical_record_number?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      staff: {
        Row: {
          id: string;
          user_id: string;
          role: AppRole;
          specialization: string | null;
          credentials: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          role: AppRole;
          specialization?: string | null;
          credentials?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          role?: AppRole;
          specialization?: string | null;
          credentials?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      operating_rooms: {
        Row: {
          id: string;
          room_number: string;
          status: OperatingRoomStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          room_number: string;
          status?: OperatingRoomStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          room_number?: string;
          status?: OperatingRoomStatus;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      surgeries: {
        Row: {
          id: string;
          patient_id: string;
          surgeon_id: string;
          operating_room_id: string;
          scheduled_start: string;
          scheduled_end: string;
          status: SurgeryStatus;
          notes: string | null;
          created_by: string | null;
          updated_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          patient_id: string;
          surgeon_id: string;
          operating_room_id: string;
          scheduled_start: string;
          scheduled_end: string;
          status?: SurgeryStatus;
          notes?: string | null;
          created_by?: string | null;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          patient_id?: string;
          surgeon_id?: string;
          operating_room_id?: string;
          scheduled_start?: string;
          scheduled_end?: string;
          status?: SurgeryStatus;
          notes?: string | null;
          created_by?: string | null;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      surgery_checklists: {
        Row: {
          id: string;
          surgery_id: string;
          checklist_item: string;
          completed: boolean;
          completed_by: string | null;
          completed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          surgery_id: string;
          checklist_item: string;
          completed?: boolean;
          completed_by?: string | null;
          completed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          surgery_id?: string;
          checklist_item?: string;
          completed?: boolean;
          completed_by?: string | null;
          completed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      consent_forms: {
        Row: {
          id: string;
          patient_id: string;
          surgery_id: string;
          document_url: string;
          status: ConsentStatus;
          signed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          patient_id: string;
          surgery_id: string;
          document_url: string;
          status?: ConsentStatus;
          signed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          patient_id?: string;
          surgery_id?: string;
          document_url?: string;
          status?: ConsentStatus;
          signed_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      surgery_status_logs: {
        Row: {
          id: string;
          surgery_id: string;
          status: SurgeryStatus;
          updated_by: string | null;
          timestamp: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          surgery_id: string;
          status: SurgeryStatus;
          updated_by?: string | null;
          timestamp?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          surgery_id?: string;
          status?: SurgeryStatus;
          updated_by?: string | null;
          timestamp?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      surgery_staff_assignments: {
        Row: {
          id: string;
          surgery_id: string;
          staff_id: string;
          assignment_role: AssignmentRole;
          is_primary: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          surgery_id: string;
          staff_id: string;
          assignment_role: AssignmentRole;
          is_primary?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          surgery_id?: string;
          staff_id?: string;
          assignment_role?: AssignmentRole;
          is_primary?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      operating_room_availability: {
        Row: {
          id: string;
          operating_room_id: string;
          availability_status: RoomAvailabilityStatus;
          start_time: string;
          end_time: string;
          reason: string | null;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          operating_room_id: string;
          availability_status: RoomAvailabilityStatus;
          start_time: string;
          end_time: string;
          reason?: string | null;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          operating_room_id?: string;
          availability_status?: RoomAvailabilityStatus;
          start_time?: string;
          end_time?: string;
          reason?: string | null;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      dashboard_surgery_counts: {
        Row: {
          status: SurgeryStatus;
          total: number;
        };
      };
      dashboard_active_surgeries: {
        Row: {
          id: string;
          patient_name: string;
          surgeon_role: AppRole;
          room_number: string;
          status: SurgeryStatus;
          scheduled_start: string;
          scheduled_end: string;
        };
      };
      dashboard_operating_room_utilization: {
        Row: {
          operating_room_id: string;
          room_number: string;
          scheduled_cases: number;
          scheduled_minutes: number | null;
        };
      };
    };
    Functions: {
      current_app_user_id: {
        Args: Record<string, never>;
        Returns: string;
      };
      user_has_any_role: {
        Args: {
          allowed_roles: AppRole[];
        };
        Returns: boolean;
      };
      bootstrap_current_user_profile: {
        Args: Record<string, never>;
        Returns: string;
      };
    };
    Enums: {
      app_role: AppRole;
      gender_type: GenderType;
      operating_room_status: OperatingRoomStatus;
      surgery_status: SurgeryStatus;
      consent_status: ConsentStatus;
      assignment_role: AssignmentRole;
      room_availability_status: RoomAvailabilityStatus;
    };
    CompositeTypes: Record<string, never>;
  };
}
