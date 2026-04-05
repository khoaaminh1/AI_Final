'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useAuthStore } from '@/app/store/authStore';
import { MOCK_HISTORY, DISEASE_DATABASE } from '@/app/constants/mockData';
import Reveal from '@/app/components/ui/Reveal';

export default function HistoryPage() {
  const { user } = useAuthStore();
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all');

  const filteredHistory = useMemo(() => {
    return MOCK_HISTORY.filter((item) => {
      const topPred = item.predictions[0];
      const disease = DISEASE_DATABASE[topPred.code as keyof typeof DISEASE_DATABASE];
      if (!disease) return false;

      const searchMatch =
        disease.name.toLowerCase().includes(search.toLowerCase()) ||
        topPred.code.toLowerCase().includes(search.toLowerCase());

      const risk = disease.riskLevel.toLowerCase();
      const riskMatch =
        riskFilter === 'all' ||
        (riskFilter === 'low' && risk.includes('low')) ||
        (riskFilter === 'medium' && risk.includes('medium')) ||
        (riskFilter === 'high' && (risk.includes('high') || risk.includes('critical')));

      return searchMatch && riskMatch;
    });
  }, [riskFilter, search]);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="premium-panel rounded-3xl px-10 py-12 text-center">
          <p className="label-caps mb-4">Protected area</p>
          <h1 className="heading-md mb-3" style={{ fontFamily: 'var(--font-display)' }}>Authentication required</h1>
          <p className="body-md mb-6">Sign in to access longitudinal case history.</p>
          <Link href="/auth/login" className="btn-lux px-7 py-3 text-sm uppercase tracking-[0.08em]">
            Continue to sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 pb-20 pt-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 max-w-3xl">
          <p className="label-caps mb-4">Case chronology</p>
          <h1 className="heading-lg mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Longitudinal dermatology intelligence timeline.
          </h1>
          <p className="body-lg">
            Review prior analyses in a premium timeline board with confidence and risk context surfaced in one glance.
          </p>
        </Reveal>

        <Reveal>
          <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: 'Total analyses', value: MOCK_HISTORY.length },
              { label: 'Average confidence', value: '76.8%' },
              { label: 'Elevated risk cases', value: '1' },
              { label: 'Active days', value: '7' },
            ].map((stat, idx) => (
              <article key={idx} className="premium-card rounded-xl p-5">
                <p className="label-caps mb-2">{stat.label}</p>
                <p className="text-3xl font-semibold">{stat.value}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="dashboard-panel mb-10 grid gap-4 rounded-2xl p-4 sm:grid-cols-[1fr_auto_auto_auto]">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search disease name or class code"
              className="input-lux w-full px-4 py-3"
            />
            {([
              { key: 'all', label: 'All risk' },
              { key: 'medium', label: 'Medium' },
              { key: 'high', label: 'High+' },
            ] as const).map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => setRiskFilter(chip.key)}
                className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.1em] ${
                  riskFilter === chip.key ? 'btn-lux' : 'btn-ghost'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </Reveal>

        {filteredHistory.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredHistory.map((item, idx) => {
              const topPred = item.predictions[0];
              const disease = DISEASE_DATABASE[topPred.code as keyof typeof DISEASE_DATABASE];
              if (!disease) return null;

              const confidencePercent = Math.round(topPred.confidence * 100);
              const date = new Date(item.createdAt);
              const formattedDate = date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              });
              const formattedTime = date.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
              });

              const getRiskColor = (riskLevel: string) => {
                switch (riskLevel.toLowerCase()) {
                  case 'critical':
                  case 'very high':
                    return 'border-[rgba(194,165,173,.42)] text-[rgba(232,216,223,.95)]';
                  case 'high':
                    return 'border-[rgba(201,182,160,.42)] text-[rgba(233,221,207,.95)]';
                  case 'medium':
                    return 'border-[rgba(170,181,202,.42)] text-[rgba(218,224,236,.95)]';
                  default:
                    return 'border-[rgba(161,188,194,.42)] text-[rgba(208,229,232,.95)]';
                }
              };

              return (
                <Reveal key={item.id} delay={idx * 80}>
                  <Link href={`/result/${item.id}`} className="premium-card group block overflow-hidden rounded-2xl">
                    <div className="relative h-44 border-b border-[var(--line-soft)] bg-[linear-gradient(145deg,#141b27,#0b1018)]">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(222,231,241,.22),transparent_48%)] transition-opacity duration-300 group-hover:opacity-100 opacity-70" />
                      <div className="absolute bottom-4 left-4 rounded-full border border-[var(--line-soft)] px-3 py-1 text-xs uppercase tracking-[0.1em] text-[var(--text-1)]">
                        {topPred.code}
                      </div>
                      <div className="absolute right-4 top-4 rounded-full border border-[var(--line-soft)] bg-[rgba(10,14,23,.6)] px-3 py-1 text-xs text-[var(--text-0)]">
                        {confidencePercent}%
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="mb-2 text-xl font-semibold text-[var(--text-0)] transition-colors group-hover:text-white">{disease.name}</h3>
                      <p className="body-md mb-4">{disease.shortDescription}</p>

                      <div className={`mb-4 inline-flex rounded-full border px-3 py-1 text-xs uppercase tracking-[0.1em] ${getRiskColor(disease.riskLevel)}`}>
                        {disease.riskLevel} risk
                      </div>

                      <div className="grid grid-cols-2 gap-3 border-t border-[var(--line-soft)] pt-4 text-xs text-[var(--text-2)]">
                        <span>{formattedDate}</span>
                        <span className="text-right">{formattedTime}</span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <Reveal>
            <div className="premium-panel rounded-3xl py-16 text-center">
              <p className="label-caps mb-3">No matching records</p>
              <h3 className="heading-md mb-4" style={{ fontFamily: 'var(--font-display)' }}>Adjust your search or filters.</h3>
              <p className="body-md mx-auto mb-6 max-w-xl">Try broader criteria, or upload a new case to extend the chronology timeline.</p>
              <Link href="/upload" className="btn-lux px-8 py-3 text-sm uppercase tracking-[0.08em]">
                Open upload flow
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
}
