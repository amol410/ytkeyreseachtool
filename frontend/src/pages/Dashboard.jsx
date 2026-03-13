import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchInput from '../components/common/SearchInput';
import MetricCard from '../components/common/MetricCard';
import TrendSparkline from '../components/common/TrendSparkline';
import DifficultyBadge from '../components/common/DifficultyBadge';
import { formatNumber } from '../utils/formatters';
import { getTrending } from '../services/keywordService';
import {
  MagnifyingGlassIcon,
  BoltIcon,
  FireIcon,
  ArrowTrendingUpIcon,
  ChartBarIcon,
  LightBulbIcon,
  UserGroupIcon,
  GlobeAltIcon,
} from '@heroicons/react/24/outline';

const quickActions = [
  { title: 'Keyword Explorer', desc: 'Find high-value keywords', icon: MagnifyingGlassIcon, to: '/keyword-explorer', color: 'from-blue-500 to-blue-600' },
  { title: 'SERP Analysis', desc: 'Analyze top results', icon: GlobeAltIcon, to: '/serp-analysis', color: 'from-purple-500 to-purple-600' },
  { title: 'Content Ideas', desc: 'Generate video ideas', icon: LightBulbIcon, to: '/content-ideas', color: 'from-emerald-500 to-emerald-600' },
  { title: 'Competitor Analysis', desc: 'Spy on competitors', icon: UserGroupIcon, to: '/competitors', color: 'from-orange-500 to-orange-600' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [trending, setTrending] = useState([]);

  useEffect(() => {
    getTrending(null).then(data => setTrending(data.slice(0, 10)));
  }, []);

  const handleSearch = (query) => {
    navigate(`/keyword-explorer?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Hero Search */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-slate-100 mb-2">
          YouTube Keyword Research
        </h1>
        <p className="text-slate-400 mb-8">
          Discover high-performing keywords, analyze competition, and grow your YouTube channel
        </p>
        <div className="max-w-2xl mx-auto">
          <SearchInput
            onSearch={handleSearch}
            placeholder="Enter a keyword to start your research..."
          />
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard icon={MagnifyingGlassIcon} label="Keywords Analyzed" value="2.4M+" color="blue" />
        <MetricCard icon={BoltIcon} label="Avg Difficulty" value="47" color="orange" />
        <MetricCard icon={FireIcon} label="Trending Now" value={trending.length || '30+'} color="red" />
        <MetricCard icon={ArrowTrendingUpIcon} label="Growth Opportunities" value="156" color="green" />
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-slate-200 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map(action => (
            <button
              key={action.to}
              onClick={() => navigate(action.to)}
              className="flex items-center gap-4 p-4 bg-slate-900/50 border border-slate-700/50 rounded-xl hover:border-slate-600 transition-all text-left group"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center flex-shrink-0`}>
                <action.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-slate-200 group-hover:text-blue-400 transition-colors">{action.title}</h3>
                <p className="text-xs text-slate-400">{action.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Trending Keywords Preview */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-200">Trending Keywords</h2>
          <button onClick={() => navigate('/trending')} className="text-sm text-blue-400 hover:text-blue-300">View all</button>
        </div>
        <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-700/50">
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase">Keyword</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase">Category</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-400 uppercase">Volume</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-400 uppercase">Growth</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-400 uppercase">KD</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-400 uppercase">Trend</th>
              </tr>
            </thead>
            <tbody>
              {trending.map((kw, i) => (
                <tr
                  key={i}
                  onClick={() => navigate(`/keyword-explorer?q=${encodeURIComponent(kw.keyword)}`)}
                  className="border-b border-slate-800/50 hover:bg-slate-800/30 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-3 text-sm text-slate-200 font-medium">
                    {kw.keyword}
                    {kw.isBreakout && (
                      <span className="ml-2 text-[10px] px-1.5 py-0.5 bg-red-500/15 text-red-400 rounded-full font-semibold">BREAKOUT</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-400">{kw.category}</td>
                  <td className="px-4 py-3 text-sm text-slate-300 text-right">{formatNumber(kw.volume)}</td>
                  <td className="px-4 py-3 text-sm text-right">
                    <span className="text-emerald-400">+{kw.growthRate}%</span>
                  </td>
                  <td className="px-4 py-3 text-right"><DifficultyBadge score={kw.difficulty} showLabel={false} size="sm" /></td>
                  <td className="px-4 py-3 text-right"><TrendSparkline data={kw.trendData} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
