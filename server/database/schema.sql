-- SurgiFlow MVP canonical schema (self-contained)

begin;

create extension if not exists pgcrypto;
create extension if not exists btree_gist;
create extension if not exists citext;

create type public.app_role as enum (
  'admin',
  'surgeon',
  'nurse',
  'staff',
  'anesthesiologist',
  'coordinator'
);

create type public.gender_type as enum ('male', 'female', 'other', 'unknown');

create type public.operating_room_status as enum (
  'available',
  'occupied',
  'maintenance'
);

create type public.surgery_status as enum (
  'scheduled',
  'preparing',
  'in_progress',
  'completed',
  'cancelled'
);

create type public.consent_status as enum ('pending', 'signed', 'revoked');

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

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

create index if not exists idx_users_role on public.users(role);
create index if not exists idx_users_auth_user_id on public.users(auth_user_id);

create index if not exists idx_patients_mrn on public.patients(medical_record_number);
create index if not exists idx_patients_name_dob on public.patients(last_name, first_name, date_of_birth);
create index if not exists idx_patients_created_at on public.patients(created_at desc);

create index if not exists idx_staff_user_id on public.staff(user_id);
create index if not exists idx_staff_role on public.staff(role);

create index if not exists idx_operating_rooms_status on public.operating_rooms(status);

create index if not exists idx_surgeries_patient_id on public.surgeries(patient_id);
create index if not exists idx_surgeries_surgeon_id on public.surgeries(surgeon_id);
create index if not exists idx_surgeries_operating_room_id on public.surgeries(operating_room_id);
create index if not exists idx_surgeries_status on public.surgeries(status);
create index if not exists idx_surgeries_schedule on public.surgeries(scheduled_start, scheduled_end);
create index if not exists idx_surgeries_status_start on public.surgeries(status, scheduled_start);
create index if not exists idx_surgeries_active on public.surgeries(scheduled_start)
  where status in ('scheduled', 'preparing', 'in_progress');

create index if not exists idx_surgery_checklists_surgery_id on public.surgery_checklists(surgery_id);
create index if not exists idx_surgery_checklists_completed on public.surgery_checklists(completed);

create index if not exists idx_consent_forms_surgery_id on public.consent_forms(surgery_id);
create index if not exists idx_consent_forms_patient_id on public.consent_forms(patient_id);
create index if not exists idx_consent_forms_status on public.consent_forms(status);

create index if not exists idx_surgery_status_logs_surgery_id on public.surgery_status_logs(surgery_id);
create index if not exists idx_surgery_status_logs_timestamp_desc on public.surgery_status_logs("timestamp" desc);

alter table public.surgeries
  add constraint surgeries_room_time_no_overlap
  exclude using gist (
    operating_room_id with =,
    tstzrange(scheduled_start, scheduled_end, '[)') with &&
  )
  where (status in ('scheduled', 'preparing', 'in_progress'));

alter table public.surgeries
  add constraint surgeries_surgeon_time_no_overlap
  exclude using gist (
    surgeon_id with =,
    tstzrange(scheduled_start, scheduled_end, '[)') with &&
  )
  where (status in ('scheduled', 'preparing', 'in_progress'));

create trigger trg_users_updated_at
before update on public.users
for each row execute procedure public.set_updated_at();

create trigger trg_patients_updated_at
before update on public.patients
for each row execute procedure public.set_updated_at();

create trigger trg_staff_updated_at
before update on public.staff
for each row execute procedure public.set_updated_at();

create trigger trg_operating_rooms_updated_at
before update on public.operating_rooms
for each row execute procedure public.set_updated_at();

create trigger trg_surgeries_updated_at
before update on public.surgeries
for each row execute procedure public.set_updated_at();

create trigger trg_surgery_checklists_updated_at
before update on public.surgery_checklists
for each row execute procedure public.set_updated_at();

create trigger trg_consent_forms_updated_at
before update on public.consent_forms
for each row execute procedure public.set_updated_at();

create or replace function public.log_surgery_status_change()
returns trigger
language plpgsql
as $$
begin
  if tg_op = 'INSERT' then
    insert into public.surgery_status_logs (surgery_id, status, updated_by, "timestamp")
    values (new.id, new.status, coalesce(new.created_by, new.updated_by), timezone('utc', now()));
    return new;
  end if;

  if tg_op = 'UPDATE' and new.status is distinct from old.status then
    insert into public.surgery_status_logs (surgery_id, status, updated_by, "timestamp")
    values (new.id, new.status, coalesce(new.updated_by, old.updated_by, new.created_by), timezone('utc', now()));
  end if;

  return new;
end;
$$;

create trigger trg_log_surgery_status_change
after insert or update on public.surgeries
for each row execute procedure public.log_surgery_status_change();

create or replace view public.dashboard_surgery_counts as
select
  status,
  count(*)::bigint as total
from public.surgeries
group by status;

