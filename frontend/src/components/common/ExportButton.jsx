import { ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import { exportToCSV } from '../../services/exportService';
import { useToast } from './Toast';

export default function ExportButton({ data, columns, filename = 'keywords', label = 'Export CSV' }) {
  const toast = useToast();

  const handleExport = () => {
    if (!data || data.length === 0) {
      toast.error('No data to export');
      return;
    }
    exportToCSV(data, columns, filename);
    toast.success(`Exported ${data.length} rows to CSV`);
  };

  return (
    <button
      onClick={handleExport}
      className="flex items-center gap-2 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-300 hover:text-slate-100 hover:border-slate-600 transition-colors"
    >
      <ArrowDownTrayIcon className="w-4 h-4" />
      {label}
    </button>
  );
}
