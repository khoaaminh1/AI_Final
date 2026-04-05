'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useAuthStore } from '@/app/store/authStore';
import { usePathname, useRouter } from 'next/navigation';

export default function Header() {
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setCompact(y > 90);

      if (y > 150 && y > lastY.current + 4) {
        setHidden(true);
      } else if (y < lastY.current - 4) {
        setHidden(false);
      }

      lastY.current = y;
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    router.push('/auth/login');
  };

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${hidden ? '-translate-y-full' : 'translate-y-0'} ${
        scrolled
          ? 'border-b border-[var(--line-soft)] bg-[rgba(228,235,246,0.84)] backdrop-blur-2xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className={`mx-auto flex w-full max-w-7xl items-center justify-between px-6 transition-all duration-500 ${compact ? 'py-3.5' : 'py-5'}`}>
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative h-9 w-9 rounded-full border border-[var(--line-strong)] bg-[radial-gradient(circle_at_30%_30%,rgba(250,252,255,.9),rgba(172,185,210,.24),transparent_72%)] transition-transform duration-300 group-hover:scale-110">
            <span className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(217,229,246,.75)]" />
          </div>
          <div>
            <p className="label-caps">Interactive detection</p>
            <p className="text-lg font-semibold tracking-[0.01em]">SkinAI</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {[
            { href: '/', label: 'Home' },
            { href: '/upload', label: 'Analyze' },
            { href: '/history', label: 'History' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link-lux px-4 py-2 text-sm ${pathname === item.href ? 'is-active' : ''}`}
            >
              {item.label}
            </Link>
          ))}

          {!user ? (
            <>
              <Link href="/auth/login" className="btn-ghost px-5 py-2 text-sm">
                Log in
              </Link>
              <Link href="/auth/register" className="btn-lux px-5 py-2 text-sm uppercase tracking-[0.08em]">
                Start
              </Link>
            </>
          ) : (
            <button onClick={handleLogout} className="btn-ghost px-5 py-2 text-sm">
              Sign out
            </button>
          )}
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          {!user ? (
            <>
              <Link href="/auth/login" className="btn-ghost px-4 py-2 text-xs uppercase tracking-[0.1em]">
                Sign in
              </Link>
              <Link href="/auth/register" className="btn-lux px-4 py-2 text-xs uppercase tracking-[0.1em]">
                Join
              </Link>
            </>
          ) : (
            <button onClick={handleLogout} className="btn-ghost px-4 py-2 text-xs uppercase tracking-[0.1em]">
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
