import { useState } from 'react';
import SearchInput from '../components/common/SearchInput';
import PageHeader from '../components/layout/PageHeader';
import ChannelCard from '../components/competitors/ChannelCard';
import CompetitorTable from '../components/competitors/CompetitorTable';
import DataTable from '../components/common/DataTable';
import DifficultyBadge from '../components/common/DifficultyBadge';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { getCompetitors, getGapAnalysis } from '../services/competitorService';
import { formatNumber } from '../utils/formatters';
import { UserGroupIcon } from '@heroicons/react/24/outline';

const gapColumns = [
  { key: 'keyword', label: 'Keyword Opportunity', sortable: true, render: (val) => <span className="text-slate-200 font-medium">{val}</span> },
  { key: 'volume', label: 'Volume', sortable: true, align: 'right', render: (val) => <span className="text-slate-300">{formatNumber(val)}</span> },
  { key: 'difficulty', label: 'KD', sortable: true, align: 'right', render: (val) => <DifficultyBadge score={val} showLabel={false} size="sm" /> },
  {
    key: 'status', label: 'Status', sortable: true,
    render: (val) => (
      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${val === 'Not Covered' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-yellow-500/15 text-yellow-400'}`}>
        {val}
      </span>
    )
  },
];

export default function CompetitorAnalysis() {
  const [competitors, setCompetitors] = useState([]);
  const [gapData, setGapData] = useState([]);
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [loading, setLoading] = useState(false);
  const [keyword, setKeyword] = useState('');

  const handleSearch = async (query) => {
    setKeyword(query);
    setLoading(true);
    const [compData, gaps] = await Promise.all([
      getCompetitors(query),
      getGapAnalysis(query),
    ]);
    setCompetitors(compData);
    setGapData(gaps);
    setSelectedChannel(compData[0] || null);
    setLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <PageHeader title="Competitor Analysis" subtitle="Analyze competing channels and find content gaps" />

      <SearchInput
        onSearch={handleSearch}
        placeholder="Enter a keyword to find competitors..."
        loading={loading}
      />

      {loading && <LoadingSpinner size="lg" text="Analyzing competitors..." />}

      {!loading && competitors.length > 0 && (
        <>
          {/* Channel cards */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 mb-3">Top Competing Channels</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {competitors.slice(0, 6).map(ch => (
                <ChannelCard
                  key={ch.id}
                  channel={ch}
                  onClick={() => setSelectedChannel(ch)}
                />
              ))}
            </div>
          </div>

          {/* Selected channel details */}
          {selectedChannel && (
            <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                  {selectedChannel.avatar}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-200">{selectedChannel.name}</h3>
                  <p className="text-xs text-slate-400">
                    {formatNumber(selectedChannel.subscriberCount)} subscribers · {formatNumber(selectedChannel.totalVideos)} videos · {selectedChannel.channelAge} old
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="text-center p-3 bg-slate-800/50 rounded-lg">
                  <p className="text-xs text-slate-400">Avg Views</p>
                  <p className="text-lg font-bold text-slate-200">{formatNumber(selectedChannel.avgViews)}</p>
                </div>
                <div className="text-center p-3 bg-slate-800/50 rounded-lg">
                  <p className="text-xs text-slate-400">Top Video</p>
                  <p className="text-lg font-bold text-slate-200">{formatNumber(selectedChannel.topVideoViews)}</p>
                </div>
                <div className="text-center p-3 bg-slate-800/50 rounded-lg">
                  <p className="text-xs text-slate-400">Engagement</p>
                  <p className="text-lg font-bold text-emerald-400">{selectedChannel.avgEngagementRate}%</p>
                </div>
                <div className="text-center p-3 bg-slate-800/50 rounded-lg">
                  <p className="text-xs text-slate-400">Est. Revenue</p>
                  <p className="text-lg font-bold text-slate-200">{selectedChannel.estimatedRevenue}</p>
                </div>
              </div>
              <h4 className="text-sm font-medium text-slate-300 mb-2">Top Keywords</h4>
              <div className="flex flex-wrap gap-2">
                {selectedChannel.topKeywords.map((kw, i) => (
                  <span key={i} className="text-xs px-2 py-1 bg-slate-800 border border-slate-700 rounded-lg text-slate-300">
                    {kw.keyword} <span className="text-slate-500">#{kw.rank}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Full table */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 mb-3">All Competitors</h3>
            <CompetitorTable data={competitors} />
          </div>

          {/* Gap analysis */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 mb-3">Content Gap Analysis</h3>
            <DataTable columns={gapColumns} data={gapData} pageSize={10} />
          </div>
        </>
      )}

      {!loading && !competitors.length && (
        <div className="text-center py-16">
          <UserGroupIcon className="w-16 h-16 text-slate-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-400 mb-2">Analyze Competitors</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Enter a keyword to discover who's ranking, their channel stats, and gaps you can exploit
          </p>
        </div>
      )}
    </div>
  );
}
