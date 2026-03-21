import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip, Legend
} from 'recharts';

export default function SkillRadarChart({ resumeSkills = [], jdSkills = [] }) {
  if (!resumeSkills.length && !jdSkills.length) {
    return <div className="text-gray-500 text-sm text-center py-10">No skills to display.</div>;
  }
  // Build unified domain data
  const allNames = [...new Set([...resumeSkills.map(s => s.name), ...jdSkills.map(s => s.name)])].slice(0, 10);

  const resumeMap = Object.fromEntries(resumeSkills.map(s => [s.name, s.level || 1]));
  const jdMap    = Object.fromEntries(jdSkills.map(s => [s.name, s.level || 1]));

  const data = allNames.map(name => ({
    subject: name.length > 10 ? name.slice(0, 10) + '…' : name,
    You: resumeMap[name] || 0,
    Required: jdMap[name] || 0,
  }));

  return (
    <ResponsiveContainer width="100%" height={340}>
      <RadarChart data={data} margin={{ top: 10, right: 20, left: 20, bottom: 10 }}>
        <PolarGrid stroke="rgba(255,255,255,0.07)" />
        <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 11, fontWeight: 600 }} />
        <PolarRadiusAxis angle={90} domain={[0, 5]} tick={{ fill: '#6b7280', fontSize: 9 }} tickCount={4} />
        <Radar name="You" dataKey="You" stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.2} strokeWidth={2} dot={{ r: 3, fill: '#a78bfa' }} />
        <Radar name="Required" dataKey="Required" stroke="#60a5fa" fill="#60a5fa" fillOpacity={0.15} strokeWidth={2} dot={{ r: 3, fill: '#60a5fa' }} />
        <Legend wrapperStyle={{ fontSize: 12, color: '#9ca3af', paddingTop: 12 }} />
        <Tooltip
          contentStyle={{ background: 'rgba(15,15,20,0.95)', border: '1px solid rgba(167,139,250,0.2)', borderRadius: 12, fontSize: 12, color: '#e5e7eb' }}
          cursor={false}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
