import MetricCard from '../common/MetricCard';
import { formatNumber, formatCurrency } from '../../utils/formatters';
import {
  MagnifyingGlassIcon,
  BoltIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon,
} from '@heroicons/react/24/outline';

export default function KeywordMetrics({ data }) {
  if (!data) return null;

  const trendDelta = data.trendData?.length >= 2
    ? Math.round(((data.trendData[data.trendData.length - 1].volume - data.trendData[0].volume) / data.trendData[0].volume) * 100)
    : 0;

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      <MetricCard
        icon={MagnifyingGlassIcon}
        label="Search Volume"
        value={formatNumber(data.searchVolume)}
        color="blue"
        tooltip="Estimated monthly YouTube searches"
      />
      <MetricCard
        icon={BoltIcon}
        label="Difficulty"
        value={data.difficulty}
        color={data.difficulty > 60 ? 'red' : data.difficulty > 30 ? 'orange' : 'green'}
        tooltip="Keyword difficulty score (0-100)"
      />
      <MetricCard
        icon={CurrencyDollarIcon}
        label="CPC"
        value={formatCurrency(data.cpc)}
        color="purple"
        tooltip="Cost per click in YouTube ads"
      />
      <MetricCard
        icon={ChartBarIcon}
        label="Competition"
        value={data.competition}
        color={data.competition === 'High' ? 'red' : data.competition === 'Medium' ? 'yellow' : 'green'}
        tooltip="Advertiser competition level"
      />
      <MetricCard
        icon={ArrowTrendingUpIcon}
        label="Trend"
        value={data.trendDirection}
        delta={trendDelta}
        deltaLabel="vs 12mo ago"
        color={data.trendDirection === 'Rising' ? 'green' : data.trendDirection === 'Falling' ? 'red' : 'blue'}
        tooltip="Search volume trend direction"
      />
    </div>
  );
}
