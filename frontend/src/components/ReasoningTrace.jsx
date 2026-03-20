import { useState } from 'react';

function AccordionItem({ skill, text }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl glass-card overflow-hidden transition-all duration-300 hover:border-purple-500/30 hover:shadow-[0_4px_15px_rgba(168,85,247,0.05)]">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-5 py-4 text-left group"
      >
        <span className="text-[15px] font-semibold text-[var(--color-text-primary)] group-hover:text-purple-400 transition-colors">{skill}</span>
        <div className={`p-1 rounded-full transition-all duration-300 ${open ? 'bg-purple-500/20 rotate-180' : 'bg-[var(--color-border)]'}`}>
          <svg className={`w-4 h-4 transition-colors ${open ? 'text-purple-400' : 'text-[var(--color-text-muted)]'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </button>
      <div
        className="overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
        style={{ maxHeight: open ? '300px' : '0px', opacity: open ? 1 : 0 }}
      >
        <div className="px-5 pb-5 text-[14px] leading-relaxed text-[var(--color-text-secondary)]">
          <div className="h-px w-full bg-gradient-to-r from-[var(--color-border)] to-transparent mb-4" />
          {text}
        </div>
      </div>
    </div>
  );
}

export default function ReasoningTrace({ reasoning }) {
  if (!reasoning || !Object.keys(reasoning).length) return null;

  return (
    <div className="animate-fade-up stagger-4">
      <div className="glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 -z-10" />

        <div className="flex items-center gap-4 mb-8">
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 backdrop-blur-md">
            <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)]">AI Diagnostics</h2>
            <p className="text-sm font-medium text-[var(--color-text-secondary)]">Neural evaluation of individual competencies</p>
          </div>
        </div>

        <div className="space-y-3">
          {Object.entries(reasoning).map(([skill, text]) => (
            <AccordionItem key={skill} skill={skill} text={text} />
          ))}
        </div>
      </div>
    </div>
  );
}
