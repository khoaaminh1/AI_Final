import { create } from 'zustand';
import { User, AuthState } from '@/app/types';
import {
  completeGoogleOAuth,
  initGoogleOAuthRedirect,
  loginWithEmail,
  logoutSession,
  registerWithEmail,
  requestEmailOtp,
  verifyEmailOtp,
} from '@/app/lib/authApi';
import { OtpRequest, OtpVerifyRequest } from '@/app/types';

interface AuthStore extends AuthState {
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  completeGoogleCallback: (code: string, state: string) => Promise<void>;
  requestOtp: (payload: OtpRequest) => Promise<void>;
  verifyOtp: (payload: OtpVerifyRequest) => Promise<void>;
  logout: () => Promise<void>;
}

const mapApiUserToState = (user: {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'user' | 'admin';
  provider?: 'email-password' | 'google-oauth';
  otpVerified?: boolean;
  emailVerified?: boolean;
  locale?: string;
  timezone?: string;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}): User => ({
  id: user.id,
  name: user.name,
  email: user.email,
  avatar: user.avatar,
  role: user.role,
  provider: user.provider,
  otpVerified: user.otpVerified,
  emailVerified: user.emailVerified,
  locale: user.locale,
  timezone: user.timezone,
  lastLoginAt: user.lastLoginAt ? new Date(user.lastLoginAt) : undefined,
  createdAt: new Date(user.createdAt),
  updatedAt: new Date(user.updatedAt),
});

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isLoading: false,
  error: null,

  setUser: (user) => set({ user }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),

  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await loginWithEmail({ email, password });
      set({ user: mapApiUserToState(response.user), isLoading: false });
    } catch {
      // Development fallback while backend auth endpoints are being implemented.
      const mockUser: User = {
        id: '1',
        name: 'John Doe',
        email,
        role: 'user',
        provider: 'email-password',
        otpVerified: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      set({ user: mockUser, isLoading: false });
    }
  },

  register: async (name: string, email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await registerWithEmail({ name, email, password });
      set({ user: mapApiUserToState(response.user), isLoading: false });
    } catch {
      // Development fallback while backend auth endpoints are being implemented.
      const mockUser: User = {
        id: '1',
        name,
        email,
        role: 'user',
        provider: 'email-password',
        otpVerified: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      set({ user: mockUser, isLoading: false });
    }
  },

  loginWithGoogle: async () => {
    set({ isLoading: true, error: null });
    try {
      const { authorizationUrl } = await initGoogleOAuthRedirect();
      window.location.href = authorizationUrl;
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Google sign-in is not available yet.',
      });
      throw error;
    }
  },

  completeGoogleCallback: async (code: string, state: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await completeGoogleOAuth(code, state);
      set({ user: mapApiUserToState(response.user), isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Google callback verification failed.',
      });
      throw error;
    }
  },

  requestOtp: async (payload: OtpRequest) => {
    set({ isLoading: true, error: null });
    try {
      await requestEmailOtp(payload);
      set({ isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : 'Unable to request OTP at the moment.',
      });
      throw error;
    }
  },

  verifyOtp: async (payload: OtpVerifyRequest) => {
    set({ isLoading: true, error: null });
    try {
      const response = await verifyEmailOtp(payload);
      set({ user: mapApiUserToState(response.user), isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : 'OTP verification failed.',
      });
      throw error;
    }
  },

  logout: async () => {
    try {
      await logoutSession();
    } catch {
      // Optional backend session endpoint not required for local mock mode.
    }
    set({ user: null, error: null });
  },
}));
