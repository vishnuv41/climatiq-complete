export default function DewPointCard({ dew }: { dew: number }) {
  const comfort = dew>=70?"Oppressive":dew>=65?"Very Humid":dew>=60?"Humid":dew>=55?"Comfortable":"Dry";
  const pct = Math.min(Math.max((dew/75)*100,0),100);
  const color = dew<55?"#3b82f6":dew<60?"#4ade80":dew<65?"#facc15":dew<70?"#fb923c":"#ef4444";
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 h-[200px] flex flex-col">
      <h3 className="text-[15px] font-semibold text-gray-900">Dew Point</h3>
      <div className="flex justify-between items-center mt-1 mb-2">
        <div><span className="text-3xl font-semibold text-gray-900">{dew}°C</span><span className="text-sm text-gray-600 block">{comfort}</span></div>
      </div>
      <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width:`${pct}%`, background:color }} />
      </div>
      <div className="flex justify-between text-[10px] text-gray-500 font-medium mt-1 px-1">
        <span>Dry</span><span>Comfort</span><span>Humid</span><span>Very</span><span>Oppressive</span>
      </div>
    </div>
  );
}
