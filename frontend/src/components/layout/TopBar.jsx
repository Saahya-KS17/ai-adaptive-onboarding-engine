const BREADCRUMBS = {
  home:       { label: 'Home',                icon: '🏠' },
  upload:     { label: 'Upload & Analyze',    icon: '📂' },
  gaps:       { label: 'Skill Gap Analysis',  icon: '🔍' },
  competency: { label: 'Competency Matrix',   icon: '🎯' },
  analytics:  { label: 'Analytics',           icon: '📊' },
  roadmap:    { label: 'Strategic Roadmap',   icon: '🗺️' },
  curriculum: { label: 'Curated Curriculum',  icon: '📚' },
};

export default function TopBar({ activePage }) {
  const crumb = BREADCRUMBS[activePage] || { label: 'Dashboard', icon: '⚡' };
  return (
    <header className="topbar">
      <div className="topbar-crumb">
        <span>{crumb.icon}</span>
        <span className="topbar-sep">/</span>
        <span className="topbar-label">{crumb.label}</span>
      </div>
      <div className="topbar-accent-line" />
    </header>
  );
}