create or replace view public.dashboard_active_surgeries as
select
  s.id,
  p.first_name || ' ' || p.last_name as patient_name,
  st.role as surgeon_role,
  oroom.room_number,
  s.status,
  s.scheduled_start,
  s.scheduled_end
from public.surgeries s
join public.patients p on p.id = s.patient_id
join public.staff st on st.id = s.surgeon_id
join public.operating_rooms oroom on oroom.id = s.operating_room_id
where s.status in ('preparing', 'in_progress')
order by s.scheduled_start;

create or replace view public.dashboard_operating_room_utilization as
select
  oroom.id as operating_room_id,
  oroom.room_number,
  count(s.id)::bigint as scheduled_cases,
  sum(extract(epoch from (s.scheduled_end - s.scheduled_start)) / 60)::numeric(10,2) as scheduled_minutes
from public.operating_rooms oroom
left join public.surgeries s
  on s.operating_room_id = oroom.id
 and s.status <> 'cancelled'
group by oroom.id, oroom.room_number
order by oroom.room_number;

create or replace function public.current_app_user_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select u.id
  from public.users u
  where u.auth_user_id = auth.uid()
     or u.id = auth.uid()
  limit 1;
$$;

create or replace function public.user_has_any_role(allowed_roles public.app_role[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.users u
    where u.id = public.current_app_user_id()
      and u.role = any (allowed_roles)
      and u.is_active = true
  );
$$;

alter table public.users enable row level security;
alter table public.patients enable row level security;
alter table public.staff enable row level security;
alter table public.operating_rooms enable row level security;
alter table public.surgeries enable row level security;
alter table public.surgery_checklists enable row level security;
alter table public.consent_forms enable row level security;
alter table public.surgery_status_logs enable row level security;

create policy users_select_self_or_admin
on public.users
for select
using (
  public.user_has_any_role(array['admin']::public.app_role[])
  or id = public.current_app_user_id()
);

create policy users_insert_self_or_admin
on public.users
for insert
with check (
  public.user_has_any_role(array['admin']::public.app_role[])
  or id = public.current_app_user_id()
);

create policy users_update_self_or_admin
on public.users
for update
using (
  public.user_has_any_role(array['admin']::public.app_role[])
  or id = public.current_app_user_id()
)
with check (
  public.user_has_any_role(array['admin']::public.app_role[])
  or id = public.current_app_user_id()
);

create policy users_delete_admin_only
on public.users
for delete
using (public.user_has_any_role(array['admin']::public.app_role[]));

create policy patients_read_clinical_roles
on public.patients
for select
using (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

create policy patients_write_operations_roles
on public.patients
for all
using (public.user_has_any_role(array['admin', 'coordinator', 'nurse', 'staff']::public.app_role[]))
with check (public.user_has_any_role(array['admin', 'coordinator', 'nurse', 'staff']::public.app_role[]));

create policy staff_read_clinical_roles
on public.staff
for select
using (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

create policy staff_write_admin_coordinator
on public.staff
for all
using (public.user_has_any_role(array['admin', 'coordinator']::public.app_role[]))
with check (public.user_has_any_role(array['admin', 'coordinator']::public.app_role[]));

create policy operating_rooms_read_clinical_roles
on public.operating_rooms
for select
using (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

create policy operating_rooms_write_admin_coordinator
on public.operating_rooms
for all
using (public.user_has_any_role(array['admin', 'coordinator']::public.app_role[]))
with check (public.user_has_any_role(array['admin', 'coordinator']::public.app_role[]));

create policy surgeries_read_clinical_roles
on public.surgeries
for select
using (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

create policy surgeries_write_ops_roles
on public.surgeries
for all
using (public.user_has_any_role(array['admin', 'coordinator', 'nurse', 'staff']::public.app_role[]))
with check (public.user_has_any_role(array['admin', 'coordinator', 'nurse', 'staff']::public.app_role[]));

create policy surgery_checklists_read_clinical_roles
on public.surgery_checklists
for select
using (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

create policy surgery_checklists_write_clinical_roles
on public.surgery_checklists
for all
using (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]))
with check (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

create policy consent_forms_read_clinical_roles
on public.consent_forms
for select
using (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

create policy consent_forms_write_ops_roles
on public.consent_forms
for all
using (public.user_has_any_role(array['admin', 'coordinator', 'nurse', 'staff']::public.app_role[]))
with check (public.user_has_any_role(array['admin', 'coordinator', 'nurse', 'staff']::public.app_role[]));

create policy surgery_status_logs_read_clinical_roles
on public.surgery_status_logs
for select
using (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

create policy surgery_status_logs_insert_clinical_roles
on public.surgery_status_logs
for insert
with check (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

commit;

begin;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'assignment_role') THEN
    CREATE TYPE public.assignment_role AS ENUM (
      'primary_surgeon',
      'assistant_surgeon',
      'nurse',
      'anesthesiologist',
      'technician'
    );
  END IF;
END
$$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'room_availability_status') THEN
    CREATE TYPE public.room_availability_status AS ENUM (
      'available',
      'blocked',
      'maintenance'
    );
  END IF;
END
$$;

create table if not exists public.surgery_staff_assignments (
  id uuid primary key default gen_random_uuid(),
  surgery_id uuid not null references public.surgeries(id) on delete cascade,
  staff_id uuid not null references public.staff(id) on delete restrict,
  assignment_role public.assignment_role not null,
  is_primary boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint surgery_staff_assignments_unique unique (surgery_id, staff_id, assignment_role)
);

create unique index if not exists ux_surgery_staff_primary
  on public.surgery_staff_assignments(surgery_id)
  where is_primary = true;

create index if not exists idx_surgery_staff_assignments_surgery_id
  on public.surgery_staff_assignments(surgery_id);

create index if not exists idx_surgery_staff_assignments_staff_id
  on public.surgery_staff_assignments(staff_id);

create index if not exists idx_surgery_staff_assignments_role
  on public.surgery_staff_assignments(assignment_role);

create trigger trg_surgery_staff_assignments_updated_at
before update on public.surgery_staff_assignments
for each row execute procedure public.set_updated_at();

create table if not exists public.operating_room_availability (
  id uuid primary key default gen_random_uuid(),
  operating_room_id uuid not null references public.operating_rooms(id) on delete cascade,
  availability_status public.room_availability_status not null,
  start_time timestamptz not null,
  end_time timestamptz not null,
  reason text,
  created_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint operating_room_availability_window_check check (end_time > start_time)
);

create index if not exists idx_operating_room_availability_room_id
  on public.operating_room_availability(operating_room_id);

create index if not exists idx_operating_room_availability_window
  on public.operating_room_availability(start_time, end_time);

alter table public.operating_room_availability
  add constraint operating_room_availability_no_overlap
  exclude using gist (
    operating_room_id with =,
    tstzrange(start_time, end_time, '[)') with &&
  )
  where (availability_status in ('blocked', 'maintenance'));

create trigger trg_operating_room_availability_updated_at
before update on public.operating_room_availability
for each row execute procedure public.set_updated_at();

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  insert into public.users (id, auth_user_id, email, role, is_active)
  values (new.id, new.id, new.email, 'staff', true)
  on conflict (id) do update
    set auth_user_id = excluded.auth_user_id,
        email = excluded.email,
        updated_at = timezone('utc', now());

  return new;
end;
$$;

create or replace function public.handle_auth_user_email_update()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  update public.users
    set email = new.email,
        updated_at = timezone('utc', now())
  where auth_user_id = new.id
     or id = new.id;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_auth_user();

drop trigger if exists on_auth_user_updated on auth.users;
create trigger on_auth_user_updated
after update of email on auth.users
for each row execute procedure public.handle_auth_user_email_update();

create or replace function public.bootstrap_current_user_profile()
returns uuid
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_auth_id uuid;
  v_email text;
begin
  v_auth_id := auth.uid();

  if v_auth_id is null then
    raise exception 'Not authenticated';
  end if;

  v_email := coalesce((auth.jwt() ->> 'email'), '');

  insert into public.users (id, auth_user_id, email, role, is_active)
  values (v_auth_id, v_auth_id, v_email, 'staff', true)
  on conflict (id) do update
    set auth_user_id = excluded.auth_user_id,
        email = excluded.email,
        updated_at = timezone('utc', now());

  return v_auth_id;
end;
$$;

alter table public.surgery_staff_assignments enable row level security;
alter table public.operating_room_availability enable row level security;

create policy surgery_staff_assignments_read_clinical_roles
on public.surgery_staff_assignments
for select
using (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

create policy surgery_staff_assignments_write_ops_roles
on public.surgery_staff_assignments
for all
using (public.user_has_any_role(array['admin', 'coordinator', 'nurse', 'staff']::public.app_role[]))
with check (public.user_has_any_role(array['admin', 'coordinator', 'nurse', 'staff']::public.app_role[]));

create policy operating_room_availability_read_clinical_roles
on public.operating_room_availability
for select
using (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

create policy operating_room_availability_write_admin_coordinator
on public.operating_room_availability
for all
using (public.user_has_any_role(array['admin', 'coordinator']::public.app_role[]))
with check (public.user_has_any_role(array['admin', 'coordinator']::public.app_role[]));

alter policy users_insert_self_or_admin
on public.users
with check (
  public.user_has_any_role(array['admin']::public.app_role[])
  or id = auth.uid()
  or auth_user_id = auth.uid()
);

alter policy users_select_self_or_admin
on public.users
using (
  public.user_has_any_role(array['admin']::public.app_role[])
  or id = auth.uid()
  or auth_user_id = auth.uid()
);

alter policy users_update_self_or_admin
on public.users
using (
  public.user_has_any_role(array['admin']::public.app_role[])
  or id = auth.uid()
  or auth_user_id = auth.uid()
)
with check (
  public.user_has_any_role(array['admin']::public.app_role[])
  or id = auth.uid()
  or auth_user_id = auth.uid()
);

commit;
