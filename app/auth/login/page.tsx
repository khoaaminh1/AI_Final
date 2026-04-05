'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Reveal from '@/app/components/ui/Reveal';
import { useAuthStore } from '@/app/store/authStore';

export default function LoginPage() {
  const router = useRouter();
  const { login, loginWithGoogle, requestOtp, verifyOtp, isLoading, error } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpRequested, setOtpRequested] = useState(false);
  const [localError, setLocalError] = useState('');
  const [localSuccess, setLocalSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    setLocalSuccess('');

    if (!email || !password) {
      setLocalError('Please fill in all fields');
      return;
    }

    try {
      await login(email, password);
      router.push('/upload');
    } catch {
      setLocalError('Login failed. Please try again.');
    }
  };

  const handleGoogle = async () => {
    setLocalError('');
    setLocalSuccess('');
    try {
      await loginWithGoogle();
    } catch {
      setLocalError('Google login endpoint is not active yet. Architecture is prepared.');
    }
  };

  const handleRequestOtp = async () => {
    setLocalError('');
    setLocalSuccess('');

    if (!email) {
      setLocalError('Enter your email to request an OTP code.');
      return;
    }

    try {
      await requestOtp({ email, purpose: 'login' });
      setOtpRequested(true);
      setLocalSuccess('OTP code requested. Check your email (mock/backend pending).');
    } catch {
      setLocalError('Could not request OTP right now.');
    }
  };

  const handleVerifyOtp = async () => {
    setLocalError('');
    setLocalSuccess('');

    if (!email || !otpCode) {
      setLocalError('Email and OTP code are required.');
      return;
    }

    try {
      await verifyOtp({ email, otpCode, purpose: 'login' });
      router.push('/upload');
    } catch {
      setLocalError('OTP verification failed.');
    }
  };

  const displayError = localError || error;

  return (
    <div className="min-h-screen px-4 py-10">
      <div className="mx-auto flex min-h-[78vh] max-w-7xl items-center justify-center">
        <Reveal className="auth-frame w-full max-w-[420px] rounded-[1.75rem] px-6 py-8 sm:px-8">
          <div className="w-full">
            <p className="label-caps mb-3 text-center">skinai access</p>
            <h1 className="mb-1 text-center text-3xl font-semibold text-[var(--text-0)]" style={{ fontFamily: 'var(--font-display)' }}>
              Log in
            </h1>
            <p className="mb-7 text-center text-sm text-[var(--text-2)]">Simple access. Fast clinical workflow.</p>

            {displayError && (
              <div className="mb-4 rounded-xl border border-[rgba(206,106,121,.34)] bg-[rgba(255,241,244,.9)] p-3 text-sm text-[rgba(124,44,58,.95)]">
                {displayError}
              </div>
            )}

            {localSuccess && (
              <div className="mb-4 rounded-xl border border-[rgba(74,156,166,.38)] bg-[rgba(237,252,255,.94)] p-3 text-sm text-[rgba(19,90,102,.95)]">
                {localSuccess}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="space-y-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="input-lux w-full px-4 py-3"
                />
              </div>

              <div className="space-y-2">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="input-lux w-full px-4 py-3"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full px-7 py-3 text-sm uppercase tracking-[0.08em] ${isLoading ? 'btn-ghost cursor-not-allowed' : 'btn-lux'}`}
              >
                {isLoading ? 'Logging in' : 'Log in'}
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

              <details className="rounded-xl border border-[var(--line-soft)] bg-[rgba(255,255,255,.72)] p-3">
                <summary className="cursor-pointer text-[10px] uppercase tracking-[0.12em] text-[var(--text-2)]">
                  Optional · Email OTP verification
                </summary>
                <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
                  <input
                    type="text"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    placeholder="OTP code"
                    className="input-lux px-4 py-3"
                  />
                  <button type="button" onClick={handleVerifyOtp} className="btn-ghost px-6 py-3 text-xs uppercase tracking-[0.09em]">
                    Verify
                  </button>
                </div>
              </details>

              <button type="button" onClick={handleRequestOtp} className="text-sm text-[var(--accent-0)] transition-colors hover:text-[var(--accent-1)]">
                {otpRequested ? 'Resend OTP code' : 'Request OTP via email'}
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-4 text-sm text-[var(--text-1)]">
              <Link href="/auth/forgot-password" className="transition-colors hover:text-[var(--text-0)]">
                Forgot password
              </Link>
              <Link href="/auth/register" className="transition-colors hover:text-[var(--text-0)]">
                Create account
              </Link>
              <Link href="/" className="transition-colors hover:text-[var(--text-0)]">
                Back home
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
