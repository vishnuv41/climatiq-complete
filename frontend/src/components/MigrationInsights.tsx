import { useState, useEffect } from "react";

interface Props { lat: number; lon: number; }
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

function ScoreCard({ title, score, label, color }: { title: string; score: number; label: string; color: string }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 text-center">
      <h3 className="text-sm font-medium text-gray-600 mb-3">{title}</h3>
      <div className="text-4xl font-bold mb-1" style={{ color }}>{score}</div>
      <div className="text-sm text-gray-500">{label}</div>
      <div className="w-full bg-gray-200 h-2 rounded-full mt-3 overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${score}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}

export default function MigrationInsights({ lat, lon }: Props) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/migration-insights?lat=${lat}&lon=${lon}`)
      .then(r => r.json()).then(d => { setData(d); setLoading(false); }).catch(console.error);
  }, [lat, lon]);

  if (loading) return <div className="flex justify-center p-8 text-gray-500">Loading migration insights...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold text-gray-900">Migration Insights</h1>
      <div className="grid grid-cols-3 gap-6">
        <ScoreCard title="Climate Stability" score={data?.climate_stability?.score||0} label={data?.climate_stability?.label||""} color="#22c55e" />
        <ScoreCard title="Livability" score={data?.livability?.score||0} label={data?.livability?.label||""} color="#3b82f6" />
        <ScoreCard title="Economic Risk" score={data?.economic_risk?.score||0} label={data?.economic_risk?.label||""} color="#ef4444" />
      </div>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4">Heat Trend Projection (5 Years)</h2>
        <div className="flex items-center gap-8">
          <div className="text-center"><p className="text-sm text-gray-500">Current</p><p className="text-3xl font-bold">{data?.heat_trend_5yr?.current}°C</p></div>
          <div className="text-2xl text-gray-400">→</div>
          <div className="text-center"><p className="text-sm text-gray-500">Projected</p><p className="text-3xl font-bold text-orange-500">{data?.heat_trend_5yr?.projection?.toFixed(1)}°C</p></div>
          <div className="text-sm text-orange-500 font-medium">+{data?.heat_trend_5yr?.increase}°C increase</div>
        </div>
      </div>
      <div className="bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl p-6 text-white">
        <h2 className="text-xl font-semibold mb-2">Migration Pressure</h2>
        <p className="text-5xl font-bold mb-2">{data?.migration_pressure?.score}%</p>
        <p className="text-lg opacity-90">{data?.migration_pressure?.level} Pressure</p>
        <p className="text-sm opacity-80 mt-2">{data?.migration_pressure?.description}</p>
      </div>
      <div className={`rounded-xl p-6 ${data?.relocation_advice?.should_relocate?"bg-red-50 border border-red-200":"bg-green-50 border border-green-200"}`}>
        <h2 className="text-lg font-semibold mb-2">{data?.relocation_advice?.should_relocate?"⚠️":"✅"} Should You Relocate?</h2>
        <p className="text-gray-800">{data?.relocation_advice?.recommendation}</p>
      </div>
    </div>
  );
}
