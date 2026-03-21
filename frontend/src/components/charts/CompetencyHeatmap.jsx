const LEVELS = [1, 2, 3, 4, 5];
const LEVEL_LABELS = ['Beginner', 'Novice', 'Intermediate', 'Advanced', 'Expert'];

function cellColor(skillLevel, col) {
  if (skillLevel === 0) return 'rgba(248,113,113,0.08)';
  if (col <= skillLevel) {
    const intensity = 0.1 + (col / 5) * 0.45;
    return `rgba(167,139,250,${intensity})`;
  }
  return 'rgba(255,255,255,0.03)';
}

export default function CompetencyHeatmap({ resumeSkills = [] }) {
  if (!resumeSkills || resumeSkills.length === 0) {
    return <div className="text-gray-500 text-sm py-4">No skills available to display matrix.</div>;
  }
  const skills = resumeSkills.slice(0, 12);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs border-collapse">
        <thead>
          <tr>
            <th className="text-left p-2 text-gray-500 font-semibold w-32">Skill</th>
            {LEVELS.map((l, i) => (
              <th key={l} className="p-2 text-center text-gray-500 font-semibold">
                <span className="hidden sm:block">{LEVEL_LABELS[i]}</span>
                <span className="sm:hidden">L{l}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {skills.map((skill, i) => (
            <tr key={skill.name} className={i % 2 === 0 ? '' : 'bg-white/[0.01]'}>
              <td className="p-2 text-gray-300 font-medium truncate max-w-[120px]" title={skill.name}>{skill.name}</td>
              {LEVELS.map(col => (
                <td key={col} className="p-1.5">
                  <div
                    className="w-full h-7 rounded-md transition-all duration-300 hover:scale-105 flex items-center justify-center"
                    style={{
                      background: cellColor(skill.level || 0, col),
                      border: col <= (skill.level || 0) ? '1px solid rgba(167,139,250,0.15)' : '1px solid rgba(255,255,255,0.04)',
                    }}
                    title={col <= (skill.level || 0) ? `${skill.name}: Level ${col}` : ''}
                  >
                    {col <= (skill.level || 0) && (
                      <span style={{ color: `rgba(167,139,250,${0.4 + col * 0.1})`, fontSize: 9 }}>✦</span>
                    )}
                  </div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
