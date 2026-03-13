import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchInput from '../components/common/SearchInput';
import PageHeader from '../components/layout/PageHeader';
import KeywordOverview from '../components/keywords/KeywordOverview';
import SuggestionsPanel from '../components/keywords/SuggestionsPanel';
import VolumeHistogram from '../components/charts/VolumeHistogram';
import { LoadingSpinner, MetricSkeleton } from '../components/common/LoadingSpinner';
import MetricCard from '../components/common/MetricCard';
import { useToast } from '../components/common/Toast';
import { searchKeyword, getSuggestions } from '../services/keywordService';
import { formatNumber } from '../utils/formatters';
import {
  HashtagIcon,
  BoltIcon,
  ArrowTrendingUpIcon,
  MagnifyingGlassIcon,
} from '@heroicons/react/24/outline';

export default function KeywordExplorer() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get('q') || '');
  const [results, setResults] = useState(null);
  const [allSuggestions, setAllSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [savedKeywords, setSavedKeywords] = useState([]);
  const toast = useToast();

  const handleSearch = async (query) => {
    setKeyword(query);
    setSearchParams({ q: query });
    setLoading(true);
    try {
      const [metrics, suggestions] = await Promise.all([
        searchKeyword(query),
        getSuggestions(query, 'autocomplete'),
      ]);
      setResults(metrics);
      setAllSuggestions(suggestions);
    } catch {
      toast.error('Failed to analyze keyword');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const q = searchParams.get('q');
    if (q && q !== keyword) {
      handleSearch(q);
    } else if (q && !results) {
      handleSearch(q);
    }
  }, []);

  const summaryMetrics = useMemo(() => {
    if (!allSuggestions.length) return null;
    const totalVolume = allSuggestions.reduce((s, k) => s + k.searchVolume, 0);
    const avgDifficulty = Math.round(allSuggestions.reduce((s, k) => s + k.difficulty, 0) / allSuggestions.length);
    const highest = allSuggestions.reduce((max, k) => k.searchVolume > max.searchVolume ? k : max, allSuggestions[0]);
    return { total: allSuggestions.length, totalVolume, avgDifficulty, highest: highest.keyword };
  }, [allSuggestions]);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <PageHeader
        title="Keyword Explorer"
        subtitle="Discover and analyze YouTube keywords"
      />

      <SearchInput
        onSearch={handleSearch}
        placeholder="Enter a seed keyword (e.g., python tutorial, gaming setup)..."
        initialValue={keyword}
        loading={loading}
      />

      {loading && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => <MetricSkeleton key={i} />)}
          </div>
          <LoadingSpinner size="lg" text="Analyzing keyword data..." />
        </div>
      )}

      {!loading && results && (
        <>
          {/* Summary cards */}
          {summaryMetrics && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <MetricCard icon={HashtagIcon} label="Keywords Found" value={summaryMetrics.total} color="blue" />
              <MetricCard icon={BoltIcon} label="Avg Difficulty" value={summaryMetrics.avgDifficulty} color="orange" />
              <MetricCard icon={ArrowTrendingUpIcon} label="Total Volume" value={formatNumber(summaryMetrics.totalVolume)} color="green" />
              <MetricCard icon={MagnifyingGlassIcon} label="Top Keyword" value={summaryMetrics.highest.length > 25 ? summaryMetrics.highest.substring(0, 25) + '...' : summaryMetrics.highest} color="purple" />
            </div>
          )}

          <KeywordOverview data={results} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2">
              <SuggestionsPanel
                keyword={keyword}
                onSelectKeywords={(kws) => setSavedKeywords(prev => [...prev, ...kws])}
              />
            </div>
            <VolumeHistogram data={allSuggestions} title="Volume Distribution" height={350} />
          </div>
        </>
      )}

      {!loading && !results && (
        <div className="text-center py-16">
          <MagnifyingGlassIcon className="w-16 h-16 text-slate-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-400 mb-2">Start Your Research</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Enter a keyword above to discover search volume, competition, trending data, and keyword suggestions for YouTube
          </p>
        </div>
      )}
    </div>
  );
}
