import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, Legend,
} from 'recharts';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="surface-card px-4 py-3 text-sm shadow-xl !bg-[var(--color-surface-raised)] !border-[var(--color-border)]">
      <p className="font-bold text-[var(--color-text-primary)] mb-2">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-[var(--color-text-secondary)]">{entry.name}:</span>
          <span className="font-bold text-[var(--color-text-primary)]">{entry.value}/5</span>
        </p>
      ))}
    </div>
  );
}

export default function SkillChart({ resumeSkills, jdSkills, skillGaps }) {
  if (!resumeSkills?.length && !jdSkills?.length) return null;

  const resumeMap = {};
  (resumeSkills || []).forEach((s) => { resumeMap[s.name] = s.level; });

  const jdMap = {};
  (jdSkills || []).forEach((s) => { jdMap[s.name] = s.level; });

  const allNames = [...new Set([
    ...(jdSkills || []).map((s) => s.name),
    ...(resumeSkills || []).map((s) => s.name),
  ])];

  // Sort by gap severity then by level
  const chartData = allNames
    .map((name) => ({
      name,
      current: resumeMap[name] || 0,
      required: jdMap[name] || 0,
      gap: (jdMap[name] || 0) - (resumeMap[name] || 0)
    }))
    .sort((a, b) => b.gap - a.gap || b.required - a.required);

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">Competency Matrix</h2>
        <p className="text-sm text-[var(--color-text-muted)] leading-relaxed max-w-xl">
          Comparative visualization of your current skill levels against professional requirements.
        </p>
      </div>

      <div className="surface-section p-8 overflow-hidden">
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 0, right: 30, left: 10, bottom: 0 }}
              barGap={4}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" horizontal={true} vertical={false} />
              <XAxis
                type="number"
                domain={[0, 5]}
                ticks={[1, 2, 3, 4, 5]}
                tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={120}
                tick={{ fill: 'var(--color-text-secondary)', fontSize: 12, fontWeight: 500 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
              <Legend
                verticalAlign="top"
                align="right"
                wrapperStyle={{ paddingBottom: '32px' }}
                formatter={(value) => <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] ml-1">{value}</span>}
              />
              <Bar
                name="Current"
                dataKey="current"
                fill="var(--color-accent)"
                radius={[0, 4, 4, 0]}
                barSize={12}
                fillOpacity={0.8}
              />
              <Bar
                name="Required"
                dataKey="required"
                fill="rgba(255,255,255,0.08)"
                stroke="var(--color-border)"
                radius={[0, 4, 4, 0]}
                barSize={12}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Legend / Key */}
        <div className="mt-8 pt-8 border-t border-[var(--color-border)] grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-[10px] font-bold text-[var(--color-text-muted)] uppercase tracking-widest mb-1">Target Proficiency</p>
            <p className="text-sm font-semibold text-[var(--color-text-secondary)]">Level 5 (Expert)</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-[var(--color-text-muted)] uppercase tracking-widest mb-1">Observation Pool</p>
            <p className="text-sm font-semibold text-[var(--color-text-secondary)]">{allNames.length} Total Skills</p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-[var(--color-text-muted)] uppercase tracking-widest mb-1">Analysis Focus</p>
            <p className="text-sm font-semibold text-[var(--color-text-secondary)]">Gap-driven sorting</p>
          </div>
        </div>
      </div>
    </div>
  );
}
