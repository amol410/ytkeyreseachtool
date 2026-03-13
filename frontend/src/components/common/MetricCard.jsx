import { ArrowTrendingUpIcon, ArrowTrendingDownIcon, MinusIcon } from '@heroicons/react/24/outline';

export default function MetricCard({ icon: Icon, label, value, delta, deltaLabel, color = 'blue', tooltip }) {
  const colorClasses = {
    blue: 'from-blue-500/10 to-blue-600/5 border-blue-500/20 hover:border-blue-500/40',
    purple: 'from-purple-500/10 to-purple-600/5 border-purple-500/20 hover:border-purple-500/40',
    green: 'from-emerald-500/10 to-emerald-600/5 border-emerald-500/20 hover:border-emerald-500/40',
    red: 'from-red-500/10 to-red-600/5 border-red-500/20 hover:border-red-500/40',
    orange: 'from-orange-500/10 to-orange-600/5 border-orange-500/20 hover:border-orange-500/40',
    yellow: 'from-yellow-500/10 to-yellow-600/5 border-yellow-500/20 hover:border-yellow-500/40',
  };

  const iconColorClasses = {
    blue: 'text-blue-400', purple: 'text-purple-400', green: 'text-emerald-400',
    red: 'text-red-400', orange: 'text-orange-400', yellow: 'text-yellow-400',
  };

  return (
    <div className={`relative group bg-gradient-to-br ${colorClasses[color]} border rounded-xl p-4 transition-all duration-300 hover:shadow-lg`} title={tooltip}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</p>
          <p className="text-2xl font-bold text-slate-100 mt-1">{value}</p>
          {delta !== undefined && (
            <div className={`flex items-center gap-1 mt-2 text-xs ${delta > 0 ? 'text-emerald-400' : delta < 0 ? 'text-red-400' : 'text-slate-400'}`}>
              {delta > 0 ? <ArrowTrendingUpIcon className="w-3.5 h-3.5" /> : delta < 0 ? <ArrowTrendingDownIcon className="w-3.5 h-3.5" /> : <MinusIcon className="w-3.5 h-3.5" />}
              <span>{Math.abs(delta)}%</span>
              {deltaLabel && <span className="text-slate-500">{deltaLabel}</span>}
            </div>
          )}
        </div>
        {Icon && <Icon className={`w-8 h-8 ${iconColorClasses[color]} opacity-60`} />}
      </div>
    </div>
  );
}
