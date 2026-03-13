import KeywordMetrics from './KeywordMetrics';
import TrendChart from '../charts/TrendChart';
import DifficultyGauge from '../charts/DifficultyGauge';

export default function KeywordOverview({ data }) {
  if (!data) return null;

  return (
    <div className="space-y-4">
      <KeywordMetrics data={data} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <TrendChart data={data.trendData} title="Search Volume Trend (12 Months)" />
        </div>
        <DifficultyGauge score={data.difficulty} />
      </div>
    </div>
  );
}
