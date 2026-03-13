import { getDifficultyInfo } from '../../utils/formatters';

export default function DifficultyBadge({ score, showLabel = true, size = 'md' }) {
  const { color, label, bgColor } = getDifficultyInfo(score);

  const sizeClasses = {
    sm: 'text-xs px-1.5 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3 py-1.5',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${sizeClasses[size]}`}
      style={{ backgroundColor: bgColor, color }}
    >
      <span className="font-bold">{score}</span>
      {showLabel && <span className="opacity-80">· {label}</span>}
    </span>
  );
}
