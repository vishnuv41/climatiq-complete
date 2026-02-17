interface Props { uv: number; isNight?: boolean; onClick?: () => void; }
export default function UVCard({ uv, isNight=false, onClick }: Props) {
  const levels = [{label:"Low",max:3,color:"#22c55e"},{label:"Moderate",max:6,color:"#eab308"},{label:"High",max:8,color:"#f97316"},{label:"Very High",max:11,color:"#ef4444"},{label:"Extreme",max:100,color:"#7e22ce"}];
  if (isNight) return (
    <div onClick={onClick} className="cursor-pointer rounded-2xl bg-white p-4 h-full flex flex-col justify-between shadow-sm hover:-translate-y-1 hover:shadow-md transition-all">
      <div className="flex justify-between items-center"><h3 className="text-lg font-semibold text-gray-800">UV Index</h3><span className="text-sm text-gray-600">No UV</span></div>
      <div className="text-3xl font-semibold text-gray-900">0</div>
      <div className="flex gap-1">{levels.map((_,i) => <div key={i} className="h-3 w-full rounded-full bg-gray-300 opacity-50" />)}</div>
      <div className="text-xs text-gray-600">No UV during night 🌙</div>
    </div>
  );
  let idx = 0, label = "Low";
  for (let i=0;i<levels.length;i++) { if (uv<levels[i].max) { idx=i; label=levels[i].label; break; } }
  return (
    <div onClick={onClick} className="cursor-pointer rounded-2xl bg-white p-4 h-full flex flex-col justify-between shadow-sm hover:-translate-y-1 hover:shadow-md transition-all">
      <div className="flex justify-between items-center"><h3 className="text-lg font-semibold text-gray-800">UV Index</h3><span className="text-sm text-gray-600">{label}</span></div>
      <div className="text-3xl font-semibold text-gray-900">{uv.toFixed(1)}</div>
      <div className="flex gap-1">{levels.map((l,i) => <div key={i} className="h-3 w-full rounded-full transition-all" style={{ background:i<=idx?l.color:"#e5e7eb", opacity:i<=idx?1:0.4 }} />)}</div>
      <div className="text-xs text-gray-600">{uv===0?"No UV risk":uv<3?"Low exposure":uv<6?"Moderate — SPF advised":uv<8?"High — SPF 30+":"Very high — SPF 50+"}</div>
    </div>
  );
}
