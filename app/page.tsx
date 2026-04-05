'use client';

import Image from 'next/image';
import Link from 'next/link';
import ParallaxPanel from './components/ui/ParallaxPanel';
import Reveal from './components/ui/Reveal';
import { useAuthStore } from './store/authStore';

export default function Home() {
  const { user } = useAuthStore();
  const essentials = [
    { label: 'Capture', copy: 'Mobile-ready lesion upload with quality checks.' },
    { label: 'Detect', copy: 'Top-ranked skin conditions with confidence.' },
    { label: 'Explain', copy: 'Grad-CAM focus zones for clinician review.' },
  ];

  return (
    <div className="overflow-hidden pb-12">
      <section className="relative px-4 pb-10 pt-10 sm:pt-14">
        <div className="mesh-overlay pointer-events-none absolute inset-0 opacity-30" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[460px] -translate-x-1/2 bg-[radial-gradient(circle,rgba(255,239,246,.5),transparent_70%)] blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <Reveal className="relative mb-10">
            <div className="pointer-events-none absolute inset-x-0 top-4 text-center opacity-95">
              <h1 className="hero-outline-title">INTERACTIVE</h1>
            </div>
            <ParallaxPanel className="cinematic-frame relative mx-auto mt-16 min-h-[560px] max-w-5xl overflow-hidden rounded-[2.2rem]">
              <div className="absolute inset-0">
                <Image
                  src="/assets/skin-hero-static.svg"
                  alt="Skin detection hero"
                  fill
                  priority
                  className="object-cover object-center"
                />
              </div>

              <div className="absolute left-6 top-6 glass-pill rounded-full px-4 py-1 text-[11px] uppercase tracking-[0.13em]">
                skin detection intro
              </div>

              <div className="absolute bottom-8 left-6 right-6 flex flex-wrap items-center justify-between gap-3">
                <p className="max-w-xl text-sm text-[var(--text-1)]">Static intro visual showing facial mesh mapping and skin-detection context.</p>
                <div className="flex flex-wrap gap-3">
                  <Link href={user ? '/upload' : '/auth/login'} className="btn-lux px-7 py-3 text-xs uppercase tracking-[0.1em]">
                    {user ? 'Try analysis' : 'Start now'}
                  </Link>
                  <Link href={user ? '/history' : '/auth/register'} className="btn-ghost px-7 py-3 text-xs uppercase tracking-[0.1em]">
                    {user ? 'Open cases' : 'Create account'}
                  </Link>
                </div>
              </div>
            </ParallaxPanel>
          </Reveal>

          <Reveal delay={80}>
            <div className="grid gap-4 md:grid-cols-3">
              {essentials.map((item) => (
                <article key={item.label} className="premium-card rounded-2xl p-5">
                  <p className="label-caps mb-2">{item.label}</p>
                  <p className="text-sm text-[var(--text-1)]">{item.copy}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <Reveal variant="left">
            <article className="dashboard-panel rounded-3xl p-6">
              <p className="label-caps mb-3">Why it matters</p>
              <h2 className="mb-4 text-3xl font-semibold leading-tight text-[var(--text-0)]" style={{ fontFamily: 'var(--font-display)' }}>
                Fast triage signal,
                <br />
                transparent focus map.
              </h2>
              <p className="body-md max-w-2xl">
                SkinAI combines quick condition ranking with visual explanation overlays so clinicians can verify what the model sees before making decisions.
              </p>
            </article>
          </Reveal>

          <Reveal variant="right" delay={80}>
            <article className="dashboard-panel rounded-3xl p-6">
              <p className="label-caps mb-3">Core stack</p>
              <ul className="space-y-3 text-sm text-[var(--text-1)]">
                <li className="premium-card rounded-xl px-4 py-3">EfficientNet skin classifier</li>
                <li className="premium-card rounded-xl px-4 py-3">Grad-CAM explainability</li>
                <li className="premium-card rounded-xl px-4 py-3">FastAPI + Mongo-ready auth</li>
              </ul>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="px-4 pb-24 pt-6">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="premium-panel rounded-[2rem] p-10 text-center">
              <p className="label-caps mb-3">Clinical note</p>
              <h3 className="heading-md mb-2">AI output is decision support, not final diagnosis.</h3>
              <p className="body-md mx-auto mb-6 max-w-3xl">Use model predictions and heatmaps as a supporting layer under clinician supervision.</p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link href={user ? '/upload' : '/auth/login'} className="btn-lux px-8 py-3 text-xs uppercase tracking-[0.1em]">
                  {user ? 'Analyze image' : 'Sign in'}
                </Link>
                <Link href={user ? '/history' : '/auth/register'} className="btn-ghost px-8 py-3 text-xs uppercase tracking-[0.1em]">
                  {user ? 'Review history' : 'Create account'}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
