import type { Database, HandlerContext } from '@/types';

import { ServiceError } from '@/utils/errors';
import { handleApiError, jsonResponse, parseJsonBody } from '@/utils/http';
import { assertRole } from '@/utils/rbac';

import { OperatingRoomsService } from './operatingRooms.service';

type OperatingRoomInsert = Database['public']['Tables']['operating_rooms']['Insert'];
type OperatingRoomUpdate = Database['public']['Tables']['operating_rooms']['Update'];

export const OperatingRoomsHandler = {
  async list(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const service = new OperatingRoomsService(context.supabase);
      const rooms = await service.list();
      return jsonResponse(rooms);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async getById(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing operating room id', 400);

      const service = new OperatingRoomsService(context.supabase);
      const room = await service.getById(id);
      return jsonResponse(room);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async create(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator']);
      const payload = await parseJsonBody<OperatingRoomInsert>(context.request);
      const service = new OperatingRoomsService(context.supabase);
      const created = await service.createOperatingRoom(payload);
      return jsonResponse(created, 201);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async update(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator']);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing operating room id', 400);

      const payload = await parseJsonBody<OperatingRoomUpdate>(context.request);
      const service = new OperatingRoomsService(context.supabase);
      const updated = await service.updateOperatingRoom(id, payload);
      return jsonResponse(updated);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async remove(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin']);
      const id = context.params.id;
      if (!id) throw new ServiceError('Missing operating room id', 400);

      const service = new OperatingRoomsService(context.supabase);
      await service.remove(id);
      return jsonResponse({ success: true });
    } catch (error) {
      return handleApiError(error);
    }
  },

  async available(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin', 'coordinator', 'surgeon', 'nurse', 'staff', 'anesthesiologist']);
      const url = new URL(context.request.url);
      const start = url.searchParams.get('start');
      const end = url.searchParams.get('end');

      if (!start || !end) {
        throw new ServiceError('Missing required query params: start, end', 400);
      }

      const service = new OperatingRoomsService(context.supabase);
      const rooms = await service.listAvailableRooms(start, end);
      return jsonResponse(rooms);
    } catch (error) {
      return handleApiError(error);
    }
  },
};
