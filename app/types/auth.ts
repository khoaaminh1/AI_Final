export type AuthProvider = 'email-password' | 'google-oauth';
export type OtpPurpose = 'register' | 'login' | 'password-reset';

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
  expiresIn: number;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface OtpRequest {
  email: string;
  purpose: OtpPurpose;
}

export interface OtpVerifyRequest {
  email: string;
  otpCode: string;
  purpose: OtpPurpose;
}

export interface GoogleOAuthInitResponse {
  authorizationUrl: string;
  state: string;
  codeVerifier?: string;
}

export interface AuthApiUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'user' | 'admin';
  provider: AuthProvider;
  otpVerified: boolean;
  emailVerified?: boolean;
  locale?: string;
  timezone?: string;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthSuccessResponse {
  user: AuthApiUser;
  tokens?: AuthTokens;
  requiresOtp?: boolean;
}
