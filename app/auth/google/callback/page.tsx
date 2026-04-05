'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Reveal from '@/app/components/ui/Reveal';
import { useAuthStore } from '@/app/store/authStore';

export default function GoogleCallbackPage() {
  const router = useRouter();
  const { completeGoogleCallback, isLoading, error, setError } = useAuthStore();

  useEffect(() => {
    let active = true;

    const handleCallback = async () => {
      const params = new URLSearchParams(window.location.search);
      const code = params.get('code') ?? '';
      const state = params.get('state') ?? '';

      if (!code || !state) {
        setError('Missing OAuth callback parameters.');
        return;
      }

      try {
        await completeGoogleCallback(code, state);
        if (active) router.replace('/upload');
      } catch {
        if (active) {
          setTimeout(() => router.replace('/auth/login'), 1800);
        }
      }
    };

    handleCallback();

    return () => {
      active = false;
    };
  }, [completeGoogleCallback, router, setError]);

  return (
    <div className="min-h-screen px-4 py-14">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="auth-frame rounded-[2rem] p-10 text-center">
            <p className="label-caps mb-4">OAuth callback</p>
            <h1 className="heading-md mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Completing Google sign-in handshake.
            </h1>
            <p className="body-md">
              {error
                ? 'Google sign-in could not be completed. Redirecting to secure login.'
                : isLoading
                ? 'Verifying authorization code and establishing your secure session.'
                : 'Preparing your diagnostic workspace.'}
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}