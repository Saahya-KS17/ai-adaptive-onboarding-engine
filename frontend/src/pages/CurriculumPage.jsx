import { useApp } from '../context/AppContext';
import EmptyState from '../components/ui/EmptyState';

const DIFFICULTY = { 3: { label: 'Advanced', color: '#f87171' }, 2: { label: 'Intermediate', color: '#f59e0b' }, 1: { label: 'Beginner', color: '#34d399' } };
const DURATION = { 3: '4–6 weeks', 2: '2–4 weeks', 1: '1–2 weeks' };

function ResourceCard({ skill, resources, gapLevel, index }) {
  const diff = DIFFICULTY[gapLevel] || DIFFICULTY[1];
  const dur = DURATION[gapLevel] || '2–3 weeks';

  return (
    <div className="glass-card resource-card" style={{ animationDelay: `${index * 0.06}s` }}>
      <div className="resource-card-header">
        <div>
          <h3 className="resource-skill-name">{skill}</h3>
          <div className="resource-badges">
            <span className="difficulty-badge" style={{ background: `${diff.color}15`, color: diff.color, border: `1px solid ${diff.color}25` }}>
              {diff.label}
            </span>
            <span className="duration-badge">⏱ {dur}</span>
          </div>
        </div>
        <div className="resource-card-icon">📖</div>
      </div>

      <div className="resource-list">
        <p className="resource-list-label">Recommended Resources</p>
        {resources.map((r, i) => (
          <div key={i} className="resource-item">
            <span className="resource-num">{i + 1}.</span>
            <span className="resource-name">{r}</span>
          </div>
        ))}
      </div>

      <button className="btn-outline btn-full">Start Learning →</button>
    </div>
  );
}

export default function CurriculumPage() {
  const { analysisData } = useApp();

  if (!analysisData) {
    return <EmptyState icon="📚" title="No curriculum yet" description="Run an analysis to get your personalized curated curriculum." />;
  }

  const { learning_path = [], resources = {}, skill_gaps = [] } = analysisData;
  const gapMap = Object.fromEntries(skill_gaps.map(g => [g.name, g.gap]));
  const withResources = learning_path.filter(s => resources[s]?.length > 0);
  const without = learning_path.filter(s => !resources[s]?.length);
  const totalResources = Object.values(resources).flat().length;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Curated Curriculum</h1>
        <p className="page-subtitle">Handpicked resources for each skill in your learning path.</p>
      </div>

      <div className="curriculum-stats">
        {[
          { label: `${learning_path.length} skills to learn`, color: '#a78bfa' },
          { label: `${totalResources} total resources`, color: '#60a5fa' },
          { label: `~${learning_path.length * 3} weeks total`, color: '#34d399' },
        ].map(s => (
          <span key={s.label} className="curriculum-stat" style={{ color: s.color, background: `${s.color}10`, borderColor: `${s.color}25` }}>
            {s.label}
          </span>
        ))}
      </div>

      <div className="resource-grid">
        {withResources.map((skill, i) => (
          <ResourceCard key={skill} skill={skill} resources={resources[skill]} gapLevel={gapMap[skill] || 1} index={i} />
        ))}
      </div>

      {without.length > 0 && (
        <div>
          <p className="section-label">Additional skills in your path</p>
          <div className="badge-cloud">
            {without.map(s => <span key={s} className="skill-tag">{s}</span>)}
          </div>
        </div>
      )}
    </div>
  );
}
