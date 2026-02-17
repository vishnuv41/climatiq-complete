import { useState, useEffect } from "react";
import Gauge from "../charts/Gauge";

interface Props { lat: number; lon: number; }
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function ClimateRisk({ lat, lon }: Props) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/disaster-alerts?lat=${lat}&lon=${lon}`)
      .then(r => r.json()).then(d => { setData(d.disaster_risks); setLoading(false); }).catch(console.error);
  }, [lat, lon]);

  if (loading) return <div className="flex justify-center p-8 text-gray-500">Loading climate risks...</div>;

  const risks = [
    { label: "Flood Risk", value: Math.max(1, data?.flood?.level || 1), color: "#3b82f6" },
    { label: "Storm Risk", value: Math.max(1, data?.storm?.level || 1), color: "#f97316" },
    { label: "Drought Risk", value: Math.max(1, data?.drought?.level || 1), color: "#eab308" },
    { label: "Cold Wave", value: Math.max(1, data?.cold_wave?.level || 1), color: "#a855f7" },
    { label: "Wildfire Risk", value: Math.max(1, data?.wildfire?.level || 1), color: "#ef4444" },
    { label: "Air Quality", value: 2, color: "#8b5cf6" },
  ];

  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-semibold text-gray-900">Climate Risk Analysis</h1><p className="text-sm text-gray-500">Real-time risk assessment</p></div>
      <div className="grid grid-cols-3 gap-6">
        {risks.map((r,i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm p-5">
            <h3 className="text-lg font-semibold mb-3">{r.label}</h3>
            <div className="flex items-center gap-4">
              <Gauge value={r.value * 20} max={100} label="" color={r.color} size={80} />
              <span className="text-lg font-semibold" style={{ color: r.color }}>{["Low","Moderate","High","Severe","Critical"][Math.min(4, r.value-1)]}</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full mt-3 overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${r.value*20}%`, backgroundColor: r.color }} />
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4">Climate Gauges</h2>
        <div className="grid grid-cols-3 gap-8">
          <Gauge value={65} max={100} label="Climate Stability" color="#22c55e" />
          <Gauge value={42} max={100} label="Heat Stress" color="#ef4444" />
          <Gauge value={38} max={100} label="Air Quality Index" color="#8b5cf6" />
        </div>
      </div>
    </div>
  );
}
