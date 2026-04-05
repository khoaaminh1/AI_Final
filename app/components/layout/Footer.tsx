export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--line-soft)] bg-[rgba(214,223,238,0.55)] py-14 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-6 flex flex-wrap gap-2">
          {['Skin Detection', 'Explainable AI', 'FastAPI + Mongo-ready'].map((pill) => (
            <span key={pill} className="data-chip rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.11em]">
              {pill}
            </span>
          ))}
        </div>

        <div className="mb-10 grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <p className="label-caps mb-3">SkinAI</p>
            <p className="heading-md mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              Clean interface for skin AI triage.
            </p>
            <p className="body-md max-w-sm">
              Built for quick upload, ranked detection, and clear heatmap explanation.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text-2)]">Platform</h4>
            <ul className="space-y-2 text-sm text-[var(--text-1)]">
              <li className="cursor-default transition-colors hover:text-[var(--text-0)]">Image Analysis</li>
              <li className="cursor-default transition-colors hover:text-[var(--text-0)]">Risk Context</li>
              <li className="cursor-default transition-colors hover:text-[var(--text-0)]">Case History</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text-2)]">Trust</h4>
            <ul className="space-y-2 text-sm text-[var(--text-1)]">
              <li className="cursor-default transition-colors hover:text-[var(--text-0)]">Medical Disclaimer</li>
              <li className="cursor-default transition-colors hover:text-[var(--text-0)]">Privacy Policy</li>
              <li className="cursor-default transition-colors hover:text-[var(--text-0)]">Secure Auth Flow</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text-2)]">Research</h4>
            <ul className="space-y-2 text-sm text-[var(--text-1)]">
              <li className="cursor-default transition-colors hover:text-[var(--text-0)]">HAM10000 Dataset</li>
              <li className="cursor-default transition-colors hover:text-[var(--text-0)]">EfficientNet Backbone</li>
              <li className="cursor-default transition-colors hover:text-[var(--text-0)]">Grad-CAM</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-[var(--line-soft)] pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-[var(--text-2)]">
            © 2026 SkinAI · AI output is supportive, not a final diagnosis.
          </p>
          <p className="text-sm text-[var(--text-2)]">Designed with interactive 3D storytelling and concise clinical UX.</p>
        </div>
        <div className="mt-4">
          <p className="text-xs text-[var(--text-2)]/90">
            This interface does not provide medical treatment recommendations without clinician review.
          </p>
        </div>
      </div>
    </footer>
  );
}
