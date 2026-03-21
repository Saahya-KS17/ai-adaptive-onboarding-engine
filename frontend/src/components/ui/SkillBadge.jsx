const VARIANTS = {
  known:    { dot: '#34d399', bg: 'rgba(52,211,153,0.1)',  border: 'rgba(52,211,153,0.25)',  text: '#34d399' },
  gap:      { dot: '#f87171', bg: 'rgba(248,113,113,0.1)', border: 'rgba(248,113,113,0.25)', text: '#f87171' },
  partial:  { dot: '#f59e0b', bg: 'rgba(245,158,11,0.1)',  border: 'rgba(245,158,11,0.25)',  text: '#f59e0b' },
  neutral:  { dot: '#9ca3af', bg: 'rgba(156,163,175,0.08)', border: 'rgba(156,163,175,0.15)', text: '#9ca3af' },
  accent:   { dot: '#a78bfa', bg: 'rgba(167,139,250,0.1)', border: 'rgba(167,139,250,0.25)', text: '#a78bfa' },
};

export default function SkillBadge({ label, variant = 'neutral', showDot = true }) {
  const v = VARIANTS[variant] || VARIANTS.neutral;
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
      style={{ background: v.bg, border: `1px solid ${v.border}`, color: v.text }}
    >
      {showDot && (
        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: v.dot }} />
      )}
      {label}
    </span>
  );
}
