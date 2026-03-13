import { formatNumber, formatDate } from '../../utils/formatters';

export default function SerpResultCard({ result }) {
  return (
    <div className="flex gap-4 p-4 bg-slate-900/50 border border-slate-700/50 rounded-xl hover:border-slate-600/50 transition-all group">
      {/* Rank */}
      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-sm font-bold text-slate-400">
        {result.rank}
      </div>

      {/* Thumbnail */}
      <div className="flex-shrink-0 w-40 h-24 bg-slate-800 rounded-lg overflow-hidden relative">
        <div className="w-full h-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
          <svg className="w-8 h-8 text-slate-600" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </div>
        <span className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded">{result.duration}</span>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium text-slate-200 group-hover:text-blue-400 transition-colors truncate">{result.title}</h4>
        <p className="text-xs text-slate-400 mt-1">{result.channel}</p>
        <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
          <span>{formatNumber(result.viewCount)} views</span>
          <span>{formatNumber(result.likeCount)} likes</span>
          <span>{formatNumber(result.commentCount)} comments</span>
          <span>{formatDate(result.publishedDate)}</span>
        </div>
      </div>

      {/* Stats */}
      <div className="flex-shrink-0 text-right space-y-1">
        <p className="text-xs text-slate-400">Monthly Views</p>
        <p className="text-sm font-semibold text-blue-400">{formatNumber(result.estimatedMonthlyViews)}</p>
        <p className="text-xs text-slate-500">{formatNumber(result.subscriberCount)} subs</p>
      </div>
    </div>
  );
}
