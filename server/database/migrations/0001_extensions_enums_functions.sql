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

commit;
