import type { Database, HandlerContext } from '@/types';

import { ServiceError } from '@/utils/errors';
import { handleApiError, jsonResponse, parseJsonBody } from '@/utils/http';
import { assertRole } from '@/utils/rbac';

import { PatientsService } from './patients.service';

type PatientInsert = Database['public']['Tables']['patients']['Insert'];
type PatientUpdate = Database['public']['Tables']['patients']['Update'];

const READ_ROLES = ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist'] as const;
const WRITE_ROLES = ['admin', 'coordinator', 'nurse', 'staff'] as const;

export const PatientsHandler = {
  async list(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, [...READ_ROLES]);
      const search = new URL(context.request.url).searchParams.get('q') ?? undefined;
      const service = new PatientsService(context.supabase);
      const patients = await service.listPatients(search);
      return jsonResponse(patients);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async getById(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, [...READ_ROLES]);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing patient id', 400);

      const service = new PatientsService(context.supabase);
      const patient = await service.getById(id);
      return jsonResponse(patient);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async create(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, [...WRITE_ROLES]);
      const payload = await parseJsonBody<PatientInsert>(context.request);
      const service = new PatientsService(context.supabase);
      const created = await service.createPatient(payload);
      return jsonResponse(created, 201);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async update(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, [...WRITE_ROLES]);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing patient id', 400);

      const payload = await parseJsonBody<PatientUpdate>(context.request);
      const service = new PatientsService(context.supabase);
      const updated = await service.updatePatient(id, payload);
      return jsonResponse(updated);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async remove(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator']);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing patient id', 400);

      const service = new PatientsService(context.supabase);
      await service.remove(id);
      return jsonResponse({ success: true });
    } catch (error) {
      return handleApiError(error);
    }
  },

  async surgeryHistory(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, [...READ_ROLES]);
      const patientId = context.params.id;
      if (!patientId) throw new ServiceError('Missing patient id', 400);

      const service = new PatientsService(context.supabase);
      const history = await service.getSurgeryHistory(patientId);
      return jsonResponse(history);
    } catch (error) {
      return handleApiError(error);
    }
  },
};
