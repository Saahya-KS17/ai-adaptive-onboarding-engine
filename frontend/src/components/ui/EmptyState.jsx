import { useApp } from '../../context/AppContext';

export default function EmptyState({
  icon = '🔬',
  title = 'No analysis yet',
  description = 'Upload your resume and job description to get started.',
}) {
  const { navigate } = useApp();
  return (
    <div className="empty-state">
      <div className="empty-icon animate-float">{icon}</div>
      <h2 className="empty-title">{title}</h2>
      <p className="empty-desc">{description}</p>
      <button onClick={() => navigate('upload')} className="btn-primary">
        Start Analysis →
      </button>
    </div>
  );
}
