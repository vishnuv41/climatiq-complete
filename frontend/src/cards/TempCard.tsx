// TempCard
export default function TempCard({ temp }: { temp: number }) {
  const v = temp || 0;
  const pct = Math.min((v/50)*100, 100);
  const color = v<=18?"#3b82f6":v<=28?"#facc15":v<=35?"#fb923c":"#ef4444";
  const label = v<=18?"Cold ❄️":v<=28?"Warm 🙂":v<=35?"Hot 🔥":"Very Hot ☠️";
  return (
    <div className="rounded-2xl p-5 bg-white shadow-sm flex flex-col">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">Temperature</h3>
      <div className="flex items-end gap-6">
        <div className="relative flex flex-col items-center">
          <div className="w-6 h-32 bg-gray-200 rounded-full relative overflow-hidden border border-gray-300">
            <div className="absolute bottom-0 w-full transition-all duration-700" style={{ height:`${pct}%`, backgroundColor:color }} />
          </div>
          <div className="w-10 h-10 rounded-full mt-1" style={{ backgroundColor:color }} />
        </div>
        <div><span className="text-3xl font-semibold text-gray-900">{v}°C</span><span className="text-gray-600 text-sm block mt-1">{label}</span></div>
      </div>
    </div>
  );
}
