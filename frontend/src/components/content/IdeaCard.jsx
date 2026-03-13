import DifficultyBadge from '../common/DifficultyBadge';
import { formatNumber } from '../../utils/formatters';

const typeColors = {
  Tutorial: 'bg-blue-500/15 text-blue-400',
  Listicle: 'bg-purple-500/15 text-purple-400',
  Review: 'bg-orange-500/15 text-orange-400',
  Comparison: 'bg-yellow-500/15 text-yellow-400',
  'How-To': 'bg-emerald-500/15 text-emerald-400',
  'Case Study': 'bg-pink-500/15 text-pink-400',
  Vlog: 'bg-cyan-500/15 text-cyan-400',
  Project: 'bg-indigo-500/15 text-indigo-400',
};

export default function IdeaCard({ idea }) {
  return (
    <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-4 hover:border-blue-500/30 transition-all group">
      <div className="flex items-start justify-between mb-2">
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[idea.type] || 'bg-slate-700 text-slate-300'}`}>
          {idea.type}
        </span>
        <DifficultyBadge score={idea.difficulty} size="sm" />
      </div>

      <h4 className="text-sm font-medium text-slate-200 group-hover:text-blue-400 transition-colors mb-3 leading-snug">
        {idea.title}
      </h4>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>Est. views: <span className="text-slate-300 font-medium">{formatNumber(idea.estimatedViews)}</span></span>
        <span>{idea.suggestedLength}</span>
      </div>

      <div className="flex flex-wrap gap-1 mt-3">
        {idea.relatedKeywords.slice(0, 3).map((kw, i) => (
          <span key={i} className="text-[10px] px-1.5 py-0.5 bg-slate-800 text-slate-400 rounded">{kw}</span>
        ))}
      </div>
    </div>
  );
}
