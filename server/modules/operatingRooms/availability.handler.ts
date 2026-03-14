import type { Database, HandlerContext } from '@/types';

import { ServiceError } from '@/utils/errors';
import { handleApiError, jsonResponse, parseJsonBody } from '@/utils/http';
import { assertAuthenticated, assertRole } from '@/utils/rbac';

import { OperatingRoomAvailabilityService } from './availability.service';

type AvailabilityInsert = Database['public']['Tables']['operating_room_availability']['Insert'];
type AvailabilityUpdate = Database['public']['Tables']['operating_room_availability']['Update'];

export const OperatingRoomAvailabilityHandler = {
  async list(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const operatingRoomId = context.params.id;
      if (!operatingRoomId) throw new ServiceError('Missing operating room id', 400);

      const url = new URL(context.request.url);
      const start = url.searchParams.get('start') ?? undefined;
      const end = url.searchParams.get('end') ?? undefined;

      const service = new OperatingRoomAvailabilityService(context.supabase);
      const windows = await service.listForRoom(operatingRoomId, start, end);
      return jsonResponse(windows);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async create(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator']);
      const auth = assertAuthenticated(context.auth);
      const operatingRoomId = context.params.id;
      if (!operatingRoomId) throw new ServiceError('Missing operating room id', 400);

      const payload = await parseJsonBody<Omit<AvailabilityInsert, 'operating_room_id' | 'created_by'>>(
        context.request,
      );

      const service = new OperatingRoomAvailabilityService(context.supabase);
      const created = await service.createWindow({
        ...(payload as AvailabilityInsert),
        operating_room_id: operatingRoomId,
        created_by: auth.userId,
      });

      return jsonResponse(created, 201);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async update(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator']);
      const id = context.params.availabilityId;
      if (!id) throw new ServiceError('Missing availability id', 400);

      const payload = await parseJsonBody<AvailabilityUpdate>(context.request);
      const service = new OperatingRoomAvailabilityService(context.supabase);
      const updated = await service.updateWindow(id, payload);

      return jsonResponse(updated);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async remove(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator']);
      const id = context.params.availabilityId;
      if (!id) throw new ServiceError('Missing availability id', 400);

      const service = new OperatingRoomAvailabilityService(context.supabase);
      await service.remove(id);

      return jsonResponse({ success: true });
    } catch (error) {
      return handleApiError(error);
    }
  },
};
