# API Routes (Example Contract)

## Auth

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `GET /api/auth/users`
- `PATCH /api/auth/users/:id/role`

## Patients

- `GET /api/patients`
- `GET /api/patients/:id`
- `POST /api/patients`
- `PATCH /api/patients/:id`
- `DELETE /api/patients/:id`
- `GET /api/patients/:id/surgeries`

## Staff

- `GET /api/staff`
- `GET /api/staff/:id`
- `POST /api/staff`
- `PATCH /api/staff/:id`
- `DELETE /api/staff/:id`

## Operating Rooms

- `GET /api/operating-rooms`
- `GET /api/operating-rooms/:id`
- `POST /api/operating-rooms`
- `PATCH /api/operating-rooms/:id`
- `DELETE /api/operating-rooms/:id`
- `GET /api/operating-rooms/available?start=...&end=...`
- `GET /api/operating-rooms/:id/availability`
- `POST /api/operating-rooms/:id/availability`
- `PATCH /api/operating-rooms/:id/availability/:availabilityId`
- `DELETE /api/operating-rooms/:id/availability/:availabilityId`

## Surgeries

- `GET /api/surgeries`
- `GET /api/surgeries/:id`
- `POST /api/surgeries`
- `PATCH /api/surgeries/:id`
- `POST /api/surgeries/:id/cancel`
- `GET /api/surgeries/:surgeryId/assignments`
- `POST /api/surgeries/:surgeryId/assignments`
- `PATCH /api/surgery-assignments/:id`
- `DELETE /api/surgery-assignments/:id`

## Checklists

- `GET /api/surgeries/:surgeryId/checklists`
- `POST /api/surgeries/:surgeryId/checklists`
- `PATCH /api/checklists/:id`
- `POST /api/checklists/:id/complete`
- `DELETE /api/checklists/:id`

## Consent Forms

- `GET /api/surgeries/:surgeryId/consents`
- `POST /api/consents`
- `PATCH /api/consents/:id`
- `POST /api/consents/:id/sign`

## Status Logs

- `GET /api/surgeries/:surgeryId/status-logs`
- `POST /api/surgeries/:surgeryId/status-logs`

## Analytics

- `GET /api/analytics/overview`
- `GET /api/analytics/active-surgeries`
- `GET /api/analytics/or-utilization`
