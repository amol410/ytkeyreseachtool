import { useState, useEffect } from 'react';
import DataTable from '../common/DataTable';
import DifficultyBadge from '../common/DifficultyBadge';
import CompetitionBar from '../charts/CompetitionBar';
import TrendSparkline from '../common/TrendSparkline';
import ExportButton from '../common/ExportButton';
import { formatNumber, formatCurrency } from '../../utils/formatters';
import { getSuggestions } from '../../services/keywordService';

const TABS = [
  { key: 'autocomplete', label: 'Autocomplete' },
  { key: 'questions', label: 'Questions' },
  { key: 'longtail', label: 'Long-Tail' },
  { key: 'lsi', label: 'Related/LSI' },
  { key: 'trending', label: 'Trending' },
];

const columns = [
  { key: 'keyword', label: 'Keyword', sortable: true, render: (val) => <span className="text-slate-100 font-medium">{val}</span> },
  { key: 'searchVolume', label: 'Volume', sortable: true, align: 'right', render: (val) => <span className="text-slate-300">{formatNumber(val)}</span> },
  { key: 'difficulty', label: 'KD', sortable: true, align: 'right', render: (val) => <DifficultyBadge score={val} showLabel={false} size="sm" /> },
  { key: 'cpc', label: 'CPC', sortable: true, align: 'right', render: (val) => <span className="text-slate-300">{formatCurrency(val)}</span> },
  { key: 'competition', label: 'Competition', sortable: true, render: (val) => <CompetitionBar level={val} /> },
  { key: 'wordCount', label: 'Words', sortable: true, align: 'right', render: (val) => <span className="text-slate-400">{val}</span> },
];

const exportColumns = [
  { key: 'keyword', label: 'Keyword' },
  { key: 'searchVolume', label: 'Search Volume' },
  { key: 'difficulty', label: 'Difficulty' },
  { key: 'cpc', label: 'CPC' },
  { key: 'competition', label: 'Competition' },
  { key: 'trendDirection', label: 'Trend' },
  { key: 'wordCount', label: 'Word Count' },
];

export default function SuggestionsPanel({ keyword, onSelectKeywords }) {
  const [activeTab, setActiveTab] = useState('autocomplete');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedKeywords, setSelectedKeywords] = useState([]);

  useEffect(() => {
    if (!keyword) return;
    setLoading(true);
    getSuggestions(keyword, activeTab).then(data => {
      setSuggestions(data);
      setLoading(false);
    });
  }, [keyword, activeTab]);

  return (
    <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl overflow-hidden">
      {/* Tabs */}
      <div className="flex items-center justify-between border-b border-slate-700/50 px-4">
        <div className="flex gap-0">
          {TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.key
                  ? 'text-blue-400 border-blue-400'
                  : 'text-slate-400 border-transparent hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">{suggestions.length} keywords</span>
          <ExportButton
            data={selectedKeywords.length > 0 ? selectedKeywords : suggestions}
            columns={exportColumns}
            filename={`${keyword}-${activeTab}`}
            label={selectedKeywords.length > 0 ? `Export ${selectedKeywords.length} Selected` : 'Export All'}
          />
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="p-8 text-center text-slate-400">Loading suggestions...</div>
      ) : (
        <DataTable
          columns={columns}
          data={suggestions}
          pageSize={10}
          selectable
          searchable
          onSelectionChange={(selected) => {
            setSelectedKeywords(selected);
            onSelectKeywords?.(selected);
          }}
          emptyMessage="No suggestions found for this keyword"
        />
      )}
    </div>
  );
}
