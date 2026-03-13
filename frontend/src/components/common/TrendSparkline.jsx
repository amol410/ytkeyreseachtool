export default function TrendSparkline({ data, width = 80, height = 24, color }) {
  if (!data || data.length < 2) return null;

  const values = data.map(d => typeof d === 'number' ? d : d.volume);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const isUptrend = values[values.length - 1] > values[0];
  const strokeColor = color || (isUptrend ? '#10b981' : '#ef4444');

  const points = values.map((v, i) => {
    const x = (i / (values.length - 1)) * width;
    const y = height - ((v - min) / range) * (height - 4) - 2;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg width={width} height={height} className="inline-block">
      <polyline
        points={points}
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
