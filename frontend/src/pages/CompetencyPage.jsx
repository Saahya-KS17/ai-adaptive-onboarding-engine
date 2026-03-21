import { useState } from 'react';
import { useApp } from '../context/AppContext';
import EmptyState from '../components/ui/EmptyState';
import SkillRadarChart from '../components/charts/SkillRadarChart';
import CompetencyHeatmap from '../components/charts/CompetencyHeatmap';

const DOMAINS = {
  All:      null,
  Cloud:    ['Docker', 'AWS', 'Kubernetes', 'GCP', 'Azure', 'Cloud'],
  Frontend: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Vue', 'Angular'],
  Backend:  ['Python', 'Node.js', 'Java', 'C++', 'REST', 'GraphQL', 'Express'],
  Data:     ['SQL', 'Machine Learning', 'Data Structures', 'Algorithms', 'Pandas'],
  DevOps:   ['CI/CD', 'Docker', 'Git', 'Linux', 'Terraform'],
};

export default function CompetencyPage() {
  const { analysisData } = useApp();
  const [activeDomain, setActiveDomain] = useState('All');

  if (!analysisData) {
    return <EmptyState icon="🎯" title="No competency data" description="Run an analysis first to view your competency matrix." />;
  }

  const { resume_skills = [], jd_skills = [] } = analysisData;

  const filterSkills = (skills) => {
    const keys = DOMAINS[activeDomain];
    if (!keys) return skills;
    return skills.filter(s => keys.some(k => s.name.toLowerCase().includes(k.toLowerCase())));
  };

  const filteredResume = filterSkills(resume_skills);
  const filteredJd     = filterSkills(jd_skills);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Competency Matrix</h1>
        <p className="page-subtitle">Radar overview and proficiency heatmap across skill domains.</p>
      </div>

      <div className="domain-filters">
        {Object.keys(DOMAINS).map(d => (
          <button key={d} onClick={() => setActiveDomain(d)}
            className={`domain-btn${activeDomain === d ? ' domain-btn-active' : ''}`}>
            {d}
          </button>
        ))}
      </div>

      <div className="glass-card chart-card">
        <h2 className="chart-title">Skill Coverage Radar</h2>
        <SkillRadarChart resumeSkills={filteredResume} jdSkills={filteredJd} />
      </div>

      <div className="glass-card chart-card">
        <h2 className="chart-title">Proficiency Heatmap</h2>
        <p className="chart-subtitle">Your current proficiency level per skill</p>
        <CompetencyHeatmap resumeSkills={filteredResume.length > 0 ? filteredResume : resume_skills} />
      </div>
    </div>
  );
}
