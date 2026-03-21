export default function GlassCard({ children, className = '', glow = null, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`glass-card ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={glow ? { '--glow-color': glow } : {}}
    >
      {children}
    </div>
  );
}
