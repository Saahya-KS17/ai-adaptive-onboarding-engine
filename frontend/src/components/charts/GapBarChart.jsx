import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';

const COLORS = { 5: '#ef4444', 4: '#f97316', 3: '#f87171', 2: '#f59e0b', 1: '#34d399' };
const LABELS = { 5: 'Severe', 4: 'High', 3: 'Critical', 2: 'Moderate', 1: 'Minor' };

export default function GapBarChart({ skillGaps = [] }) {
  if (!skillGaps || skillGaps.length === 0) {
    return <div className="text-gray-500 text-sm text-center py-10">No gap data available.</div>;
  }
  const data = skillGaps.map(g => ({
    name: g.name.length > 12 ? g.name.slice(0, 12) + '…' : g.name,
    gap: g.gap || 1,
    fill: COLORS[g.gap] || '#a78bfa',
    severity: LABELS[g.gap] || 'Unknown',
  }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 10 }} barCategoryGap="30%">
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
        <XAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis domain={[0, 5]} tick={{ fill: '#6b7280', fontSize: 10 }} axisLine={false} tickLine={false} tickCount={4} />
        <Tooltip
          contentStyle={{ background: 'rgba(15,15,20,0.95)', border: '1px solid rgba(167,139,250,0.2)', borderRadius: 12, fontSize: 12, color: '#e5e7eb' }}
          cursor={{ fill: 'rgba(255,255,255,0.03)' }}
          formatter={(val, _, props) => [props.payload.severity, 'Severity']}
        />
        <Bar dataKey="gap" radius={[6, 6, 0, 0]}>
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.fill} style={{ filter: `drop-shadow(0 0 6px ${entry.fill}60)` }} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
