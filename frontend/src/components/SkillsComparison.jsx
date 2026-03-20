const LEVEL_LABELS = ['', 'Beginner', 'Elementary', 'Intermediate', 'Advanced', 'Expert'];

function LevelBar({ level, max = 5, colorClass }) {
  return (
    <div className="flex items-center gap-2 w-full max-w-[150px]">
      <div className="flex-1 flex gap-1">
        {Array.from({ length: max }).map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-all duration-500 overflow-hidden relative ${
              i < level ? colorClass + ' shadow-[0_0_8px_currentColor]' : 'bg-[var(--color-border)]'
            }`}
          >
            {i < level && <div className="absolute inset-0 bg-white/30" />}
          </div>
        ))}
      </div>
      <span className="text-[10px] font-bold uppercase tracking-wide text-right w-[65px] truncate" style={{color: `var(${colorClass.includes('blue') ? '--color-text-primary' : '--color-text-primary'})`}}>
        <span className="text-[var(--color-text-muted)]">{level}/5</span>
      </span>
    </div>
  );
}

export default function SkillsComparison({ resumeSkills, jdSkills }) {
  if (!resumeSkills?.length && !jdSkills?.length) return null;

  return (
    <div className="animate-fade-up stagger-1">
      <div className="glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10" />

        <div className="flex items-center gap-4 mb-8">
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 backdrop-blur-md">
            <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)]">Competency Matrix</h2>
            <p className="text-sm font-medium text-[var(--color-text-secondary)]">Candidate capabilities vs. structural requirements</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Resume skills */}
          <div>
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 mb-5">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              Your Profile
            </h3>
            <div className="space-y-4">
              {resumeSkills.map((s) => (
                <div key={s.name} className="flex flex-col gap-2 rounded-2xl glass-card px-5 py-4 hover:border-blue-500/30 hover:shadow-[0_4px_15px_rgba(59,130,246,0.05)] transition-all duration-300">
                  <span className="text-sm font-bold text-[var(--color-text-primary)]">{s.name}</span>
                  <LevelBar level={s.level} colorClass="bg-blue-500 text-blue-400" />
                </div>
              ))}
            </div>
          </div>

          {/* JD skills */}
          <div className="relative">
            {/* Divider for desktop */}
            <div className="hidden lg:block absolute -left-6 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[var(--color-border)] to-transparent" />
            
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8b5cf6] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#8b5cf6] animate-pulse" />
              Role Requirements
            </h3>
            <div className="space-y-4">
              {jdSkills.map((s) => (
                <div key={s.name} className="flex flex-col gap-2 rounded-2xl glass-card px-5 py-4 hover:border-[#8b5cf6]/30 hover:shadow-[0_4px_15px_rgba(139,92,246,0.05)] transition-all duration-300">
                  <span className="text-sm font-bold text-[var(--color-text-primary)]">{s.name}</span>
                  <LevelBar level={s.level} colorClass="bg-[#8b5cf6] text-[#8b5cf6]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
