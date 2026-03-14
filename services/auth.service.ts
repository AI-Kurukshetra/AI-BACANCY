import { supabaseClient } from '@/lib/supabase-client';

export type LoginPayload = {
  email: string;
  password: string;
};

export type SignupPayload = {
  fullName: string;
  hospitalName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export const authService = {
  login: async (payload: LoginPayload) => {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email: payload.email,
      password: payload.password
    });

    if (error) throw error;

    return data;
  },
  signup: async (payload: SignupPayload) => {
    const { data, error } = await supabaseClient.auth.signUp({
      email: payload.email,
      password: payload.password,
      options: {
        data: {
          full_name: payload.fullName,
          hospital_name: payload.hospitalName
        }
      }
    });

    if (error) throw error;

    return data;
  },
  forgotPassword: async (email: string) => {
    const { data, error } = await supabaseClient.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/login`
    });

    if (error) throw error;

    return data;
  }
};
