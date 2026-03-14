# SurgiFlow Backend Architecture

## Architectural Style

- Modular backend organized by domain (`modules/*`).
- PostgreSQL-centric design for integrity and auditability.
- Supabase Auth + Postgres RLS for secure multi-role access.
- Services encapsulate data access; handlers expose HTTP-ready interfaces.

## Data Flow

1. Client authenticates via Supabase Auth.
2. Backend resolves app role using `public.users.auth_user_id -> auth.uid()`.
3. Handlers enforce RBAC in TypeScript.
4. PostgreSQL RLS policies enforce security at row level.
5. Triggers and views support audit logging and analytics.

## Core Design Decisions

- `surgeries` is the central workflow entity and references patient, surgeon, and room.
- `surgery_staff_assignments` supports multi-role surgical teams per case.
- `operating_room_availability` captures blocked and maintenance windows.
- `surgery_status_logs` is append-only and auto-populated by trigger on status transitions.
- `surgery_checklists` stores surgery-level checklist items for MVP flexibility.
- `consent_forms` ties patient + surgery with digital document metadata.
- Exclusion constraints prevent operating room and surgeon schedule overlaps.
- Supabase auth users are mirrored into `public.users` by DB trigger.

## Security Model

- Application RBAC guard in handlers (`utils/rbac.ts`).
- Authoritative access control in PostgreSQL RLS policies.
- Admin/coordinator roles can mutate operational data.
- Read access extends to clinical roles where required.

## Analytics

- Materialized from operational tables via SQL views for:
  - surgery counts by status
  - active surgeries
  - operating room utilization
