import { useState } from 'react';
import { useApp } from '../../context/AppContext';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: '🏠', protected: false },
  { id: 'upload', label: 'Upload', icon: '📂', protected: false },
  { id: 'gaps', label: 'Skill Gaps', icon: '🔍', protected: true },
  { id: 'competency', label: 'Competency', icon: '🎯', protected: true },
  { id: 'analytics', label: 'Analytics', icon: '📊', protected: true },
  { id: 'roadmap', label: 'Roadmap', icon: '🗺️', protected: true },
  { id: 'curriculum', label: 'Curriculum', icon: '📚', protected: true },
];

export default function Sidebar({ activePage, analysisReady }) {
  const [expanded, setExpanded] = useState(true);
  const { navigate, showToast } = useApp();

  function handleNavClick(item) {
    if (item.protected && !analysisReady) {
      showToast('Run analysis first to unlock this page 🔒', 'info', 3000);
      return;
    }
    navigate(item.id);
  }

  return (
    <aside className={`sidebar${expanded ? ' sidebar-expanded' : ' sidebar-collapsed'}`}>
      {/* Logo / toggle */}
      <button className="sidebar-logo" onClick={() => setExpanded(e => !e)}>
        <div className="sidebar-logo-container">
          <span className="sidebar-logo-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '18px', height: '18px' }}>
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
          </span>
        </div>
        {expanded && <span className="sidebar-logo-text">OnboardIQ</span>}
      </button>

      {/* Nav */}
      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => {
          const locked = item.protected && !analysisReady;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item)}
              title={locked ? 'Run analysis to unlock' : item.label}
              className={`sidebar-item${isActive ? ' sidebar-item-active' : ''}${locked ? ' sidebar-item-locked' : ''}`}
            >
              <span className="sidebar-item-icon">{item.icon}</span>
              {expanded && (
                <>
                  <span className="sidebar-item-label">{item.label}</span>
                  {locked && <span className="sidebar-lock">🔒</span>}
                  {!locked && item.protected && analysisReady && (
                    <span className="sidebar-ready-dot" />
                  )}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Analysis status footer */}
      {expanded && analysisReady && (
        <div className="sidebar-footer">
          <p className="sidebar-footer-label">Status</p>
          <p className="sidebar-footer-value" style={{ color: '#34d399' }}>✓ Analysis Ready</p>
        </div>
      )}
    </aside>
  );
}
