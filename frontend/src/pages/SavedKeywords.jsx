import { useState } from 'react';
import PageHeader from '../components/layout/PageHeader';
import DataTable from '../components/common/DataTable';
import DifficultyBadge from '../components/common/DifficultyBadge';
import CompetitionBar from '../components/charts/CompetitionBar';
import ExportButton from '../components/common/ExportButton';
import { formatNumber, formatCurrency } from '../utils/formatters';
import { useToast } from '../components/common/Toast';
import { BookmarkIcon, TrashIcon } from '@heroicons/react/24/outline';

export default function SavedKeywords({ savedKeywords = [], onRemove }) {
  const toast = useToast();

  const columns = [
    { key: 'keyword', label: 'Keyword', sortable: true, render: (val) => <span className="text-slate-200 font-medium">{val}</span> },
    { key: 'searchVolume', label: 'Volume', sortable: true, align: 'right', render: (val) => <span className="text-slate-300">{formatNumber(val)}</span> },
    { key: 'difficulty', label: 'KD', sortable: true, align: 'right', render: (val) => <DifficultyBadge score={val} showLabel={false} size="sm" /> },
    { key: 'cpc', label: 'CPC', sortable: true, align: 'right', render: (val) => <span className="text-slate-300">{formatCurrency(val)}</span> },
    { key: 'competition', label: 'Competition', sortable: true, render: (val) => <CompetitionBar level={val} /> },
  ];

  const exportColumns = [
    { key: 'keyword', label: 'Keyword' },
    { key: 'searchVolume', label: 'Search Volume' },
    { key: 'difficulty', label: 'Difficulty' },
    { key: 'cpc', label: 'CPC' },
    { key: 'competition', label: 'Competition' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <PageHeader
        title="Saved Keywords"
        subtitle={`${savedKeywords.length} keywords saved`}
        actions={
          savedKeywords.length > 0 && (
            <ExportButton data={savedKeywords} columns={exportColumns} filename="saved-keywords" />
          )
        }
      />

      {savedKeywords.length > 0 ? (
        <DataTable columns={columns} data={savedKeywords} pageSize={20} searchable selectable />
      ) : (
        <div className="text-center py-16">
          <BookmarkIcon className="w-16 h-16 text-slate-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-400 mb-2">No Saved Keywords</h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Select and save keywords from the Keyword Explorer to build your keyword list
          </p>
        </div>
      )}
    </div>
  );
}
