export default function CompetitionBar({ level }) {
  const levels = { Low: 1, Medium: 2, High: 3 };
  const colors = { Low: '#10b981', Medium: '#f59e0b', High: '#ef4444' };
  const fill = levels[level] || 1;

  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5">
        {[1, 2, 3].map(i => (
          <div
            key={i}
            className="w-3 h-3 rounded-sm"
            style={{ backgroundColor: i <= fill ? colors[level] : '#334155' }}
          />
        ))}
      </div>
      <span className="text-xs" style={{ color: colors[level] }}>{level}</span>
    </div>
  );
}
