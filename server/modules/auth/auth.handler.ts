import type { AppRole, HandlerContext } from '@/types';

import { handleApiError, jsonResponse, parseJsonBody } from '@/utils/http';
import { assertAuthenticated, assertRole } from '@/utils/rbac';

import { AuthService } from './auth.service';

interface UpdateRolePayload {
  role: AppRole;
}

interface SignUpPayload {
  email: string;
  password: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

interface RefreshPayload {
  refresh_token: string;
}

export const AuthHandler = {
  async signup(context: HandlerContext): Promise<Response> {
    try {
      const authService = new AuthService(context.supabase);
      const payload = await parseJsonBody<SignUpPayload>(context.request);
      const result = await authService.signUpWithEmail({
        email: payload.email,
        password: payload.password,
      });

      return jsonResponse(
        {
          user: result.user,
          session: result.session,
          message: 'Signup successful. Verify email if confirmation is enabled.',
        },
        201,
      );
    } catch (error) {
      return handleApiError(error);
    }
  },

  async login(context: HandlerContext): Promise<Response> {
    try {
      const authService = new AuthService(context.supabase);
      const payload = await parseJsonBody<LoginPayload>(context.request);
      const result = await authService.loginWithEmail({
        email: payload.email,
        password: payload.password,
      });

      return jsonResponse({
        user: result.user,
        session: result.session,
      });
    } catch (error) {
      return handleApiError(error);
    }
  },

  async refresh(context: HandlerContext): Promise<Response> {
    try {
      const authService = new AuthService(context.supabase);
      const payload = await parseJsonBody<RefreshPayload>(context.request);
      const result = await authService.refresh({
        refreshToken: payload.refresh_token,
      });

      return jsonResponse(result);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async logout(context: HandlerContext): Promise<Response> {
    try {
      // For MVP: frontend clears tokens client-side.
      return jsonResponse({ success: true });
    } catch (error) {
      return handleApiError(error);
    }
  },

  async me(context: HandlerContext): Promise<Response> {
    try {
      const auth = assertAuthenticated(context.auth);
      const authService = new AuthService(context.supabase);
      await authService.bootstrapCurrentUserProfile();
      const profile = await authService.getProfileById(auth.userId);
      return jsonResponse(profile);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async listUsers(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin']);
      const authService = new AuthService(context.supabase);
      const users = await authService.listUsers();
      return jsonResponse(users);
    } catch (error) {
      return handleApiError(error);
    }
  },

  async updateRole(context: HandlerContext): Promise<Response> {
    try {
      assertRole(context.auth, ['admin']);
      const authService = new AuthService(context.supabase);
      const payload = await parseJsonBody<UpdateRolePayload>(context.request);
      const updated = await authService.updateRole(context.params.id, payload.role);
      return jsonResponse(updated);
    } catch (error) {
      return handleApiError(error);
    }
  },
};
