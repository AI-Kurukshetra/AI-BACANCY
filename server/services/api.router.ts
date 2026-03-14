import type { SupabaseClient } from '@supabase/supabase-js';

import type { HandlerContext, RouteHandler } from '@/types';

import { AnalyticsHandler } from '@/modules/analytics';
import { AuthHandler } from '@/modules/auth';
import { ChecklistsHandler } from '@/modules/checklists';
import { ConsentFormsHandler } from '@/modules/consentForms';
import { OperatingRoomAvailabilityHandler, OperatingRoomsHandler } from '@/modules/operatingRooms';
import { PatientsHandler } from '@/modules/patients';
import { createHandlerContext } from '@/services/context.service';
import { StatusLogsHandler } from '@/modules/statusLogs';
import { StaffHandler } from '@/modules/staff';
import { SurgeryAssignmentsHandler, SurgeriesHandler } from '@/modules/surgeries';
import { methodNotAllowed } from '@/utils/http';

interface RouteDefinition {
  method: string;
  path: string;
  handler: RouteHandler;
  auth?: 'required' | 'optional' | 'public';
}

// Example router map for serverless/edge adapters.
export const routes: RouteDefinition[] = [
  { method: 'POST', path: '/api/auth/signup', handler: AuthHandler.signup, auth: 'public' },
  { method: 'POST', path: '/api/auth/login', handler: AuthHandler.login, auth: 'public' },
  { method: 'POST', path: '/api/auth/refresh', handler: AuthHandler.refresh, auth: 'public' },
  { method: 'POST', path: '/api/auth/logout', handler: AuthHandler.logout, auth: 'optional' },
  { method: 'GET', path: '/api/auth/me', handler: AuthHandler.me, auth: 'required' },
  { method: 'GET', path: '/api/auth/users', handler: AuthHandler.listUsers, auth: 'required' },
  { method: 'PATCH', path: '/api/auth/users/:id/role', handler: AuthHandler.updateRole, auth: 'required' },

  { method: 'GET', path: '/api/patients', handler: PatientsHandler.list, auth: 'required' },
  { method: 'GET', path: '/api/patients/:id', handler: PatientsHandler.getById, auth: 'required' },
  { method: 'POST', path: '/api/patients', handler: PatientsHandler.create, auth: 'required' },
  { method: 'PATCH', path: '/api/patients/:id', handler: PatientsHandler.update, auth: 'required' },
  { method: 'DELETE', path: '/api/patients/:id', handler: PatientsHandler.remove, auth: 'required' },
  { method: 'GET', path: '/api/patients/:id/surgeries', handler: PatientsHandler.surgeryHistory, auth: 'required' },

  { method: 'GET', path: '/api/staff', handler: StaffHandler.list, auth: 'required' },
  { method: 'GET', path: '/api/staff/:id', handler: StaffHandler.getById, auth: 'required' },
  { method: 'POST', path: '/api/staff', handler: StaffHandler.create, auth: 'required' },
  { method: 'PATCH', path: '/api/staff/:id', handler: StaffHandler.update, auth: 'required' },
  { method: 'DELETE', path: '/api/staff/:id', handler: StaffHandler.remove, auth: 'required' },

  { method: 'GET', path: '/api/operating-rooms', handler: OperatingRoomsHandler.list, auth: 'required' },
  { method: 'GET', path: '/api/operating-rooms/:id', handler: OperatingRoomsHandler.getById, auth: 'required' },
  { method: 'POST', path: '/api/operating-rooms', handler: OperatingRoomsHandler.create, auth: 'required' },
  { method: 'PATCH', path: '/api/operating-rooms/:id', handler: OperatingRoomsHandler.update, auth: 'required' },
  { method: 'DELETE', path: '/api/operating-rooms/:id', handler: OperatingRoomsHandler.remove, auth: 'required' },
  { method: 'GET', path: '/api/operating-rooms/available', handler: OperatingRoomsHandler.available, auth: 'required' },
  { method: 'GET', path: '/api/operating-rooms/:id/availability', handler: OperatingRoomAvailabilityHandler.list, auth: 'required' },
  { method: 'POST', path: '/api/operating-rooms/:id/availability', handler: OperatingRoomAvailabilityHandler.create, auth: 'required' },
  { method: 'PATCH', path: '/api/operating-rooms/:id/availability/:availabilityId', handler: OperatingRoomAvailabilityHandler.update, auth: 'required' },
  { method: 'DELETE', path: '/api/operating-rooms/:id/availability/:availabilityId', handler: OperatingRoomAvailabilityHandler.remove, auth: 'required' },

  { method: 'GET', path: '/api/surgeries', handler: SurgeriesHandler.list, auth: 'required' },
  { method: 'GET', path: '/api/surgeries/:id', handler: SurgeriesHandler.getById, auth: 'required' },
  { method: 'POST', path: '/api/surgeries', handler: SurgeriesHandler.create, auth: 'required' },
  { method: 'PATCH', path: '/api/surgeries/:id', handler: SurgeriesHandler.update, auth: 'required' },
  { method: 'POST', path: '/api/surgeries/:id/cancel', handler: SurgeriesHandler.cancel, auth: 'required' },
  { method: 'GET', path: '/api/surgeries/:surgeryId/assignments', handler: SurgeryAssignmentsHandler.listBySurgery, auth: 'required' },
  { method: 'POST', path: '/api/surgeries/:surgeryId/assignments', handler: SurgeryAssignmentsHandler.create, auth: 'required' },
  { method: 'PATCH', path: '/api/surgery-assignments/:id', handler: SurgeryAssignmentsHandler.update, auth: 'required' },
  { method: 'DELETE', path: '/api/surgery-assignments/:id', handler: SurgeryAssignmentsHandler.remove, auth: 'required' },

  { method: 'GET', path: '/api/surgeries/:surgeryId/checklists', handler: ChecklistsHandler.listBySurgery, auth: 'required' },
  { method: 'POST', path: '/api/surgeries/:surgeryId/checklists', handler: ChecklistsHandler.create, auth: 'required' },
  { method: 'PATCH', path: '/api/checklists/:id', handler: ChecklistsHandler.update, auth: 'required' },
  { method: 'POST', path: '/api/checklists/:id/complete', handler: ChecklistsHandler.complete, auth: 'required' },
  { method: 'DELETE', path: '/api/checklists/:id', handler: ChecklistsHandler.remove, auth: 'required' },

  { method: 'GET', path: '/api/surgeries/:surgeryId/consents', handler: ConsentFormsHandler.listBySurgery, auth: 'required' },
  { method: 'POST', path: '/api/consents', handler: ConsentFormsHandler.create, auth: 'required' },
  { method: 'PATCH', path: '/api/consents/:id', handler: ConsentFormsHandler.update, auth: 'required' },
  { method: 'POST', path: '/api/consents/:id/sign', handler: ConsentFormsHandler.sign, auth: 'required' },

  { method: 'GET', path: '/api/surgeries/:surgeryId/status-logs', handler: StatusLogsHandler.listBySurgery, auth: 'required' },
  { method: 'POST', path: '/api/surgeries/:surgeryId/status-logs', handler: StatusLogsHandler.create, auth: 'required' },

  { method: 'GET', path: '/api/analytics/overview', handler: AnalyticsHandler.overview, auth: 'required' },
  { method: 'GET', path: '/api/analytics/active-surgeries', handler: AnalyticsHandler.activeSurgeries, auth: 'required' },
  { method: 'GET', path: '/api/analytics/or-utilization', handler: AnalyticsHandler.operatingRoomUtilization, auth: 'required' },
];

// Placeholder dispatch adapter signature.
export async function dispatch(
  handler: RouteHandler,
  context: HandlerContext,
  method: string,
  allowedMethod: string,
): Promise<Response> {
  if (method !== allowedMethod) {
    return methodNotAllowed(method);
  }

  return handler(context);
}

export async function executeRoute(
  route: RouteDefinition,
  request: Request,
  supabase: SupabaseClient<any>,
  params: Record<string, string> = {},
): Promise<Response> {
  const requireAuth = route.auth === 'required';
  const context = await createHandlerContext(request, supabase, params, {
    requireAuth,
  });

  return dispatch(route.handler, context, request.method, route.method);
}
