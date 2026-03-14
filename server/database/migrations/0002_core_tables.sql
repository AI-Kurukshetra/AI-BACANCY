begin;

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique,
  email citext not null unique,
  role public.app_role not null default 'staff',
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.patients (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  date_of_birth date not null,
  gender public.gender_type not null default 'unknown',
  contact_number text,
  medical_record_number text not null unique,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.staff (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users(id) on delete cascade,
  role public.app_role not null,
  specialization text,
  credentials jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint staff_role_check check (role in ('surgeon', 'nurse', 'staff', 'anesthesiologist', 'coordinator'))
);

create table if not exists public.operating_rooms (
  id uuid primary key default gen_random_uuid(),
  room_number text not null unique,
  status public.operating_room_status not null default 'available',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.surgeries (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id) on delete restrict,
  surgeon_id uuid not null references public.staff(id) on delete restrict,
  operating_room_id uuid not null references public.operating_rooms(id) on delete restrict,
  scheduled_start timestamptz not null,
  scheduled_end timestamptz not null,
  status public.surgery_status not null default 'scheduled',
  notes text,
  created_by uuid references public.users(id) on delete set null,
  updated_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint surgeries_schedule_window_check check (scheduled_end > scheduled_start)
);

create table if not exists public.surgery_checklists (
  id uuid primary key default gen_random_uuid(),
  surgery_id uuid not null references public.surgeries(id) on delete cascade,
  checklist_item text not null,
  completed boolean not null default false,
  completed_by uuid references public.staff(id) on delete set null,
  completed_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint surgery_checklists_completion_consistency check (
    (completed = true and completed_by is not null and completed_at is not null)
    or (completed = false and completed_by is null and completed_at is null)
  )
);

create table if not exists public.consent_forms (
  id uuid primary key default gen_random_uuid(),
  patient_id uuid not null references public.patients(id) on delete cascade,
  surgery_id uuid not null references public.surgeries(id) on delete cascade,
  document_url text not null,
  status public.consent_status not null default 'pending',
  signed_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint consent_patient_surgery_unique unique (patient_id, surgery_id),
  constraint consent_signed_requires_timestamp check (
    (status = 'signed' and signed_at is not null)
    or (status in ('pending', 'revoked'))
  )
);

create table if not exists public.surgery_status_logs (
  id uuid primary key default gen_random_uuid(),
  surgery_id uuid not null references public.surgeries(id) on delete cascade,
  status public.surgery_status not null,
  updated_by uuid references public.users(id) on delete set null,
  timestamp timestamptz not null default timezone('utc', now()),
  created_at timestamptz not null default timezone('utc', now())
);

commit;
