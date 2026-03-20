export default function LearningPath({ path }) {
  if (!path?.length) return null;

  return (
    <div className="animate-fade-up stagger-3">
      <div className="glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10" />

        <div className="flex items-center gap-4 mb-8">
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 backdrop-blur-md">
            <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)]">Strategic Roadmap</h2>
            <p className="text-sm font-medium text-[var(--color-text-secondary)]">Optimized sequence to overcome deficiencies</p>
          </div>
        </div>

        <div className="relative pl-2 md:pl-4">
          {/* Connecting line */}
          <div className="absolute left-[27px] md:left-[35px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-emerald-500 via-emerald-500/20 to-transparent" />

          <div className="space-y-4">
            {path.map((step, idx) => (
              <div key={step} className="relative flex items-center gap-5 md:gap-6 group/item">
                {/* Step number node */}
                <div className="relative z-10 flex items-center justify-center w-10 h-10 -ml-1 shrink-0 rounded-full bg-[var(--color-surface-overlay)] border-[3px] border-[var(--color-surface-raised)] ring-2 ring-emerald-500/30 group-hover/item:ring-emerald-400 group-hover/item:border-emerald-500/20 transition-all duration-300">
                  <span className="text-sm font-bold text-emerald-400">{idx + 1}</span>
                </div>
                {/* Step content */}
                <div className="flex-1 rounded-2xl glass-card px-5 py-4 group-hover/item:border-emerald-500/30 group-hover/item:shadow-[0_4px_15px_rgba(16,185,129,0.05)] group-hover/item:translate-x-1 transition-all duration-300">
                  <p className="text-[15px] font-semibold text-[var(--color-text-primary)]">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
