import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchInput from '../components/common/SearchInput';
import PageHeader from '../components/layout/PageHeader';
import SerpAnalysisPanel from '../components/serp/SerpAnalysisPanel';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { analyzeSERP } from '../services/serpService';
import { GlobeAltIcon } from '@heroicons/react/24/outline';

export default function SerpAnalysis() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [keyword, setKeyword] = useState(searchParams.get('q') || '');

  const handleSearch = async (query) => {
    setKeyword(query);
    setSearchParams({ q: query });
    setLoading(true);
    const data = await analyzeSERP(query);
    setResults(data);
    setLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <PageHeader title="SERP Analysis" subtitle="Analyze top-ranking YouTube videos for any keyword" />

      <SearchInput
        onSearch={handleSearch}
        placeholder="Enter a keyword to analyze YouTube search results..."
        initialValue={keyword}
        loading={loading}
      />

      {loading && <LoadingSpinner size="lg" text="Analyzing search results..." />}
      {!loading && results && <SerpAnalysisPanel data={results} />}

      {!loading && !results && (
        <div className="text-center py-16">
          <GlobeAltIcon className="w-16 h-16 text-slate-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-400 mb-2">Analyze YouTube SERP</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            See the top 10 ranking videos, their metrics, and content gap opportunities for any keyword
          </p>
        </div>
      )}
    </div>
  );
}
