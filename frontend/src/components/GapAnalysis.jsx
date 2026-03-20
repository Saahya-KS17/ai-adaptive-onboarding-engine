export default function GapAnalysis({ gaps, reasoning }) {
  if (!gaps?.length) return null;

  const sorted = [...gaps].sort((a, b) => (b.gap || 0) - (a.gap || 0));

  // Tier gaps: Critical (>=2), Moderate (1)
  const critical = sorted.filter(g => g.gap >= 2);
  const moderate = sorted.filter(g => g.gap < 2);

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">Gap Assessment</h2>
        <p className="text-sm text-[var(--color-text-muted)] leading-relaxed max-w-xl">
          Skills ranked by severity. Critical gaps require multi-level improvement;
          moderate gaps need targeted refinement.
        </p>
      </div>

      {/* Critical Gaps */}
      {critical.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[var(--color-danger)]" />
            <p className="text-xs font-semibold text-[var(--color-danger)] uppercase tracking-wider">Critical — {critical.length} skill{critical.length > 1 ? 's' : ''}</p>
          </div>
          {critical.map((g, i) => (
            <GapRow key={g.name} gap={g} reasoning={reasoning?.[g.name]} delay={i} severity="critical" />
          ))}
        </div>
      )}

      {/* Moderate Gaps */}
      {moderate.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[var(--color-warning)]" />
            <p className="text-xs font-semibold text-[var(--color-warning)] uppercase tracking-wider">Moderate — {moderate.length} skill{moderate.length > 1 ? 's' : ''}</p>
          </div>
          {moderate.map((g, i) => (
            <GapRow key={g.name} gap={g} reasoning={reasoning?.[g.name]} delay={i} severity="moderate" />
          ))}
        </div>
      )}
    </div>
  );
}

function GapRow({ gap, reasoning, delay, severity }) {
  const barColor = severity === 'critical' ? 'var(--color-danger)' : 'var(--color-warning)';
  const pct = Math.min((gap.gap / 5) * 100, 100);

  return (
    <div
      className="surface-card p-5 animate-fade-up"
      style={{ animationDelay: `${delay * 0.06}s` }}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-[15px] font-semibold text-[var(--color-text-primary)]">{gap.name}</h3>
          {reasoning && (
            <p className="text-sm text-[var(--color-text-muted)] mt-1.5 leading-relaxed">{reasoning}</p>
          )}
        </div>
        <div className="shrink-0 text-right">
          <span className="text-lg font-bold tabular-nums" style={{ color: barColor }}>{gap.gap}</span>
          <span className="text-xs text-[var(--color-text-muted)] ml-1">/ 5</span>
        </div>
      </div>
      <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
        <div className="gap-bar h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: barColor }} />
      </div>
    </div>
  );
}
