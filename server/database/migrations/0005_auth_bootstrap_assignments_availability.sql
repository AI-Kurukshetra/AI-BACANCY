begin;

-- New enums for assignment and room availability windows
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

-- Additional surgery team assignments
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

-- Operating room availability windows (blocked / maintenance)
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

-- Auth signup bootstrap: mirror auth.users -> public.users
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

-- RLS + policies for new tables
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

-- Fix users insert policy for first-time signup profile creation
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
