import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface Props { lat: number; lon: number; }
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function HistoricalTrends({ lat, lon }: Props) {
  const [data, setData] = useState<any>(null);
  const [years, setYears] = useState(5);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`${API_BASE}/historical-trends?lat=${lat}&lon=${lon}&years=${years}`)
      .then(r => r.json()).then(d => { setData(d); setLoading(false); }).catch(console.error);
  }, [lat, lon, years]);

  if (loading) return <div className="flex justify-center p-8 text-gray-500">Loading historical data...</div>;

  const chartData = data?.historical?.map((item: any) => ({
    year: item.year, temperature: item.avg_temp, aqi: +(item.avg_aqi/10).toFixed(1), events: +(item.extreme_events/5).toFixed(1)
  }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div><h1 className="text-3xl font-semibold text-gray-900">Historical Trends</h1><p className="text-sm text-gray-500">Climate data over time</p></div>
        <select value={years} onChange={e => setYears(Number(e.target.value))} className="border rounded-md p-2 bg-white">
          <option value="1">1 Year</option><option value="5">5 Years</option><option value="10">10 Years</option>
        </select>
      </div>
      {[
        { title: "Temperature Trend (°C)", key: "temperature", color: "#ef4444" },
        { title: "AQI Trend (scaled)", key: "aqi", color: "#8b5cf6" },
        { title: "Extreme Events (scaled)", key: "events", color: "#f97316" },
      ].map(({ title, key, color }) => (
        <div key={key} className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-4">{title}</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="year" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey={key} stroke={color} strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ))}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-3">Trend Analysis</h2>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div><p className="text-sm text-gray-500">Temp Change/Year</p><p className="text-2xl font-bold text-red-500">{data?.trend_analysis?.temp_change}°C</p></div>
          <div><p className="text-sm text-gray-500">AQI Change/Year</p><p className="text-2xl font-bold text-purple-500">{data?.trend_analysis?.aqi_change}</p></div>
          <div><p className="text-sm text-gray-500">Events Trend</p><p className="text-2xl font-bold text-orange-500">{data?.trend_analysis?.event_trend}</p></div>
        </div>
      </div>
    </div>
  );
}
