import SerpResultCard from './SerpResultCard';
import MetricCard from '../common/MetricCard';
import { formatNumber } from '../../utils/formatters';
import {
  EyeIcon,
  UserGroupIcon,
  ClockIcon,
  HandThumbUpIcon,
  ChatBubbleLeftIcon,
  CalendarIcon,
} from '@heroicons/react/24/outline';

export default function SerpAnalysisPanel({ data }) {
  if (!data) return null;

  const { results, metrics, contentGaps } = data;

  return (
    <div className="space-y-6">
      {/* SERP Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <MetricCard icon={EyeIcon} label="Avg Views" value={formatNumber(metrics.avgViews)} color="blue" />
        <MetricCard icon={UserGroupIcon} label="Avg Subscribers" value={formatNumber(metrics.avgSubscribers)} color="purple" />
        <MetricCard icon={ClockIcon} label="Avg Duration" value={metrics.avgDuration} color="green" />
        <MetricCard icon={CalendarIcon} label="Avg Video Age" value={metrics.avgVideoAge} color="orange" />
        <MetricCard icon={HandThumbUpIcon} label="Avg Likes" value={formatNumber(metrics.avgLikes)} color="blue" />
        <MetricCard icon={ChatBubbleLeftIcon} label="Avg Comments" value={formatNumber(metrics.avgComments)} color="purple" />
      </div>

      {/* Results */}
      <div>
        <h3 className="text-sm font-semibold text-slate-300 mb-3">Top 10 Ranking Videos</h3>
        <div className="space-y-2">
          {results.map(result => (
            <SerpResultCard key={result.rank} result={result} />
          ))}
        </div>
      </div>

      {/* Content Gaps */}
      <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-slate-300 mb-3">Content Gap Opportunities</h3>
        <ul className="space-y-2">
          {contentGaps.map((gap, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
              <span className="text-emerald-400 mt-0.5">•</span>
              {gap}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
