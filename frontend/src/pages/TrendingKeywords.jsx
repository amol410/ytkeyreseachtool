import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/layout/PageHeader';
import DataTable from '../components/common/DataTable';
import DifficultyBadge from '../components/common/DifficultyBadge';
import TrendSparkline from '../components/common/TrendSparkline';
import TrendChart from '../components/charts/TrendChart';
import ExportButton from '../components/common/ExportButton';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { formatNumber, formatCurrency } from '../utils/formatters';
import { getTrending } from '../services/keywordService';
import { CATEGORIES } from '../utils/constants';

const columns = [
  {
    key: 'keyword', label: 'Keyword', sortable: true,
    render: (val, row) => (
      <div className="flex items-center gap-2">
        <span className="text-slate-200 font-medium">{val}</span>
        {row.isBreakout && (
          <span className="text-[10px] px-1.5 py-0.5 bg-red-500/15 text-red-400 rounded-full font-bold animate-pulse">BREAKOUT</span>
        )}
      </div>
    )
  },
  { key: 'category', label: 'Category', sortable: true, render: (val) => <span className="text-xs px-2 py-0.5 bg-slate-800 text-slate-400 rounded-full">{val}</span> },
  { key: 'volume', label: 'Volume', sortable: true, align: 'right', render: (val) => <span className="text-slate-300">{formatNumber(val)}</span> },
  {
    key: 'growthRate', label: 'Growth', sortable: true, align: 'right',
    render: (val) => <span className="text-emerald-400 font-medium">+{val}%</span>
  },
  {
    key: 'velocity', label: 'Velocity', sortable: true,
    render: (val) => {
      const colors = { Breakout: 'text-red-400 bg-red-500/10', Fast: 'text-orange-400 bg-orange-500/10', Moderate: 'text-yellow-400 bg-yellow-500/10', Steady: 'text-slate-400 bg-slate-700' };
      return <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[val]}`}>{val}</span>;
    }
  },
  { key: 'difficulty', label: 'KD', sortable: true, align: 'right', render: (val) => <DifficultyBadge score={val} showLabel={false} size="sm" /> },
  { key: 'cpc', label: 'CPC', sortable: true, align: 'right', render: (val) => <span className="text-slate-300">{formatCurrency(val)}</span> },
  { key: 'trendData', label: 'Trend', render: (val) => <TrendSparkline data={val} /> },
];

const exportColumns = [
  { key: 'keyword', label: 'Keyword' },
  { key: 'category', label: 'Category' },
  { key: 'volume', label: 'Volume' },
  { key: 'growthRate', label: 'Growth Rate %' },
  { key: 'velocity', label: 'Velocity' },
  { key: 'difficulty', label: 'Difficulty' },
  { key: 'cpc', label: 'CPC' },
];

export default function TrendingKeywords() {
  const navigate = useNavigate();
  const [category, setCategory] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedKeyword, setSelectedKeyword] = useState(null);

  useEffect(() => {
    setLoading(true);
    getTrending(category).then(d => {
      setData(d);
      setLoading(false);
      if (d.length > 0) setSelectedKeyword(d[0]);
    });
  }, [category]);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <PageHeader
        title="Trending Keywords"
        subtitle="Discover fast-growing YouTube search terms"
        actions={<ExportButton data={data} columns={exportColumns} filename="trending-keywords" />}
      />

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setCategory(null)}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
            !category ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:text-slate-200'
          }`}
        >
          All
        </button>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              category === cat ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:text-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingSpinner size="lg" text="Loading trending data..." />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <DataTable columns={columns} data={data} pageSize={15} searchable />
          </div>
          <div>
            {selectedKeyword && (
              <TrendChart data={selectedKeyword.trendData} title={`Trend: ${selectedKeyword.keyword}`} height={300} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
