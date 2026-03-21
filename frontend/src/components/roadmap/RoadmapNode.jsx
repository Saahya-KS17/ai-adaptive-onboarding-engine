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

export default function RoadmapNode({ skill, index, gapLevel = 1, resources = [], reasoning = '', resumeSkills = [] }) {
  const [open, setOpen] = useState(false);
  const prereqs  = SKILL_DEPENDENCIES[skill] || [];
  const resumeMap = Object.fromEntries(resumeSkills.map(s => [s.name, true]));
  const color    = GAP_COLORS[gapLevel] || '#a78bfa';
  const weeksEst = gapLevel === 3 ? '4–6 weeks' : gapLevel === 2 ? '2–4 weeks' : '1–2 weeks';

  return (
    <div className="roadmap-node animate-fade-up">
      {/* Node circle */}
      <div
        className="roadmap-circle"
        style={{ background: `${color}18`, borderColor: `${color}50`, boxShadow: `0 0 16px ${color}30` }}
      >
        <span className="roadmap-num" style={{ color }}>{String(index + 1).padStart(2, '0')}</span>
      </div>

      {/* Card */}
      <div className="glass-card roadmap-card">
        <button className="roadmap-card-header" onClick={() => setOpen(o => !o)}>
          <div className="roadmap-card-left">
            <div className="roadmap-header-row">
              <h3 className="roadmap-skill-name">{skill}</h3>
              <span
                className="roadmap-severity"
                style={{ background: `${color}18`, color, border: `1px solid ${color}30` }}
              >
                {GAP_LABELS[gapLevel] || 'Enhancement'}
              </span>
            </div>
            {reasoning && <p className="roadmap-reasoning">{reasoning}</p>}
            <p className="roadmap-est">⏱ Est. {weeksEst}</p>
          </div>
          <span className={`roadmap-chevron${open ? ' open' : ''}`}>▾</span>
        </button>

        {open && (
          <div className="roadmap-detail">
            {prereqs.length > 0 && (
              <div className="roadmap-prereqs">
                <p className="prereq-label">Prerequisites</p>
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

            {resources.length > 0 && (
              <div>
                <p className="prereq-label">Recommended Resources</p>
                <div className="resource-items">
                  {resources.map((r, i) => (
                    <div key={i} className="roadmap-resource">
                      <span className="roadmap-resource-dot">○</span>
                      <span className="roadmap-resource-name">{r}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
