interface Hour { time: string; temp: number; humidity: number; uv: number; precip: number; }
interface Props { hourly: Hour[]; sunrise: string; sunset: string; }

function formatHour(t: string) {
  const h = Number(t.split(":")[0]);
  return `${h%12===0?12:h%12}${h<12?"am":"pm"}`;
}
function isNightH(t: string, sr: string, ss: string) {
  const h=Number(t.split(":")[0]),s=Number(sr.split(":")[0]),e=Number(ss.split(":")[0]);
  return h<s||h>=e;
}
function emoji(h: Hour, sr: string, ss: string) {
  if(h.precip>=60) return "🌧️";
  if(h.precip>=30) return "🌦️";
  if(isNightH(h.time,sr,ss)) return "🌙";
  if(h.uv>=8) return "🌞";
  if(h.uv>=5) return "🌤️";
  return "☁️";
}

export default function HourlyForecastCard({ hourly, sunrise, sunset }: Props) {
  const scroll = (d: number) => document.getElementById("hourly-scroll")?.scrollBy({ left:d*220, behavior:"smooth" });
  return (
    <div className="rounded-2xl bg-white border border-gray-100 p-4 shadow-sm relative">
      <div className="text-sm font-medium text-gray-700 mb-4">Hourly Forecast</div>
      <div className="relative">
        <button onClick={() => scroll(-1)} className="absolute left-1 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-2xl text-gray-700 hover:bg-gray-100">‹</button>
        <button onClick={() => scroll(1)} className="absolute right-1 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-2xl text-gray-700 hover:bg-gray-100">›</button>
        <div id="hourly-scroll" className="flex gap-4 overflow-x-auto px-12 scrollbar-none">
          {hourly.slice(0,12).map((h,i) => (
            <div key={i} className="min-w-[110px] h-[160px] rounded-2xl bg-gradient-to-b from-gray-50 to-white border border-gray-200 shadow-sm flex flex-col items-center justify-between py-4">
              <div className="text-3xl">{emoji(h,sunrise,sunset)}</div>
              <div className="text-xl font-semibold text-gray-900">{Math.round(h.temp)}°</div>
              <div className="text-sm font-medium text-gray-600">{formatHour(h.time)}</div>
              <div className="flex items-center gap-1 text-xs text-blue-500">💧<span>{h.precip>0?`${Math.round(h.precip)}%`:"0%"}</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
