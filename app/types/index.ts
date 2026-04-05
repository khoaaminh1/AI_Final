export interface User {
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
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

export interface PredictionResult {
  id: string;
  userId?: string;
  imageUrl: string;
  gradCamUrl: string;
  predictions: Array<{
    code: string;
    confidence: number;
    name: string;
  }>;
  createdAt: Date;
}

export interface DiseaseInfo {
  code: string;
  name: string;
  shortDescription: string;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Very High';
  advice: string;
  fullDescription?: string;
}

export * from './auth';
