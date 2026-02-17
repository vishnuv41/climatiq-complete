import { useState, useEffect } from "react";

interface Props { lat: number; lon: number; }
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function AIPredictions({ lat, lon }: Props) {
  const [data, setData] = useState<any>(null);
  const [days, setDays] = useState(30);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`${API_BASE}/ai-predictions?lat=${lat}&lon=${lon}&days=${days}`)
      .then(r => r.json()).then(d => { setData(d); setLoading(false); }).catch(console.error);
  }, [lat, lon, days]);

  if (loading) return <div className="flex justify-center p-8 text-gray-500">Loading AI predictions...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div><h1 className="text-3xl font-semibold text-gray-900">AI Predictions</h1><p className="text-sm text-gray-500">Machine learning climate forecasts</p></div>
        <select value={days} onChange={e => setDays(Number(e.target.value))} className="border rounded-md p-2 bg-white">
          <option value="7">7 Days</option><option value="30">30 Days</option><option value="90">90 Days</option>
        </select>
      </div>
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
        <h2 className="text-xl font-semibold mb-2">🤖 AI Summary</h2>
        <p className="text-lg leading-relaxed">{data?.ai_summary}</p>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-3">7-Day Forecast</h3>
          <div className="space-y-2">
            {data?.seven_day?.slice(0,7).map((day: any, i: number) => (
              <div key={i} className="flex justify-between text-sm py-1 border-b border-gray-50">
                <span className="text-gray-600">{new Date(day.day).toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"})}</span>
                <span className="font-medium">{day.tmax}° / {day.tmin}°</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-3">Seasonal Risk</h3>
          {[["🔥 Heat","heat","#ef4444"],["❄️ Cold","cold","#3b82f6"],["🌊 Flood","flood","#06b6d4"]].map(([label,key,color]) => (
            <div key={key} className="mb-3">
              <div className="flex justify-between text-sm mb-1"><span>{label}</span><span className="font-medium">{data?.seasonal_risk?.[key]}%</span></div>
              <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width:`${data?.seasonal_risk?.[key]}%`, backgroundColor:color as string }} />
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-3">Future AQI Forecast</h3>
          {[["1 Month","1month"],["3 Months","3months"],["6 Months","6months"]].map(([label,key]) => (
            <div key={key} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
              <span className="text-gray-600 text-sm">{label}</span>
              <span className="font-bold">{data?.future_aqi?.[key]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-4">Migration Pressure Projection</h3>
        <div className="grid grid-cols-4 gap-4 text-center">
          {[["Current",data?.migration_pressure_projection?.current,"#6b7280"],["1 Year",data?.migration_pressure_projection?.["1year"],"#3b82f6"],["3 Years",data?.migration_pressure_projection?.["3year"],"#f97316"],["5 Years",data?.migration_pressure_projection?.["5year"],"#ef4444"]].map(([label,val,color]) => (
            <div key={label as string} className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500 mb-1">{label}</p>
              <p className="text-3xl font-bold" style={{ color: color as string }}>{val}%</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
