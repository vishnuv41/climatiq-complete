interface Props { value: number; max: number; label: string; color: string; size?: number; }

export default function Gauge({ value, max, label, color, size=100 }: Props) {
  const pct = (value/max)*100;
  const r=40, circ=2*Math.PI*r;
  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#e5e7eb" strokeWidth="10" />
        <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="10"
          strokeDasharray={circ} strokeDashoffset={circ-(pct/100)*circ}
          strokeLinecap="round" transform="rotate(-90 50 50)" />
        <text x="50" y="50" textAnchor="middle" dominantBaseline="middle" fontSize="20" fontWeight="bold" fill={color}>{value}</text>
      </svg>
      {label && <p className="text-sm text-gray-600 mt-1 text-center">{label}</p>}
    </div>
  );
}
