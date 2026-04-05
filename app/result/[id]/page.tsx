'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuthStore } from '@/app/store/authStore';
import { DISEASE_DATABASE, MOCK_PREDICTION_RESULT } from '@/app/constants/mockData';
import Reveal from '@/app/components/ui/Reveal';

export default function ResultPage() {
  const { user } = useAuthStore();
  const [expandedDisease, setExpandedDisease] = useState<string | null>(null);
  const [animateBars, setAnimateBars] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimateBars(true), 150);
    return () => clearTimeout(timer);
  }, []);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="premium-panel rounded-3xl px-10 py-12 text-center">
          <p className="label-caps mb-4">Protected area</p>
          <h1 className="heading-md mb-3" style={{ fontFamily: 'var(--font-display)' }}>Authentication required</h1>
          <p className="body-md mb-6">Sign in to open AI analysis outcomes.</p>
          <Link href="/auth/login" className="btn-lux px-7 py-3 text-sm uppercase tracking-[0.08em]">
            Continue to sign in
          </Link>
        </div>
      </div>
    );
  }

  const topPredictions = MOCK_PREDICTION_RESULT.predictions.slice(0, 3);

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.7) return 'linear-gradient(90deg, #a8b6c9, #dee7f1)';
    if (confidence >= 0.5) return 'linear-gradient(90deg, #909bad, #c8d2e0)';
    return 'linear-gradient(90deg, #9e868f, #c2a5ad)';
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel.toLowerCase()) {
      case 'critical':
        return 'bg-[rgba(58,41,46,.45)] border-[rgba(194,165,173,.48)] text-[rgba(235,219,224,.95)]';
      case 'high':
        return 'bg-[rgba(61,53,45,.42)] border-[rgba(201,182,160,.44)] text-[rgba(231,221,208,.95)]';
      case 'medium':
        return 'bg-[rgba(53,58,71,.42)] border-[rgba(170,181,202,.45)] text-[rgba(218,224,236,.95)]';
      default:
        return 'bg-[rgba(46,63,66,.45)] border-[rgba(161,188,194,.44)] text-[rgba(209,229,233,.95)]';
    }
  };

  return (
    <div className="min-h-screen px-4 pb-24 pt-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-8 max-w-3xl">
          <p className="label-caps mb-4">Inference result</p>
          <h1 className="heading-lg mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Cinematic diagnostic intelligence board.
          </h1>
          <p className="body-lg">Confidence-ranked outcomes with elegant expansion choreography and clinically framed recommendations.</p>
        </Reveal>

        <Reveal delay={60} className="mb-6 flex flex-wrap gap-3">
          <button
            onClick={() => setSaved((v) => !v)}
            className={`rounded-full px-5 py-2 text-xs uppercase tracking-[0.1em] transition-all ${
              saved ? 'btn-lux' : 'btn-ghost'
            }`}
          >
            {saved ? 'Saved to history' : 'Save result'}
          </button>
          <Link href="/history" className="btn-ghost rounded-full px-5 py-2 text-xs uppercase tracking-[0.1em]">
            Open chronology
          </Link>
          <button type="button" className="btn-ghost rounded-full px-5 py-2 text-xs uppercase tracking-[0.1em]">
            Export summary (mock)
          </button>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal variant="left">
            <aside className="sticky top-28 space-y-5">
              <div className="dashboard-panel rounded-3xl p-5">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  <div className="aspect-square overflow-hidden rounded-2xl border border-[var(--line-soft)] bg-[linear-gradient(145deg,#121823,#0b1018)] p-3">
                    <p className="label-caps mb-2">Original</p>
                    <div className="h-full rounded-xl bg-[radial-gradient(circle_at_45%_36%,rgba(222,231,241,.2),transparent_38%),linear-gradient(160deg,#172435,#0b111b)]" />
                  </div>
                  <div className="aspect-square overflow-hidden rounded-2xl border border-[var(--line-soft)] bg-[linear-gradient(145deg,#121823,#0b1018)] p-3">
                    <p className="label-caps mb-2">Grad-CAM</p>
                    <div className="h-full rounded-xl bg-[radial-gradient(circle_at_48%_38%,rgba(194,165,173,.36),transparent_34%),radial-gradient(circle_at_58%_46%,rgba(201,182,160,.28),transparent_40%),radial-gradient(circle_at_40%_58%,rgba(161,188,194,.22),transparent_44%),linear-gradient(160deg,#172435,#0b111b)]" />
                  </div>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {[
                  ['Inference latency', '2.3s'],
                  ['Model confidence score', '94.2%'],
                  ['Signal explainability', 'Grad-CAM ready'],
                ].map((item) => (
                  <article key={item[0]} className="dashboard-panel rounded-xl p-4">
                    <p className="label-caps mb-2">{item[0]}</p>
                    <p className="text-xl font-semibold">{item[1]}</p>
                  </article>
                ))}
              </div>
            </aside>
          </Reveal>

          <div className="space-y-4">
            {topPredictions.map((pred, idx) => {
              const disease = DISEASE_DATABASE[pred.code as keyof typeof DISEASE_DATABASE];
              if (!disease) return null;

              const isExpanded = expandedDisease === pred.code;
              const confidencePercent = Math.round(pred.confidence * 100);

              return (
                <Reveal key={pred.code} delay={idx * 80}>
                  <article className="dashboard-panel overflow-hidden rounded-2xl transition-all duration-300 hover:border-[var(--line-strong)] hover:shadow-[var(--shadow-glow)]">
                    <button
                      onClick={() => setExpandedDisease(isExpanded ? null : pred.code)}
                      className="w-full px-6 py-5 text-left transition-colors duration-300 hover:bg-white/[0.03]"
                    >
                      <div className="mb-4 flex items-start justify-between gap-3">
                        <div>
                          <p className="label-caps mb-2">Rank 0{idx + 1}</p>
                          <h2 className="mb-2 text-2xl font-semibold">{disease.name}</h2>
                          <p className="body-md max-w-xl">{disease.shortDescription}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-3xl font-semibold text-[var(--text-0)]">{confidencePercent}%</p>
                          <p className="text-xs uppercase tracking-[0.1em] text-[var(--text-2)]">confidence</p>
                          <p className="mt-2 text-[10px] uppercase tracking-[0.12em] text-[var(--accent-0)]">
                            {isExpanded ? 'collapse details' : 'expand details'}
                          </p>
                        </div>
                      </div>

                      <div className="bar-track h-[9px]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: animateBars ? `${pred.confidence * 100}%` : '0%',
                            transition: 'width 1000ms cubic-bezier(0.16,1,0.3,1)',
                            transitionDelay: `${idx * 90}ms`,
                            background: getConfidenceColor(pred.confidence),
                            boxShadow: '0 0 18px rgba(193, 207, 226, 0.32), 0 0 0 1px rgba(214,224,236,.08)',
                          }}
                        />
                      </div>
                    </button>

                    <div
                      className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{ gridTemplateRows: isExpanded ? '1fr' : '0fr' }}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-[var(--line-soft)] bg-[rgba(12,18,31,.5)] px-6 py-6">
                          <div className="mb-5">
                            <p className="label-caps mb-2">Extended context</p>
                            <p className="body-md">{disease.fullDescription || disease.shortDescription}</p>
                          </div>

                          <div className="mb-5 flex flex-wrap items-center gap-3">
                            <span className={`rounded-full border px-4 py-1 text-sm font-medium ${getRiskColor(disease.riskLevel)}`}>
                              Risk: {disease.riskLevel}
                            </span>
                          </div>

                          <article className="rounded-xl border border-[rgba(184,191,205,.34)] bg-[rgba(34,40,51,.56)] p-4">
                            <p className="label-caps mb-2 text-[rgba(214,223,236,.95)]">Clinical recommendation</p>
                            <p className="text-sm leading-relaxed text-[rgba(206,216,231,.95)]">{disease.advice}</p>
                          </article>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}

            <Reveal delay={240} variant="soft">
              <article className="dashboard-panel rounded-2xl p-6">
                <p className="label-caps mb-4">Full distribution</p>
                <div className="space-y-3">
                  {MOCK_PREDICTION_RESULT.predictions.map((pred) => {
                    const disease = DISEASE_DATABASE[pred.code as keyof typeof DISEASE_DATABASE];
                    return (
                      <div key={pred.code} className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors duration-200 hover:bg-white/[0.03]">
                        <span className="text-[var(--text-1)]">{disease?.name}</span>
                        <span className="font-medium text-[var(--text-0)]">{(pred.confidence * 100).toFixed(1)}%</span>
                      </div>
                    );
                  })}
                </div>
              </article>
            </Reveal>

            <Reveal delay={280} variant="soft">
              <article className="dashboard-panel rounded-2xl p-6">
                <p className="label-caps mb-3">Interpretation note</p>
                <p className="body-md">
                  Grad-CAM heatmaps indicate model attention zones rather than direct pathology boundaries. Use with clinical context,
                  dermoscopic review, and specialist judgment.
                </p>
              </article>
            </Reveal>
          </div>
        </div>

        <Reveal delay={100} className="mt-10">
          <article className="premium-card rounded-2xl p-6">
            <p className="label-caps mb-2">Medical disclaimer</p>
            <p className="body-md">
              This AI output is informational and not a definitive diagnosis. Clinical decisions should always be validated by
              qualified healthcare professionals.
            </p>
          </article>
        </Reveal>

        <Reveal delay={180} className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/upload" className="btn-lux px-8 py-3 text-sm uppercase tracking-[0.08em]">
            Analyze another case
          </Link>
          <Link href="/history" className="btn-ghost px-8 py-3 text-sm uppercase tracking-[0.08em]">
            Open history
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
