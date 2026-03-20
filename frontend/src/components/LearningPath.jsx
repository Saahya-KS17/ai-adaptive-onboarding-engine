const SKILL_DEPENDENCIES = {
  "Machine Learning": ["Python", "Statistics", "Data Preprocessing"],
  "Deep Learning": ["Machine Learning"],
  "Algorithms": ["Data Structures"],
  "Data Preprocessing": ["Python"],
  "Feature Engineering": ["Data Preprocessing"],
};

export default function LearningPath({ path, resources, resumeSkills = [] }) {
  if (!path?.length) return null;

  const resumeMap = {};
  (resumeSkills || []).forEach((s) => { resumeMap[s.name] = s.level; });

  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">Curriculum Roadmap</h2>
        <p className="text-sm text-[var(--color-text-muted)] leading-relaxed max-w-xl">
          Algorithmically generated sequence based on prerequisite dependencies.
          Prioritized to build foundational proficiency before advanced specialization.
        </p>
      </div>

      <div className="space-y-8 relative">
        {/* Continuous Line */}
        <div className="absolute left-[23px] top-4 bottom-4 w-px bg-[var(--color-border)] z-0" />

        {path.map((skill, idx) => {
          const stepResources = resources?.[skill] || [];
          const prerequisites = SKILL_DEPENDENCIES[skill] || [];
          const knownPrereqs = prerequisites.filter(p => resumeMap[p]);

          return (
            <div key={skill} className="relative z-10 pl-16 group">
              {/* Dot */}
              <div className="absolute left-0 top-1.5 w-[48px] h-[48px] rounded-full surface-section flex items-center justify-center border-[var(--color-border)] group-hover:border-[var(--color-accent)]/40 transition-colors shadow-lg shadow-black/50 overflow-hidden">
                <span className="text-[11px] font-bold text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] duration-300">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="surface-section p-6 md:p-8 animate-fade-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-[var(--color-text-primary)] tracking-wide">{skill}</h3>

                    {/* Logic Visibility: Prerequisites */}
                    {prerequisites.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2 items-center text-[10px] font-bold tracking-widest uppercase">
                        <p className="text-[var(--color-text-muted)]">Prerequisites:</p>
                        {prerequisites.map(p => (
                          <span
                            key={p}
                            className={`px-2 py-0.5 rounded-md border ${resumeMap[p] ? 'border-[var(--color-success)]/30 text-[var(--color-success)] bg-[var(--color-success)]/5' : 'border-[var(--color-border)] text-[var(--color-text-muted)]'}`}
                          >
                            {p}{resumeMap[p] ? ' (Known)' : ''}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="inline-flex shrink-0 px-3 py-1 bg-[var(--color-accent)]/5 border border-[var(--color-accent)]/15 rounded-md text-[10px] font-bold text-[var(--color-accent)] uppercase tracking-widest mt-1">
                    Target {idx + 1}
                  </div>
                </div>

                {/* Meta explanation */}
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-6">
                  {prerequisites.length > 0
                    ? `Algorithm detected dependency chain. Foundations ${knownPrereqs.length > 0 ? `verified: ${knownPrereqs.join(', ')}` : 'missing'}.`
                    : `Fundamental skill node. Essential for downstream specializations.`
                  }
                </p>

                {/* Resource Micro-Cards */}
                {stepResources.length > 0 && (
                  <div className="space-y-3">
                    <p className="text-[10px] font-bold text-[var(--color-text-muted)] uppercase tracking-widest">Recommended Training</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {stepResources.map((res, rIdx) => (
                        <div key={rIdx} className="surface-card p-4 border-[var(--color-border-subtle)] hover:border-[var(--color-accent-secondary)]/30 group/res transition-all">
                          <div className="flex items-start gap-3">
                            <div className="w-8 h-8 rounded-lg bg-[var(--color-accent-secondary)]/10 flex items-center justify-center shrink-0">
                              <svg className="w-4 h-4 text-[var(--color-accent-secondary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                              </svg>
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-[var(--color-text-primary)] group-hover/res:text-[var(--color-accent-secondary)] transition-colors line-clamp-2">{res}</p>
                              <p className="text-[11px] text-[var(--color-text-muted)] mt-1 uppercase tracking-wider font-bold">Training Module</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Philosophy Callout */}
      <div className="surface-section p-8 border-l-2 !border-[var(--color-accent-secondary)] bg-gradient-to-r from-[var(--color-accent-secondary)]/5 to-transparent">
        <h4 className="text-sm font-bold text-[var(--color-text-primary)] uppercase tracking-widest mb-2">Dependency Engine Logic</h4>
        <p className="text-xs text-[var(--color-text-muted)] leading-loose max-w-2xl">
          The roadmap above is not a random list. It is a topologically sorted sequence generated via Depth-First Search (DFS)
          on a Skill Dependency Graph. Shared primitives have been deduplicated, and verified foundation skills have
          been factored into the pruning logic to ensure a curated, high-efficiency trajectory.
        </p>
      </div>
    </div>
  );
}
