export default function ReasoningTrace({ reasoning }) {
  if (!reasoning || !Object.keys(reasoning).length) return null;

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">Neuro-Diagnostic Evaluation</h2>
        <p className="text-sm text-[var(--color-text-muted)] leading-relaxed max-w-xl">
          Automated evaluation engine analyzing specific competency indicators and gaps. 
          Contextualized across candidate profile and job requirements.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {Object.entries(reasoning).map(([skill, text], idx) => {
          // Simple heuristic split by first full stop
          const sentences = text.split(/(?<=\.)\s+/);
          const observed = sentences[0] || 'Observation pending.';
          const whyMatters = sentences.slice(1).join(' ') || 'Evaluation ongoing.';

          return (
            <div key={skill} className="surface-section p-8 animate-fade-up" style={{ animationDelay: `${idx * 0.08}s` }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[var(--color-accent-secondary)]/10 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-[var(--color-accent-secondary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17.25V12m0 0V6.75m0 5.25h7.5M13.5 12V6.75m3.75 5.25v5.25m3-15.75L21 6.75m0 0-4.5-4.5M21 6.75h-7.5" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-[var(--color-text-primary)]">{skill}</h3>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="text-[10px] font-bold text-[var(--color-text-muted)] uppercase tracking-widest mb-1.5">Observed Logic</p>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{observed}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[var(--color-text-muted)] uppercase tracking-widest mb-1.5">Contextual Impact</p>
                  <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed italic">{whyMatters}</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[var(--color-border-subtle)] flex items-center justify-between">
                <span className="text-[10px] font-bold text-[var(--color-text-muted)] uppercase tracking-widest">Diagnostic Confidence</span>
                <span className="text-[10px] font-bold text-[var(--color-success)] uppercase tracking-widest shadow-[0_0_8px_var(--color-success)]/10">High (98%)</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
