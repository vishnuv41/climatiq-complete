export default function HumidityCard({ humidity }: { humidity: number }) {
  const v = humidity || 0;
  const r = 40, circ = 2*Math.PI*r;
  const label = v>70?"Humid":v<30?"Dry":"Comfortable";
  return (
    <div className="rounded-2xl p-5 bg-white shadow-sm">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">Humidity</h3>
      <div className="flex items-center gap-4">
        <div className="relative w-20 h-20">
          <svg viewBox="0 0 100 100" className="transform -rotate-90">
            <circle cx="50" cy="50" r={r} fill="none" stroke="#e5e7eb" strokeWidth="10" />
            <circle cx="50" cy="50" r={r} fill="none" stroke="#ef6c00" strokeWidth="10"
              strokeDasharray={`${circ*(v/100)} ${circ*(1-v/100)}`} />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center"><span className="text-xl font-bold">{v}%</span></div>
        </div>
        <div><p className="text-2xl font-semibold text-orange-700">{label}</p></div>
      </div>
    </div>
  );
}
