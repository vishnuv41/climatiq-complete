export default function HeatIndexCard({ heat, isNight = false }: { heat: number; isNight?: boolean }) {
  const getLabel = (v: number) => {
    if (isNight) return v>=32?"Hot Night":v>=28?"Warm Night":v>=22?"Comfortable":"Cool Night";
    return v>=41?"Extreme":v>=35?"Hot":v>=28?"Warm":v>=22?"Pleasant":"Cool";
  };
  const getColor = (v: number) => v<=22?"#4fa3ff":v<=28?"#ffd54f":v<=35?"#ffa726":"#ef5350";
  const pct = Math.min((heat/50)*100, 100);
  const color = getColor(heat);
  const r = 40, circ = 2*Math.PI*r;
  return (
    <div className="rounded-2xl p-5 bg-white shadow-sm">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">Heat Index</h3>
      <div className="flex items-center gap-4">
        <div className="relative w-20 h-20">
          <svg viewBox="0 0 100 100" className="transform -rotate-90">
            <circle cx="50" cy="50" r={r} fill="none" stroke="#e5e7eb" strokeWidth="10" />
            <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="10"
              strokeDasharray={`${circ*(pct/100)} ${circ*(1-pct/100)}`} />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center"><span className="text-xl font-bold">{heat}°</span></div>
        </div>
        <div><p className="text-2xl font-semibold" style={{ color }}>{getLabel(heat)}</p><p className="text-sm text-gray-500">Feels Like</p></div>
      </div>
    </div>
  );
}
