function GapBadge({ gap }) {
  const isDanger = gap >= 2;
  const colors = isDanger
    ? 'bg-[var(--color-danger)]/15 text-[var(--color-danger)] border border-[var(--color-danger)]/20 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
    : 'bg-[var(--color-warning)]/15 text-[var(--color-warning)] border border-[var(--color-warning)]/20 shadow-[0_0_10px_rgba(245,158,11,0.2)]';

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${colors} backdrop-blur-sm`}>
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75 12 3m0 0 3.75 3.75M12 3v18" />
      </svg>
      {gap} Level{gap > 1 ? 's' : ''} Deficit
    </span>
  );
}

export default function GapAnalysis({ gaps }) {
  if (!gaps?.length) return null;

  return (
    <div className="animate-fade-up stagger-2">
      <div className="glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10" />
        
        <div className="flex items-center gap-4 mb-8">
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/30 backdrop-blur-md">
            <svg className="w-6 h-6 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)]">Critical Skill Gaps</h2>
            <p className="text-sm font-medium text-[var(--color-text-secondary)]">{gaps.length} areas requiring immediate focus</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {gaps.map((g) => (
            <div
              key={g.name}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl glass-card px-5 py-4 hover:border-amber-500/30 hover:shadow-[0_4px_15px_rgba(245,158,11,0.05)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <span className="text-sm font-semibold text-[var(--color-text-primary)]">{g.name}</span>
              <GapBadge gap={g.gap} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
