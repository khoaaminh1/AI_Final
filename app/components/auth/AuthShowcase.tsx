type AuthShowcaseProps = {
  heading: string;
  subheading: string;
  notes: string[];
};

export default function AuthShowcase({ heading, subheading, notes }: AuthShowcaseProps) {
  return (
    <aside className="auth-frame relative hidden overflow-hidden rounded-[2rem] p-9 lg:block">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(222,231,241,.25),transparent_38%),radial-gradient(circle_at_80%_75%,rgba(166,179,198,.24),transparent_36%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(222,231,241,.3),transparent_45%),radial-gradient(circle_at_84%_68%,rgba(187,198,214,.22),transparent_48%)]" />
      <div className="relative z-10">
        <p className="label-caps mb-5">Secure identity orchestration layer</p>
        <h1 className="mb-4 text-4xl font-semibold leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
          {heading}
        </h1>
        <p className="body-lg max-w-md">{subheading}</p>

        <div className="mt-10 space-y-4 border-l border-[var(--line-soft)] pl-5">
          {notes.map((note, i) => (
            <article key={note} className="premium-card rounded-xl p-4">
              <p className="label-caps mb-2">Sequence 0{i + 1}</p>
              <p className="text-sm text-[var(--text-1)]">{note}</p>
            </article>
          ))}
        </div>
      </div>
    </aside>
  );
}
