import axios from 'axios';
import {
  AuthSuccessResponse,
  GoogleOAuthInitResponse,
  LoginRequest,
  OtpRequest,
  OtpVerifyRequest,
  RegisterRequest,
} from '@/app/types/auth';

const authClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8000/api',
  withCredentials: true,
  timeout: 15000,
});

const AUTH_ENDPOINTS = {
  login: '/auth/login',
  register: '/auth/register',
  logout: '/auth/logout',
  googleInit: '/auth/google/init',
  googleCallback: '/auth/google/callback',
  otpRequest: '/auth/otp/request',
  otpVerify: '/auth/otp/verify',
};

export async function loginWithEmail(payload: LoginRequest): Promise<AuthSuccessResponse> {
  const { data } = await authClient.post<AuthSuccessResponse>(AUTH_ENDPOINTS.login, payload);
  return data;
}

export async function registerWithEmail(payload: RegisterRequest): Promise<AuthSuccessResponse> {
  const { data } = await authClient.post<AuthSuccessResponse>(AUTH_ENDPOINTS.register, payload);
  return data;
}

export async function requestEmailOtp(payload: OtpRequest): Promise<{ message: string }> {
  const { data } = await authClient.post<{ message: string }>(AUTH_ENDPOINTS.otpRequest, payload);
  return data;
}

export async function verifyEmailOtp(payload: OtpVerifyRequest): Promise<AuthSuccessResponse> {
  const { data } = await authClient.post<AuthSuccessResponse>(AUTH_ENDPOINTS.otpVerify, payload);
  return data;
}

export async function initGoogleOAuthRedirect(): Promise<GoogleOAuthInitResponse> {
  const { data } = await authClient.get<GoogleOAuthInitResponse>(AUTH_ENDPOINTS.googleInit);
  return data;
}

export async function completeGoogleOAuth(code: string, state: string): Promise<AuthSuccessResponse> {
  const { data } = await authClient.post<AuthSuccessResponse>(AUTH_ENDPOINTS.googleCallback, {
    code,
    state,
  });
  return data;
}

export async function logoutSession(): Promise<void> {
  await authClient.post(AUTH_ENDPOINTS.logout);
}

export { AUTH_ENDPOINTS };
