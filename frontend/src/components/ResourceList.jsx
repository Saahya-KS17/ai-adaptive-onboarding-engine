export default function ResourceList({ resources }) {
  if (!resources || !Object.keys(resources).length) return null;

  return (
    <div className="animate-fade-up stagger-5">
      <div className="glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10" />

        <div className="flex items-center gap-4 mb-8">
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 backdrop-blur-md">
            <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)]">Curated Curriculum</h2>
            <p className="text-sm font-medium text-[var(--color-text-secondary)]">Targeted resources to map identified gaps</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {Object.entries(resources).map(([skill, items]) => (
            <div key={skill} className="rounded-2xl glass-card p-5 hover:border-cyan-500/30 hover:shadow-[0_4px_15px_rgba(34,211,238,0.05)] transition-all duration-300">
              <h3 className="flex items-center gap-2 text-sm font-bold text-cyan-400 mb-4 pb-2 border-b border-[var(--color-border)]">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 8.25h15m-16.5 7.5h15m-1.8-13.5-3.9 19.5m-2.1-19.5-3.9 19.5" />
                </svg>
                {skill}
              </h3>
              <ul className="space-y-3">
                {items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 group/item cursor-pointer">
                    <svg className="w-4 h-4 mt-0.5 text-[var(--color-text-muted)] shrink-0 group-hover/item:text-cyan-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                    <span className="text-[14px] text-[var(--color-text-secondary)] group-hover/item:text-[var(--color-text-primary)] transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
