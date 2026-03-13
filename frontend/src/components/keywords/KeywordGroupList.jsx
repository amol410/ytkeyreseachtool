import { useState } from 'react';
import { ChevronDownIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import DifficultyBadge from '../common/DifficultyBadge';
import { formatNumber } from '../../utils/formatters';

export default function KeywordGroupList({ clusters }) {
  const [expanded, setExpanded] = useState(new Set([0]));

  if (!clusters?.length) return null;

  const toggle = (i) => {
    const next = new Set(expanded);
    if (next.has(i)) next.delete(i);
    else next.add(i);
    setExpanded(next);
  };

  return (
    <div className="space-y-2">
      {clusters.map((cluster, i) => (
        <div key={i} className="bg-slate-900/50 border border-slate-700/50 rounded-xl overflow-hidden">
          <button
            onClick={() => toggle(i)}
            className="w-full flex items-center justify-between px-4 py-3 hover:bg-slate-800/30 transition-colors"
          >
            <div className="flex items-center gap-3">
              {expanded.has(i) ? <ChevronDownIcon className="w-4 h-4 text-slate-400" /> : <ChevronRightIcon className="w-4 h-4 text-slate-400" />}
              <span className="text-sm font-medium text-slate-200">{cluster.name}</span>
              <span className="text-xs text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full">{cluster.keywordCount} keywords</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span>Vol: {formatNumber(cluster.totalVolume)}</span>
              <DifficultyBadge score={cluster.avgDifficulty} size="sm" />
            </div>
          </button>
          {expanded.has(i) && (
            <div className="border-t border-slate-800/50 px-4 pb-3">
              {cluster.keywords.map((kw, j) => (
                <div key={j} className="flex items-center justify-between py-2 border-b border-slate-800/30 last:border-0">
                  <span className="text-sm text-slate-300">{kw.keyword}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-slate-400">{formatNumber(kw.searchVolume)}</span>
                    <DifficultyBadge score={kw.difficulty} showLabel={false} size="sm" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
