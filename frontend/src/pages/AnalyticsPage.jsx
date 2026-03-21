import { useApp } from '../context/AppContext';
import EmptyState from '../components/ui/EmptyState';
import GapBarChart from '../components/charts/GapBarChart';
import ProgressRing from '../components/ui/ProgressRing';
import { SkeletonGrid } from '../components/ui/LoadingSkeleton';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function AnalyticsPage() {
  const { analysisData, loading } = useApp();

  if (loading) {
    return <SkeletonGrid count={3} />;
  }

  if (!analysisData) {
    return <EmptyState icon="📊" title="No analytics data" description="Run an analysis first to view charts and metrics." />;
  }

  const { resume_skills = [], jd_skills = [], skill_gaps = [], learning_path = [], metrics } = analysisData;

  const totalGapPoints = skill_gaps.reduce((sum, g) => sum + (g.gap || 0), 0);
  const totalRequired  = jd_skills.length;
  const readiness      = totalRequired > 0
    ? Math.round(Math.max(0, (1 - totalGapPoints / (totalRequired * 5)) * 100))
    : 100;
  const readinessColor = readiness >= 70 ? '#34d399' : readiness >= 40 ? '#f59e0b' : '#f87171';
  const totalWeeks     = learning_path.length * 3;

  const trendData = [
    { week: 'Now',                               score: readiness },
    { week: `Wk ${Math.round(totalWeeks*0.25)}`, score: Math.min(100, readiness + 8) },
    { week: `Wk ${Math.round(totalWeeks*0.5)}`,  score: Math.min(100, readiness + 18) },
    { week: `Wk ${Math.round(totalWeeks*0.75)}`, score: Math.min(100, readiness + 28) },
    { week: `Wk ${totalWeeks}`,                  score: Math.min(100, readiness + 40) },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Analytics & Insights</h1>
        <p className="page-subtitle">Skill metrics, gap severity, and projected readiness trajectory.</p>
      </div>

      <div className="metrics-row">
        {[
          { label: 'Skills Extracted', value: metrics?.skills_extracted ?? resume_skills.length, color: '#a78bfa' },
          { label: 'Gaps Found',       value: metrics?.gap_count ?? skill_gaps.length,           color: '#f87171' },
          { label: 'Path Length',      value: metrics?.path_length ?? learning_path.length,      color: '#60a5fa' },
          { label: 'Wks to Ready',     value: `~${totalWeeks}`,                                  color: '#34d399' },
        ].map(m => (
          <div key={m.label} className="glass-card metric-card">
            <p className="metric-label">{m.label}</p>
            <p className="metric-value" style={{ color: m.color, textShadow: `0 0 16px ${m.color}40` }}>{m.value}</p>
          </div>
        ))}
      </div>

      <div className="analytics-split">
        <div className="glass-card chart-card ring-card">
          <p className="chart-title">Role Readiness</p>
          <div className="ring-wrap">
            <ProgressRing value={readiness} max={100} size={130} stroke={11} color={readinessColor}>
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: 28, fontWeight: 900, color: readinessColor }}>{readiness}</p>
                <p style={{ fontSize: 12, color: readinessColor, opacity: 0.7 }}>%</p>
              </div>
            </ProgressRing>
          </div>
          <p className="ring-note">{totalRequired} required skills at 5 proficiency levels</p>
        </div>

        <div className="glass-card chart-card analytics-bar">
          <h2 className="chart-title">Gap Severity by Skill</h2>
          <GapBarChart skillGaps={skill_gaps} />
        </div>
      </div>

      <div className="glass-card chart-card">
        <h2 className="chart-title">Projected Readiness Trajectory</h2>
        <p className="chart-subtitle">Following the recommended roadmap (~3 wks/skill)</p>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={trendData} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="week" tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: 'rgba(15,15,20,0.95)', border: '1px solid rgba(167,139,250,0.2)', borderRadius: 12, fontSize: 12, color: '#e5e7eb' }}
              formatter={(val) => [`${val}%`, 'Readiness Score']}
            />
            <Line type="monotone" dataKey="score" stroke="#a78bfa" strokeWidth={2.5}
              dot={{ r: 5, fill: '#a78bfa', strokeWidth: 0 }}
              activeDot={{ r: 7, fill: '#a78bfa', strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
