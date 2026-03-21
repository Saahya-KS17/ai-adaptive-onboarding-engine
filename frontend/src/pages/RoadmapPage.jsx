import { useApp } from '../context/AppContext';
import EmptyState from '../components/ui/EmptyState';
import RoadmapNode from '../components/roadmap/RoadmapNode';

export default function RoadmapPage() {
  const { analysisData } = useApp();

  if (!analysisData) {
    return <EmptyState icon="🗺️" title="No roadmap yet" description="Run an analysis to generate your personalized learning roadmap." />;
  }

  const { learning_path = [], resources = {}, reasoning = {}, skill_gaps = [], resume_skills = [] } = analysisData;
  const gapMap = Object.fromEntries(skill_gaps.map(g => [g.name, g.gap]));

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Strategic Learning Roadmap</h1>
        <p className="page-subtitle">
          Topologically sorted via Depth-First Search on the skill dependency graph.
          Click any node to expand prerequisites and resources.
        </p>
      </div>

      <div className="roadmap-legend">
        {[
          { color: '#f87171', label: 'Critical gap' },
          { color: '#f59e0b', label: 'Moderate gap' },
          { color: '#34d399', label: 'Minor gap' },
          { color: '#a78bfa', label: 'Enhancement' },
        ].map(i => (
          <span key={i.label} className="legend-item">
            <span className="legend-dot" style={{ background: i.color }} />{i.label}
          </span>
        ))}
      </div>

      <div className="roadmap-timeline">
        <div className="timeline-line" />
        <div className="roadmap-nodes">
          {learning_path.map((skill, idx) => (
            <RoadmapNode
              key={skill}
              skill={skill}
              index={idx}
              gapLevel={gapMap[skill] || 1}
              resources={resources[skill] || []}
              reasoning={reasoning[skill] || ''}
              resumeSkills={resume_skills}
            />
          ))}
        </div>
      </div>

      <div className="glass-card callout-card">
        <p className="callout-title">Dependency Engine</p>
        <p className="callout-desc">
          This sequence is algorithmically ordered using DFS on a skill dependency graph.
          Foundational skills are placed first to maximize learning efficiency.
        </p>
      </div>
    </div>
  );
}
