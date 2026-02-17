import { useState, useEffect } from "react";
import Gauge from "../charts/Gauge";

interface Props { lat: number; lon: number; }
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function HealthImpact({ lat, lon }: Props) {
  const [data, setData] = useState<any>(null);
  const [group, setGroup] = useState("general");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`${API_BASE}/health-risks?lat=${lat}&lon=${lon}&vulnerable_group=${group}`)
      .then(r => r.json()).then(d => { setData(d); setLoading(false); }).catch(console.error);
  }, [lat, lon, group]);

  if (loading) return <div className="flex justify-center p-8 text-gray-500">Loading health risks...</div>;

  const risks = [
    { label: "Heat Risk", data: data?.heat_risk },
    { label: "Air Risk", data: data?.air_risk },
    { label: "Respiratory Risk", data: data?.respiratory_risk },
    { label: "Heat Stroke Risk", data: data?.heat_stroke_risk },
    { label: "Viral Risk", data: data?.viral_risk },
    { label: "Dehydration Risk", data: data?.dehydration_risk },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div><h1 className="text-3xl font-semibold text-gray-900">Health Impact</h1><p className="text-sm text-gray-500">Climate-related health risks</p></div>
        <div className="bg-white rounded-lg shadow-sm p-3">
          <label className="text-sm font-medium mr-2">Vulnerable Group:</label>
          <select value={group} onChange={e => setGroup(e.target.value)} className="border rounded-md p-1 text-sm">
            <option value="general">General</option>
            <option value="elderly">Elderly</option>
            <option value="child">Child</option>
            <option value="asthma">Asthma</option>
            <option value="outdoor_worker">Outdoor Worker</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-6">
        {risks.map((r,i) => {
          const lvl = r.data?.level || 1;
          const color = r.data?.color || "#22c55e";
          return (
            <div key={i} className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-3">{r.label}</h3>
              <div className="flex items-center justify-center mb-3"><Gauge value={lvl*20} max={100} label="" color={color} size={100} /></div>
              <div className="text-center">
                <span className="inline-block px-3 py-1 rounded-full text-sm font-medium" style={{ backgroundColor: `${color}20`, color }}>
                  {r.data?.label || "Low"}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
