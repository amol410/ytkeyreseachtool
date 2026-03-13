import DataTable from '../common/DataTable';
import { formatNumber } from '../../utils/formatters';

const columns = [
  {
    key: 'name', label: 'Channel', sortable: true,
    render: (val, row) => (
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">{row.avatar}</div>
        <span className="text-slate-200 font-medium">{val}</span>
      </div>
    )
  },
  { key: 'subscriberCount', label: 'Subscribers', sortable: true, align: 'right', render: (val) => <span className="text-slate-300">{formatNumber(val)}</span> },
  { key: 'totalVideos', label: 'Videos', sortable: true, align: 'right', render: (val) => <span className="text-slate-300">{formatNumber(val)}</span> },
  { key: 'avgViews', label: 'Avg Views', sortable: true, align: 'right', render: (val) => <span className="text-slate-300">{formatNumber(val)}</span> },
  { key: 'uploadFrequency', label: 'Upload Freq', sortable: true, render: (val) => <span className="text-slate-400">{val}</span> },
  {
    key: 'overlapScore', label: 'Keyword Overlap', sortable: true, align: 'right',
    render: (val) => (
      <div className="flex items-center gap-2 justify-end">
        <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
          <div className="h-full bg-blue-500 rounded-full" style={{ width: `${val}%` }} />
        </div>
        <span className="text-blue-400 text-xs font-medium w-8 text-right">{val}%</span>
      </div>
    )
  },
  { key: 'avgEngagementRate', label: 'Engagement', sortable: true, align: 'right', render: (val) => <span className="text-emerald-400">{val}%</span> },
];

export default function CompetitorTable({ data }) {
  return (
    <DataTable
      columns={columns}
      data={data || []}
      pageSize={10}
      searchable
      emptyMessage="Search for a keyword to see competing channels"
    />
  );
}
