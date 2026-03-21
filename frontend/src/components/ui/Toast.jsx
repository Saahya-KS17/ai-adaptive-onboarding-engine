import { useApp } from '../../context/AppContext';

const ICONS = { success: '✅', error: '❌', info: 'ℹ️' };
const COLORS = {
  success: { bg: 'rgba(52,211,153,0.12)', border: 'rgba(52,211,153,0.3)', text: '#34d399' },
  error: { bg: 'rgba(248,113,113,0.12)', border: 'rgba(248,113,113,0.3)', text: '#f87171' },
  info: { bg: 'rgba(167,139,250,0.12)', border: 'rgba(167,139,250,0.3)', text: '#a78bfa' },
};

export default function Toast() {
  const { toast, dismissToast } = useApp();
  if (!toast) return null;

  const c = COLORS[toast.type] || COLORS.info;

  return (
    <div className="toast-wrap" style={{ background: c.bg, border: `1px solid ${c.border}` }}>
      <span className="toast-icon">{ICONS[toast.type]}</span>
      <span className="toast-msg" style={{ color: c.text }}>{toast.message}</span>
      <button className="toast-close" onClick={dismissToast} aria-label="Dismiss">✕</button>
    </div>
  );
}
