# SurgiFlow Backend (MVP)

Backend scaffold for a perioperative management platform using Supabase + PostgreSQL + TypeScript.

## Scope

- Auth + role-based access control (RBAC)
- Patients, staff, operating rooms, surgeries
- Pre-op checklists and consent forms
- Surgery status tracking + audit logs
- Dashboard analytics views

## Folder Structure

```txt
/backend
├── config
│   └── supabase.ts
├── database
│   ├── migrations
│   ├── policies
│   ├── schema.sql
│   └── seed.sql
├── docs
│   ├── api-routes.md
│   └── architecture.md
├── modules
│   ├── analytics
│   ├── auth
│   ├── checklists
│   ├── consentForms
│   ├── operatingRooms
│   ├── patients
│   ├── staff
│   ├── statusLogs
│   └── surgeries
├── services
├── types
└── utils
```

## Setup

1. Create a Supabase project.
2. Apply SQL files in order under `database/migrations`.
3. Run `database/seed.sql` in non-production environments.
4. Configure env vars from `.env.example`.

## Migration Order

1. `0001_extensions_enums_functions.sql`
2. `0002_core_tables.sql`
3. `0003_indexes_triggers_views.sql`
4. `0004_rls_policies.sql`
5. `0005_auth_bootstrap_assignments_availability.sql`

## Notes

- Uses UUID primary keys, normalized tables, FK constraints, and selective indexes.
- RLS policies enforce role-based access by checking `public.users` role mapped to `auth.uid()`.
- Status changes for surgeries are auto-logged via DB trigger.
- New auth users are auto-bootstrapped into `public.users` via `auth.users` triggers.
