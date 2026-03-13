import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { formatNumber } from '../../utils/formatters';

export default function VolumeHistogram({ data, height = 200, title }) {
  if (!data || data.length === 0) return null;

  const chartData = data.slice(0, 15).map(d => ({
    name: d.keyword.length > 20 ? d.keyword.substring(0, 20) + '...' : d.keyword,
    volume: d.searchVolume,
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 shadow-xl">
        <p className="text-xs text-slate-400">{payload[0].payload.name}</p>
        <p className="text-sm font-semibold text-slate-100">{formatNumber(payload[0].value)}</p>
      </div>
    );
  };

  return (
    <div className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-4">
      {title && <h3 className="text-sm font-semibold text-slate-300 mb-3">{title}</h3>}
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 9 }} axisLine={{ stroke: '#475569' }} tickLine={false} angle={-45} textAnchor="end" height={60} />
          <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={formatNumber} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="volume" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
