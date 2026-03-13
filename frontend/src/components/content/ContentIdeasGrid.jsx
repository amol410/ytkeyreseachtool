import { useState, useMemo } from 'react';
import IdeaCard from './IdeaCard';

const TYPES = ['All', 'Tutorial', 'Listicle', 'Review', 'Comparison', 'How-To', 'Case Study', 'Vlog', 'Project'];

export default function ContentIdeasGrid({ ideas }) {
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => {
    if (filter === 'All') return ideas;
    return ideas.filter(i => i.type === filter);
  }, [ideas, filter]);

  if (!ideas?.length) return null;

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {TYPES.map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              filter === type
                ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:text-slate-200'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map(idea => (
          <IdeaCard key={idea.id} idea={idea} />
        ))}
      </div>
    </div>
  );
}
