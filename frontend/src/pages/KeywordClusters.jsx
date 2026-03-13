import { useState } from 'react';
import SearchInput from '../components/common/SearchInput';
import PageHeader from '../components/layout/PageHeader';
import KeywordGroupList from '../components/keywords/KeywordGroupList';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import MetricCard from '../components/common/MetricCard';
import { getKeywordClusters } from '../services/keywordService';
import { formatNumber } from '../utils/formatters';
import { RectangleGroupIcon, HashtagIcon, ChartBarIcon, BoltIcon } from '@heroicons/react/24/outline';

export default function KeywordClusters() {
  const [clusters, setClusters] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query) => {
    setLoading(true);
    const data = await getKeywordClusters(query);
    setClusters(data);
    setLoading(false);
  };

  const totalKeywords = clusters.reduce((s, c) => s + c.keywordCount, 0);
  const totalVolume = clusters.reduce((s, c) => s + c.totalVolume, 0);
  const avgDifficulty = clusters.length > 0 ? Math.round(clusters.reduce((s, c) => s + c.avgDifficulty, 0) / clusters.length) : 0;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <PageHeader title="Keyword Clusters" subtitle="Group related keywords into topic clusters" />

      <SearchInput
        onSearch={handleSearch}
        placeholder="Enter a topic to generate keyword clusters..."
        loading={loading}
      />

      {loading && <LoadingSpinner size="lg" text="Building keyword clusters..." />}

      {!loading && clusters.length > 0 && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <MetricCard icon={RectangleGroupIcon} label="Clusters" value={clusters.length} color="purple" />
            <MetricCard icon={HashtagIcon} label="Total Keywords" value={totalKeywords} color="blue" />
            <MetricCard icon={ChartBarIcon} label="Total Volume" value={formatNumber(totalVolume)} color="green" />
            <MetricCard icon={BoltIcon} label="Avg Difficulty" value={avgDifficulty} color="orange" />
          </div>

          <KeywordGroupList clusters={clusters} />
        </>
      )}

      {!loading && !clusters.length && (
        <div className="text-center py-16">
          <RectangleGroupIcon className="w-16 h-16 text-slate-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-400 mb-2">Keyword Clustering</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Enter a topic to automatically group related keywords into thematic clusters
          </p>
        </div>
      )}
    </div>
  );
}
