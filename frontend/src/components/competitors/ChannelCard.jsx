import { formatNumber } from '../../utils/formatters';

export default function ChannelCard({ channel, onClick }) {
  return (
    <div
      onClick={() => onClick?.(channel)}
      className="bg-slate-900/50 border border-slate-700/50 rounded-xl p-4 hover:border-blue-500/30 transition-all cursor-pointer"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
          {channel.avatar}
        </div>
        <div>
          <h4 className="text-sm font-medium text-slate-200">{channel.name}</h4>
          <p className="text-xs text-slate-400">{formatNumber(channel.subscriberCount)} subscribers</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <div>
          <span className="text-slate-500">Videos</span>
          <p className="text-slate-300 font-medium">{formatNumber(channel.totalVideos)}</p>
        </div>
        <div>
          <span className="text-slate-500">Avg Views</span>
          <p className="text-slate-300 font-medium">{formatNumber(channel.avgViews)}</p>
        </div>
        <div>
          <span className="text-slate-500">Upload Freq</span>
          <p className="text-slate-300 font-medium">{channel.uploadFrequency}</p>
        </div>
        <div>
          <span className="text-slate-500">Overlap</span>
          <div className="flex items-center gap-1">
            <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: `${channel.overlapScore}%` }} />
            </div>
            <span className="text-slate-300 font-medium">{channel.overlapScore}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
