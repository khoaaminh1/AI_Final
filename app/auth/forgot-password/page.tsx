'use client';

import { useState } from 'react';
import Link from 'next/link';
import AuthShowcase from '@/app/components/auth/AuthShowcase';
import Reveal from '@/app/components/ui/Reveal';
import { useAuthStore } from '@/app/store/authStore';

export default function ForgotPasswordPage() {
  const { isLoading, requestOtp } = useAuthStore();
  const [email, setEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [localError, setLocalError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');
    try {
      await requestOtp({ email, purpose: 'password-reset' });
      setSubmitted(true);
    } catch {
      setLocalError('Password reset OTP endpoint is not active yet (architecture prepared).');
    }
  };

  return (
    <div className="min-h-screen px-4 py-10">
      <div className="mx-auto grid min-h-[78vh] max-w-7xl items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <AuthShowcase
          heading="Restore access through verified recovery."
          subheading="Password recovery follows an OTP-first flow designed for stronger identity verification and auditable account security."
          notes={[
            'OTP request contract is pre-defined at POST /auth/otp/request with purpose=password-reset.',
            'OTP verification contract is pre-defined at POST /auth/otp/verify before reset token issuance.',
            'MongoDB audit trail can capture reset attempts, timestamps, and provider context for security analytics.',
          ]}
        />

        <Reveal className="auth-frame flex items-center rounded-[2rem] px-6 py-8 sm:px-10">
          <div className="w-full">
            <p className="label-caps mb-4">Password reset</p>
            <h1 className="heading-md mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              Regain account access with verified email OTP.
            </h1>
            <p className="body-md mb-7">Request an OTP and validate identity before issuing password reset credentials.</p>

            {localError && (
              <div className="mb-4 rounded-xl border border-[rgba(194,165,173,.42)] bg-[rgba(44,30,36,.5)] p-3 text-sm text-[rgba(232,216,223,.95)]">
                {localError}
              </div>
            )}

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <p className="label-caps">Email address</p>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    required
                    className="input-lux w-full px-4 py-3"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading || !email}
                  className={`w-full px-7 py-3 text-sm uppercase tracking-[0.09em] ${isLoading || !email ? 'btn-ghost cursor-not-allowed' : 'btn-lux'}`}
                >
                  {isLoading ? 'Requesting OTP' : 'Request reset OTP'}
                </button>

                <p className="text-xs uppercase tracking-[0.11em] text-[var(--text-2)]">
                  Recovery flow prepared with request + verify contracts for password-reset purpose.
                </p>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="rounded-xl border border-[rgba(161,188,194,.42)] bg-[rgba(24,42,46,.52)] p-4 text-sm text-[rgba(208,229,232,.95)]">
                  Reset OTP requested for {email}. Enter the code below to continue.
                </div>

                <div className="rounded-xl border border-[var(--line-soft)] bg-[rgba(12,18,30,.55)] p-3">
                  <p className="mb-2 text-[10px] uppercase tracking-[0.12em] text-[var(--text-2)]">Step 2 · verify recovery OTP</p>
                  <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                    <input
                      type="text"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="Enter OTP code"
                      className="input-lux w-full px-4 py-3"
                    />

                    <button type="button" className="btn-ghost px-7 py-3 text-sm uppercase tracking-[0.09em]">
                      Verify OTP
                    </button>
                  </div>
                </div>

                <button type="button" onClick={() => setSubmitted(false)} className="text-sm text-[var(--accent-0)] transition-colors hover:text-white">
                  Use another email address
                </button>
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-4 text-sm text-[var(--text-1)]">
              <Link href="/auth/login" className="transition-colors hover:text-white">
                Back to sign in
              </Link>
              <Link href="/auth/register" className="transition-colors hover:text-white">
                Create account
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
