export default function DashboardSummary({ resumeSkills, jdSkills, skillGaps, metrics }) {
  const totalRequired = jdSkills?.length || 0;
  const totalResume = resumeSkills?.length || 0;
  const gapCount = skillGaps?.length || 0;
  const matchedCount = totalRequired - gapCount;
  const maxLevel = 5;

  const totalGapPoints = (skillGaps || []).reduce((sum, g) => sum + (g.gap || 0), 0);
  const readiness = totalRequired > 0
    ? Math.round(Math.max(0, (1 - totalGapPoints / (totalRequired * maxLevel)) * 100))
    : 100;

  const sortedGaps = [...(skillGaps || [])].sort((a, b) => (b.gap || 0) - (a.gap || 0));
  const criticalGap = sortedGaps[0] || null;
  const noGaps = gapCount === 0;

  const readinessColor = readiness >= 70 ? 'var(--color-accent)' : readiness >= 40 ? 'var(--color-warning)' : 'var(--color-danger)';

  return (
    <div className="space-y-16">
      {/* ── Hero: Readiness Score ────────────────── */}
      <div className="text-center" id="readiness-headline">
        {noGaps ? (
          <div className="py-12">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-[var(--color-success)]/10 border border-[var(--color-success)]/20">
              <svg className="w-4 h-4 text-[var(--color-success)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              <span className="text-xs font-semibold text-[var(--color-success)] uppercase tracking-wider">Full Match</span>
            </div>
            <h2 className="text-3xl font-bold text-[var(--color-text-primary)]">
              You meet all requirements for this role
            </h2>
            <p className="text-sm text-[var(--color-text-muted)] mt-3 max-w-md mx-auto">
              No measurable skill gaps were detected between your profile and the job description.
            </p>
          </div>
        ) : (
          <div className="py-12">
            <p className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-widest mb-6">
              Role Readiness Assessment
            </p>
            <div className="animate-count-up relative inline-block group">
              <div className="absolute inset-0 blur-2xl opacity-20 pointer-events-none transition-opacity duration-500 group-hover:opacity-40" style={{ backgroundColor: readinessColor }}></div>
              <span className="relative text-7xl md:text-8xl font-black tabular-nums tracking-tighter" style={{ color: readinessColor, textShadow: `0 0 30px ${readinessColor}40` }}>
                {readiness}
              </span>
              <span className="relative text-3xl md:text-4xl font-black" style={{ color: readinessColor, opacity: 0.6, textShadow: `0 0 20px ${readinessColor}30` }}>%</span>
            </div>
            <p className="text-base text-[var(--color-text-secondary)] mt-4 max-w-lg mx-auto leading-relaxed">
              {matchedCount} of {totalRequired} required competencies are covered.
              {gapCount === 1
                ? ` There is 1 skill gap to address.`
                : ` There are ${gapCount} skill gaps to address.`
              }
            </p>
            <p className="text-xs text-[var(--color-text-muted)] mt-2">
              Score based on gap severity across {totalRequired} skills at {maxLevel} proficiency levels
            </p>
          </div>
        )}
      </div>

      {/* ── Summary Metrics (single merged row) ──── */}
      {!noGaps && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <MetricCard label="Required Skills" value={totalRequired} color="var(--color-text-primary)" />
          <MetricCard label="Your Skills" value={totalResume} color="var(--color-accent)" />
          <MetricCard label="Gaps Found" value={gapCount} color="var(--color-warning)" />
          <MetricCard
            label="Largest Gap"
            value={criticalGap ? criticalGap.name : '—'}
            isText
            color="var(--color-danger)"
          />
          {metrics ? (
            <EfficiencyCard score={metrics.efficiency_score} />
          ) : (
            <MetricCard label="Efficiency" value="—" isText color="var(--color-text-muted)" />
          )}
        </div>
      )}
    </div>
  );
}

function MetricCard({ label, value, color, isText = false }) {
  return (
    <div className="group surface-card p-5 text-center transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(255,255,255,0.03)] cursor-default">
      <p className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-2 group-hover:text-[var(--color-text-secondary)] transition-colors">{label}</p>
      {isText
        ? <p className="text-sm font-bold truncate" style={{ color, textShadow: `0 0 10px ${color}30` }}>{value}</p>
        : <p className="text-3xl font-black tabular-nums animate-count-up" style={{ color, textShadow: `0 0 15px ${color}40` }}>{value}</p>
      }
    </div>
  );
}

function EfficiencyCard({ score }) {
  const pct = Math.round((score || 0) * 100);
  const color = pct >= 70 ? 'var(--color-accent)' : pct >= 40 ? 'var(--color-warning)' : 'var(--color-danger)';
  const label = pct >= 70 ? 'High' : pct >= 40 ? 'Moderate' : 'Low';

  return (
    <div className="group surface-card p-5 text-center transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(255,255,255,0.03)] cursor-default flex flex-col justify-between gap-3">
      <p className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider group-hover:text-[var(--color-text-secondary)] transition-colors">
        Efficiency Score
      </p>
      <p className="text-3xl font-black tabular-nums animate-count-up" style={{ color, textShadow: `0 0 15px ${color}40` }}>
        {pct}<span className="text-lg" style={{ opacity: 0.6 }}>%</span>
      </p>
      {/* Progress bar */}
      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, backgroundColor: color, boxShadow: `0 0 6px ${color}` }}
        />
      </div>
      <p className="text-[10px] font-medium uppercase tracking-wider" style={{ color, opacity: 0.8 }}>
        {label} Efficiency
      </p>
    </div>
  );
}

