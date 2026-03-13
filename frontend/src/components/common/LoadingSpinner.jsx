export function LoadingSpinner({ size = 'md', text }) {
  const sizes = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' };

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8">
      <svg className={`animate-spin ${sizes[size]} text-blue-500`} viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
      </svg>
      {text && <p className="text-sm text-slate-400">{text}</p>}
    </div>
  );
}

export function SkeletonLoader({ rows = 5, cols = 4 }) {
  return (
    <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl overflow-hidden animate-pulse">
      <div className="border-b border-slate-700/50 p-4">
        <div className="flex gap-8">
          {Array.from({ length: cols }, (_, i) => (
            <div key={i} className="h-3 bg-slate-700 rounded w-20" />
          ))}
        </div>
      </div>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="border-b border-slate-800/50 p-4">
          <div className="flex gap-8">
            {Array.from({ length: cols }, (_, j) => (
              <div key={j} className="h-3 bg-slate-800 rounded" style={{ width: `${60 + Math.random() * 60}px` }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function MetricSkeleton() {
  return (
    <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-4 animate-pulse">
      <div className="h-2.5 bg-slate-700 rounded w-16 mb-3" />
      <div className="h-6 bg-slate-800 rounded w-24 mb-2" />
      <div className="h-2 bg-slate-800 rounded w-12" />
    </div>
  );
}
