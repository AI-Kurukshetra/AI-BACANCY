begin;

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

commit;
