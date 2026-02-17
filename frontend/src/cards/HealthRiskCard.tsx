interface Props { aqi: number; humidity: number; heat: number; dew: number; isNight?: boolean; }
export default function HealthRiskCard({ aqi, humidity, heat }: Props) {
  const s = Math.max(aqi>300?4:aqi>200?3:aqi>150?2:aqi>80?1:0, humidity>85?3:humidity>70?2:0, heat>41?4:heat>35?3:heat>30?2:heat>26?1:0);
  const labels = ["Low","Moderate","Unhealthy","Severe","Critical"];
  const colors = ["#3CC76A","#FFBE3B","#FF8C3C","#FF4242","#8B5CFF"];
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col gap-2 h-[200px]">
      <h3 className="text-[15px] font-semibold text-gray-900">Health Risk</h3>
      <span className="text-sm font-semibold" style={{ color: colors[s] }}>{labels[s]}</span>
      <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width:`${(s+1)*20}%`, background:colors[s] }} />
      </div>
      <div className="text-xs text-gray-600">AQI: {aqi} • Humidity: {humidity}% • Heat: {heat}°C</div>
    </div>
  );
}
