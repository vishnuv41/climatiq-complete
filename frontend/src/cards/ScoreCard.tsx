// GaugeCard
export function GaugeCard({ title, value, max, unit, color }: { title: string; value: number; max: number; unit: string; color: string }) {
  const pct = (value/max)*100;
  const r=40, circ=2*Math.PI*r;
  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <h3 className="text-sm font-medium text-gray-600 mb-3">{title}</h3>
      <div className="relative w-32 h-32 mx-auto">
        <svg viewBox="0 0 100 100" className="transform -rotate-90">
          <circle cx="50" cy="50" r={r} fill="none" stroke="#e5e7eb" strokeWidth="10" />
          <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="10"
            strokeDasharray={`${circ*(pct/100)} ${circ*(1-pct/100)}`} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold">{value}</span><span className="text-xs text-gray-500">{unit}</span>
        </div>
      </div>
    </div>
  );
}

// ScoreCard
export default function ScoreCard({ title, score, max=100, color="#3b82f6" }: { title: string; score: number; max?: number; color?: string }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <h3 className="text-sm font-medium text-gray-600 mb-2">{title}</h3>
      <div className="flex items-end gap-2"><span className="text-3xl font-bold" style={{ color }}>{score}</span><span className="text-sm text-gray-500 mb-1">/ {max}</span></div>
      <div className="w-full bg-gray-200 h-2 rounded-full mt-3">
        <div className="h-full rounded-full" style={{ width:`${(score/max)*100}%`, backgroundColor:color }} />
      </div>
    </div>
  );
}
