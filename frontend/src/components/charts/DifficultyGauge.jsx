import { getDifficultyInfo } from '../../utils/formatters';

export default function DifficultyGauge({ score, size = 180 }) {
  const { color, label } = getDifficultyInfo(score);
  const radius = (size - 20) / 2;
  const cx = size / 2;
  const cy = size / 2 + 10;

  // Semi-circle from 180 to 0 degrees
  const circumference = Math.PI * radius;
  const progress = (score / 100) * circumference;
  const offset = circumference - progress;

  const recommendations = {
    Easy: 'Great opportunity! Low competition means your content can rank quickly.',
    Medium: 'Moderate competition. Quality content with good SEO can rank here.',
    Hard: 'High competition. You\'ll need strong authority and exceptional content.',
    'Super Hard': 'Very competitive. Consider targeting related long-tail keywords instead.',
  };

  return (
    <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-6">
      <h3 className="text-sm font-semibold text-slate-300 mb-4">Keyword Difficulty</h3>
      <div className="flex flex-col items-center">
        <svg width={size} height={size / 2 + 30} viewBox={`0 0 ${size} ${size / 2 + 30}`}>
          {/* Background arc */}
          <path
            d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
            fill="none"
            stroke="#334155"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Progress arc */}
          <path
            d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
          />
          {/* Score text */}
          <text x={cx} y={cy - 15} textAnchor="middle" className="text-3xl font-bold" fill="#f1f5f9">{score}</text>
          <text x={cx} y={cy + 5} textAnchor="middle" className="text-xs" fill={color}>{label}</text>
        </svg>
        <p className="text-xs text-slate-400 text-center mt-2 max-w-xs">{recommendations[label]}</p>
      </div>
    </div>
  );
}
