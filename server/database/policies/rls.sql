begin;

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

-- users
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

-- patients
create policy patients_read_clinical_roles
on public.patients
for select
using (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

create policy patients_write_operations_roles
on public.patients
for all
using (public.user_has_any_role(array['admin', 'coordinator', 'nurse', 'staff']::public.app_role[]))
with check (public.user_has_any_role(array['admin', 'coordinator', 'nurse', 'staff']::public.app_role[]));

-- staff
create policy staff_read_clinical_roles
on public.staff
for select
using (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

create policy staff_write_admin_coordinator
on public.staff
for all
using (public.user_has_any_role(array['admin', 'coordinator']::public.app_role[]))
with check (public.user_has_any_role(array['admin', 'coordinator']::public.app_role[]));

-- operating rooms
create policy operating_rooms_read_clinical_roles
on public.operating_rooms
for select
using (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

create policy operating_rooms_write_admin_coordinator
on public.operating_rooms
for all
using (public.user_has_any_role(array['admin', 'coordinator']::public.app_role[]))
with check (public.user_has_any_role(array['admin', 'coordinator']::public.app_role[]));

-- surgeries
create policy surgeries_read_clinical_roles
on public.surgeries
for select
using (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

create policy surgeries_write_ops_roles
on public.surgeries
for all
using (public.user_has_any_role(array['admin', 'coordinator', 'nurse', 'staff']::public.app_role[]))
with check (public.user_has_any_role(array['admin', 'coordinator', 'nurse', 'staff']::public.app_role[]));

-- surgery checklists
create policy surgery_checklists_read_clinical_roles
on public.surgery_checklists
for select
using (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

create policy surgery_checklists_write_clinical_roles
on public.surgery_checklists
for all
using (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]))
with check (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

-- consent forms
create policy consent_forms_read_clinical_roles
on public.consent_forms
for select
using (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

create policy consent_forms_write_ops_roles
on public.consent_forms
for all
using (public.user_has_any_role(array['admin', 'coordinator', 'nurse', 'staff']::public.app_role[]))
with check (public.user_has_any_role(array['admin', 'coordinator', 'nurse', 'staff']::public.app_role[]));

-- surgery status logs (append-only)
create policy surgery_status_logs_read_clinical_roles
on public.surgery_status_logs
for select
using (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

create policy surgery_status_logs_insert_clinical_roles
on public.surgery_status_logs
for insert
with check (public.user_has_any_role(array['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']::public.app_role[]));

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
