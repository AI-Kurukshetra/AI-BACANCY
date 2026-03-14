begin;

insert into public.users (id, auth_user_id, email, role, is_active)
values
  ('00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'admin@surgiflow.io', 'admin', true),
  ('00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000002', 'surgeon@surgiflow.io', 'surgeon', true),
  ('00000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000003', 'nurse@surgiflow.io', 'nurse', true),
  ('00000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000004', 'coordinator@surgiflow.io', 'coordinator', true),
  ('00000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000005', 'anesth@surgiflow.io', 'anesthesiologist', true)
on conflict (id) do nothing;

insert into public.staff (id, user_id, role, specialization, credentials)
values
  ('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', 'surgeon', 'General Surgery', '{"license":"SURG-12345","board_certified":true}'),
  ('10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000003', 'nurse', 'Perioperative Nursing', '{"license":"RN-98765"}'),
  ('10000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000004', 'coordinator', 'OR Operations', '{"employee_id":"OPS-443"}'),
  ('10000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000005', 'anesthesiologist', 'Anesthesia', '{"license":"AN-65432"}')
on conflict (id) do nothing;

insert into public.patients (id, first_name, last_name, date_of_birth, gender, contact_number, medical_record_number)
values
  ('20000000-0000-0000-0000-000000000001', 'Ava', 'Thompson', '1988-05-11', 'female', '+1-555-100-2001', 'MRN-1001'),
  ('20000000-0000-0000-0000-000000000002', 'Noah', 'Ramirez', '1976-09-03', 'male', '+1-555-100-2002', 'MRN-1002')
on conflict (id) do nothing;

insert into public.operating_rooms (id, room_number, status)
values
  ('30000000-0000-0000-0000-000000000001', 'OR-01', 'available'),
  ('30000000-0000-0000-0000-000000000002', 'OR-02', 'maintenance')
on conflict (id) do nothing;

insert into public.surgeries (
  id,
  patient_id,
  surgeon_id,
  operating_room_id,
  scheduled_start,
  scheduled_end,
  status,
  notes,
  created_by,
  updated_by
)
values
  (
    '40000000-0000-0000-0000-000000000001',
    '20000000-0000-0000-0000-000000000001',
    '10000000-0000-0000-0000-000000000001',
    '30000000-0000-0000-0000-000000000001',
    timezone('utc', now()) + interval '2 hours',
    timezone('utc', now()) + interval '4 hours',
    'scheduled',
    'Laparoscopic cholecystectomy',
    '00000000-0000-0000-0000-000000000004',
    '00000000-0000-0000-0000-000000000004'
  ),
  (
    '40000000-0000-0000-0000-000000000002',
    '20000000-0000-0000-0000-000000000002',
    '10000000-0000-0000-0000-000000000001',
    '30000000-0000-0000-0000-000000000001',
    timezone('utc', now()) + interval '6 hours',
    timezone('utc', now()) + interval '8 hours',
    'scheduled',
    'Hernia repair',
    '00000000-0000-0000-0000-000000000004',
    '00000000-0000-0000-0000-000000000004'
  )
on conflict (id) do nothing;

insert into public.surgery_staff_assignments (
  id,
  surgery_id,
  staff_id,
  assignment_role,
  is_primary
)
values
  ('45000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'primary_surgeon', true),
  ('45000000-0000-0000-0000-000000000002', '40000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000002', 'nurse', false),
  ('45000000-0000-0000-0000-000000000003', '40000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000004', 'anesthesiologist', false)
on conflict (id) do nothing;

insert into public.operating_room_availability (
  id,
  operating_room_id,
  availability_status,
  start_time,
  end_time,
  reason,
  created_by
)
values
  (
    '47000000-0000-0000-0000-000000000001',
    '30000000-0000-0000-0000-000000000001',
    'blocked',
    timezone('utc', now()) + interval '12 hours',
    timezone('utc', now()) + interval '14 hours',
    'Deep cleaning window',
    '00000000-0000-0000-0000-000000000004'
  )
on conflict (id) do nothing;

insert into public.surgery_checklists (
  id,
  surgery_id,
  checklist_item,
  completed,
  completed_by,
  completed_at
)
values
  (
    '50000000-0000-0000-0000-000000000001',
    '40000000-0000-0000-0000-000000000001',
    'Patient identity verified',
    true,
    '10000000-0000-0000-0000-000000000002',
    timezone('utc', now())
  ),
  (
    '50000000-0000-0000-0000-000000000002',
    '40000000-0000-0000-0000-000000000001',
    'Surgical site marked',
    false,
    null,
    null
  )
on conflict (id) do nothing;

insert into public.consent_forms (
  id,
  patient_id,
  surgery_id,
  document_url,
  status,
  signed_at
)
values
  (
    '60000000-0000-0000-0000-000000000001',
    '20000000-0000-0000-0000-000000000001',
    '40000000-0000-0000-0000-000000000001',
    'https://storage.surgiflow.io/consents/MRN-1001-consent.pdf',
    'signed',
    timezone('utc', now()) - interval '1 day'
  ),
  (
    '60000000-0000-0000-0000-000000000002',
    '20000000-0000-0000-0000-000000000002',
    '40000000-0000-0000-0000-000000000002',
    'https://storage.surgiflow.io/consents/MRN-1002-consent.pdf',
    'pending',
    null
  )
on conflict (id) do nothing;

commit;
