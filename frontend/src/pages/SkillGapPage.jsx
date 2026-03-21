import { useState } from 'react';
import { useApp } from '../context/AppContext';
import EmptyState from '../components/ui/EmptyState';
import SkillBadge from '../components/ui/SkillBadge';
import { SkeletonGrid } from '../components/ui/LoadingSkeleton';

const SEVERITY = {
  5: { label: 'Severe',   color: '#ef4444' },
  4: { label: 'High',     color: '#f97316' },
  3: { label: 'Critical', color: '#f87171' },
  2: { label: 'Moderate', color: '#f59e0b' },
  1: { label: 'Minor',    color: '#34d399' },
};

function GapCard({ skill, reasoning }) {
  const [open, setOpen] = useState(false);
  const sev = SEVERITY[skill.gap] || { label: 'Unknown', color: '#a78bfa' };

  return (
    <div className="glass-card gap-card">
      <button className="gap-card-header" onClick={() => setOpen(o => !o)}>
        <div className="gap-card-left">
          <span className="gap-dot" style={{ background: sev.color, boxShadow: `0 0 8px ${sev.color}80` }} />
          <span className="gap-name">{skill.name}</span>
        </div>
        <div className="gap-card-right">
          <span className="gap-severity-badge" style={{ background: `${sev.color}18`, color: sev.color, border: `1px solid ${sev.color}30` }}>
            {sev.label}
          </span>
          <span className={`gap-chevron${open ? ' open' : ''}`}>▾</span>
        </div>
      </button>
      {open && reasoning && (
        <div className="gap-reasoning">
          <div className="gap-reasoning-inner">
            <p className="gap-reasoning-label">AI Reasoning</p>
            <p className="gap-reasoning-text">{reasoning}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SkillGapPage() {
  const { analysisData, loading } = useApp();

  if (loading) {
    return <SkeletonGrid count={4} />;
  }

  if (!analysisData) {
    return <EmptyState icon="🔍" title="No gaps to show yet" description="Run an analysis first to see your skill gaps and AI reasoning." />;
  }

  const { resume_skills = [], jd_skills = [], skill_gaps = [], reasoning = {} } = analysisData;
  const gapNames = new Set(skill_gaps.map(g => g.name.toLowerCase()));
  const matched  = jd_skills.filter(s => !gapNames.has(s.name.toLowerCase()));

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Skill Gap Analysis</h1>
        <p className="page-subtitle">AI-powered comparison of your profile against job requirements.</p>
      </div>

      <div className="metrics-row">
        {[
          { label: 'Your Skills', value: resume_skills.length, color: '#a78bfa' },
          { label: 'Required',    value: jd_skills.length,    color: '#60a5fa' },
          { label: 'Matched',     value: matched.length,      color: '#34d399' },
          { label: 'Gaps',        value: skill_gaps.length,   color: '#f87171' },
        ].map(m => (
          <div key={m.label} className="glass-card metric-card">
            <p className="metric-label">{m.label}</p>
            <p className="metric-value" style={{ color: m.color, textShadow: `0 0 16px ${m.color}40` }}>{m.value}</p>
          </div>
        ))}
      </div>

      <div className="two-col-grid">
        <div>
          <h2 className="section-label section-label-green">✓ Skills you have</h2>
          <div className="skill-list">
            {matched.length > 0 ? matched.map(s => (
              <div key={s.name} className="glass-card skill-row">
                <span className="skill-dot skill-dot-green" />
                <span className="skill-row-name">{s.name}</span>
                <SkillBadge label={`Lvl ${s.level || 1}`} variant="known" showDot={false} />
              </div>
            )) : <p className="empty-list-msg">No matched skills found.</p>}
          </div>
        </div>
        <div>
          <h2 className="section-label section-label-red">⚠ Skills to develop</h2>
          <div className="skill-list">
            {skill_gaps.length > 0 ? skill_gaps.map(g => (
              <GapCard key={g.name} skill={g} reasoning={reasoning[g.name]} />
            )) : <p className="empty-list-msg">No skill gaps — perfect match! 🎉</p>}
          </div>
        </div>
      </div>

      <div>
        <h2 className="section-label">All Your Skills</h2>
        <div className="badge-cloud">
          {resume_skills.map(s => (
            <SkillBadge key={s.name} label={`${s.name} · L${s.level || 1}`} variant={gapNames.has(s.name.toLowerCase()) ? 'partial' : 'known'} />
          ))}
        </div>
      </div>
    </div>
  );
}
