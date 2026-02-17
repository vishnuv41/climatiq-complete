export default function AQICard({ aqi, cat }: { aqi: number; cat: string }) {
  const color = aqi<=50?"#22c55e":aqi<=100?"#eab308":aqi<=150?"#f97316":aqi<=200?"#ef4444":"#7e22ce";
  const r = 40, circ = 2*Math.PI*r;
  return (
    <div className="rounded-2xl p-5 bg-white shadow-sm">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">Air Quality</h3>
      <div className="flex items-center gap-4">
        <div className="relative w-20 h-20">
          <svg viewBox="0 0 100 100" className="transform -rotate-90">
            <circle cx="50" cy="50" r={r} fill="none" stroke="#e5e7eb" strokeWidth="10" />
            <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="10"
              strokeDasharray={`${circ*(Math.min(aqi,300)/300)} ${circ*(1-Math.min(aqi,300)/300)}`} />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center"><span className="text-xl font-bold">{aqi}</span></div>
        </div>
        <div><p className="text-xl font-semibold" style={{ color }}>{cat}</p><p className="text-sm text-gray-500">AQI Index</p></div>
      </div>
    </div>
  );
}
