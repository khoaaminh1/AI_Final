'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import AuthShowcase from '@/app/components/auth/AuthShowcase';
import Reveal from '@/app/components/ui/Reveal';
import { useAuthStore } from '@/app/store/authStore';

export default function RegisterPage() {
  const router = useRouter();
  const { register, loginWithGoogle, requestOtp, verifyOtp, isLoading, error } = useAuthStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [otpCode, setOtpCode] = useState('');
  const [otpRequested, setOtpRequested] = useState(false);
  const [localError, setLocalError] = useState('');
  const [localSuccess, setLocalSuccess] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    setLocalSuccess('');

    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setLocalError('Please fill in all fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setLocalError('Password must be at least 6 characters');
      return;
    }

    try {
      await register(formData.name, formData.email, formData.password);
      router.push('/upload');
    } catch {
      setLocalError('Registration failed. Please try again.');
    }
  };

  const handleGoogle = async () => {
    setLocalError('');
    setLocalSuccess('');
    try {
      await loginWithGoogle();
    } catch {
      setLocalError('Google OAuth endpoint is prepared but not active yet.');
    }
  };

  const handleRequestOtp = async () => {
    setLocalError('');
    setLocalSuccess('');

    if (!formData.email) {
      setLocalError('Provide your email before requesting OTP.');
      return;
    }

    try {
      await requestOtp({ email: formData.email, purpose: 'register' });
      setOtpRequested(true);
      setLocalSuccess('Verification OTP requested (mock/backend pending).');
    } catch {
      setLocalError('Unable to request OTP now.');
    }
  };

  const handleVerifyOtp = async () => {
    setLocalError('');
    setLocalSuccess('');

    if (!formData.email || !otpCode) {
      setLocalError('Email and OTP code are required for verification.');
      return;
    }

    try {
      await verifyOtp({ email: formData.email, otpCode, purpose: 'register' });
      setLocalSuccess('Email OTP verification successful.');
    } catch {
      setLocalError('OTP verification failed.');
    }
  };

  const displayError = localError || error;

  return (
    <div className="min-h-screen px-4 py-10">
      <div className="mx-auto grid min-h-[78vh] max-w-7xl items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <AuthShowcase
          heading="Create your secure diagnostic identity."
          subheading="A refined onboarding shell prepared for OAuth federation, OTP validation, and MongoDB-backed user lifecycle storage."
          notes={[
            'Provider metadata already supports both email-password and google-oauth identity providers.',
            'OTP request and verify steps are implemented in API contracts, store actions, and page interactions.',
            'Auth contracts are structured for session token exchange and account lifecycle policy controls.',
          ]}
        />

        <Reveal className="auth-frame flex items-center rounded-[2rem] px-6 py-8 sm:px-10">
          <div className="w-full">
            <p className="label-caps mb-4">Create account</p>
            <h1 className="heading-md mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              Start with secure, future-ready onboarding.
            </h1>
            <p className="body-md mb-7">Complete account setup with email now, while Google OAuth and OTP verification paths remain prepared for backend activation.</p>

            {displayError && (
              <div className="mb-4 rounded-xl border border-[rgba(194,165,173,.42)] bg-[rgba(44,30,36,.5)] p-3 text-sm text-[rgba(232,216,223,.95)]">
                {displayError}
              </div>
            )}

            {localSuccess && (
              <div className="mb-4 rounded-xl border border-[rgba(161,188,194,.42)] bg-[rgba(24,42,46,.52)] p-3 text-sm text-[rgba(208,229,232,.95)]">
                {localSuccess}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <p className="label-caps">Full name</p>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  className="input-lux w-full px-4 py-3"
                />
              </div>

              <div className="space-y-2">
                <p className="label-caps">Email address</p>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="input-lux w-full px-4 py-3"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                  className="input-lux w-full px-4 py-3"
                />
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  className="input-lux w-full px-4 py-3"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full px-7 py-3 text-sm uppercase tracking-[0.09em] ${isLoading ? 'btn-ghost cursor-not-allowed' : 'btn-lux'}`}
              >
                {isLoading ? 'Creating account' : 'Create account'}
              </button>
            </form>

            <div className="my-6 h-px bg-[linear-gradient(90deg,transparent,rgba(169,194,233,.28),transparent)]" />

            <div className="space-y-3">
              <button
                type="button"
                onClick={handleGoogle}
                className="btn-ghost flex w-full items-center justify-center gap-3 px-7 py-3 text-sm uppercase tracking-[0.09em]"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-[11px] font-semibold text-[#202124]">G</span>
                Continue with Google
              </button>

              <p className="text-xs uppercase tracking-[0.11em] text-[var(--text-2)]">
                OAuth callback target prepared at <span className="text-[var(--text-1)]">/auth/google/callback</span>
              </p>

              <div className="rounded-xl border border-[var(--line-soft)] bg-[rgba(12,18,30,.55)] p-3">
                <p className="mb-2 text-[10px] uppercase tracking-[0.12em] text-[var(--text-2)]">Optional step · email OTP verification</p>
                <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                <input
                  type="text"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="Enter registration OTP"
                  className="input-lux px-4 py-3"
                />
                <button type="button" onClick={handleVerifyOtp} className="btn-ghost px-6 py-3 text-xs uppercase tracking-[0.09em]">
                  Verify OTP
                </button>
                </div>
              </div>

              <button type="button" onClick={handleRequestOtp} className="text-sm text-[var(--accent-0)] transition-colors hover:text-white">
                {otpRequested ? 'Resend verification OTP' : 'Request email OTP'}
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-4 text-sm text-[var(--text-1)]">
              <Link href="/auth/login" className="transition-colors hover:text-white">
                Sign in instead
              </Link>
              <Link href="/" className="transition-colors hover:text-white">
                Back home
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
