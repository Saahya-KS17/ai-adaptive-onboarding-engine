import { useState } from 'react';

const SKILL_DEPENDENCIES = {
  'Machine Learning': ['Python', 'Statistics'],
  'Deep Learning': ['Machine Learning'],
  'Algorithms': ['Data Structures'],
  'Kubernetes': ['Docker'],
  'CI/CD': ['Docker', 'Git'],
  'AWS': ['Cloud basics'],
};

const GAP_COLORS = { 3: '#f87171', 2: '#f59e0b', 1: '#34d399' };
const GAP_LABELS = { 3: 'Critical', 2: 'Moderate', 1: 'Minor' };

/** Intelligently format resources that are raw URLs vs plain text queries */
function parseResource(r, skill) {
  if (typeof r === 'string' && r.startsWith('http')) {
    try {
      const url = new URL(r);
      const host = url.hostname.replace('www.', '');
      return { href: r, label: `Access ${skill} Material on ${host}` };
    } catch {
      return { href: r, label: 'View External Resource' };
    }
  }
  return {
    href: `https://www.google.com/search?q=${encodeURIComponent(r)}`,
    label: r
  };
}

export default function RoadmapNode({
  skill, index, total, gapLevel = 1, resources = [], reasoning = '',
  resumeSkills = [], side = 'right',
}) {
  const [open, setOpen] = useState(false);
  const prereqs = SKILL_DEPENDENCIES[skill] || [];
  const resumeMap = Object.fromEntries(resumeSkills.map(s => [s.name, true]));
  const color = GAP_COLORS[gapLevel] || '#a78bfa';
  const weeksEst = gapLevel === 3 ? '4–6 weeks' : gapLevel === 2 ? '2–4 weeks' : '1–2 weeks';
  const isRight = side === 'right';

  return (
    <div
      className={`tree-node ${isRight ? 'tree-node-right' : 'tree-node-left'}`}
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      {/* Horizontal branch connector */}
      <div className="tree-branch" style={{ background: `linear-gradient(${isRight ? '90deg' : '270deg'}, ${color}50, ${color}15)` }} />

      {/* Circle on trunk */}
      <button
        className="tree-circle"
        style={{ background: `${color}20`, borderColor: color, boxShadow: `0 0 18px ${color}35` }}
        onClick={() => setOpen(o => !o)}
        aria-label={`Expand ${skill} details`}
      >
        <span className="tree-circle-num" style={{ color }}>
          {String(index + 1).padStart(2, '0')}
        </span>
      </button>

      {/* Card */}
      <div className={`glass-card tree-card ${open ? 'tree-card-open' : ''}`}>
        <button className="tree-card-header" onClick={() => setOpen(o => !o)}>
          <div className="tree-card-title-row">
            <h3 className="tree-card-skill">{skill}</h3>
            <span
              className="tree-card-severity"
              style={{ background: `${color}18`, color, border: `1px solid ${color}35` }}
            >
              {GAP_LABELS[gapLevel] || 'Enhancement'}
            </span>
          </div>
          {reasoning && <p className="tree-card-reasoning">{reasoning}</p>}
          <p className="tree-card-est">⏱ Est. {weeksEst}</p>
        </button>

        {open && (
          <div className="tree-card-detail">
            {/* Prerequisites */}
            {prereqs.length > 0 && (
              <div className="tree-detail-section">
                <p className="tree-detail-label">Prerequisites</p>
                <div className="prereq-badges">
                  {prereqs.map(p => (
                    <span
                      key={p}
                      className="prereq-badge"
                      style={resumeMap[p]
                        ? { background: 'rgba(52,211,153,0.1)', color: '#34d399', border: '1px solid rgba(52,211,153,0.25)' }
                        : { background: 'rgba(255,255,255,0.04)', color: '#6b7280', border: '1px solid rgba(255,255,255,0.08)' }
                      }
                    >
                      {p} {resumeMap[p] ? '✓' : ''}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Resources — clickable */}
            {resources.length > 0 && (
              <div className="tree-detail-section">
                <p className="tree-detail-label">Recommended Resources</p>
                <div className="tree-resource-list">
                  {resources.map((r, i) => {
                    const parsed = parseResource(r, skill);
                    return (
                      <a
                        key={i}
                        href={parsed.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tree-resource-link"
                      >
                        <span className="tree-resource-icon">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <polyline points="15 3 21 3 21 9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                          </svg>
                        </span>
                        <span className="tree-resource-name">{parsed.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
