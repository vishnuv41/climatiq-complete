import { useState, useEffect } from "react";

interface Props { lat: number; lon: number; }
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

function RiskBar({ title, value, unit, color }: { title: string; value: number; unit: string; color: string }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <h3 className="text-sm font-medium text-gray-600 mb-2">{title}</h3>
      <div className="text-3xl font-bold mb-2" style={{ color }}>{Math.round(value)}{unit}</div>
      <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(value,100)}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}

export default function DisasterAlert({ lat, lon }: Props) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/disaster-alerts?lat=${lat}&lon=${lon}`)
      .then(r => r.json()).then(d => { setData(d); setLoading(false); }).catch(console.error);
  }, [lat, lon]);

  if (loading) return <div className="flex justify-center p-8 text-gray-500">Loading disaster alerts...</div>;
  const risks = data?.disaster_risks || {};

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold text-gray-900">Disaster Alerts</h1>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse inline-block" />
          Active Alerts ({data?.active_alerts?.length || 0})
        </h2>
        {data?.active_alerts?.length > 0 ? (
          <div className="space-y-3">
            {data.active_alerts.map((a: any, i: number) => (
              <div key={i} className={`p-4 rounded-lg border-l-4 ${a.severity==="high"?"border-red-500 bg-red-50":a.severity==="moderate"?"border-yellow-500 bg-yellow-50":"border-blue-500 bg-blue-50"}`}>
                <div className="flex justify-between"><h3 className="font-semibold">{a.title}</h3><span className="text-xs text-gray-500">{new Date(a.time).toLocaleTimeString()}</span></div>
                <p className="text-sm text-gray-700">{a.description}</p>
              </div>
            ))}
          </div>
        ) : <p className="text-gray-500 py-4">✅ No active alerts for this region</p>}
      </div>
      <div className="grid grid-cols-3 gap-4">
        <RiskBar title="Flood Risk" value={risks.flood?.probability||0} unit="%" color="#3b82f6" />
        <RiskBar title="Storm Risk" value={risks.storm?.probability||0} unit="%" color="#f97316" />
        <RiskBar title="Drought Index" value={risks.drought?.index||0} unit="" color="#eab308" />
        <RiskBar title="Cold Wave" value={risks.cold_wave?.index||0} unit="" color="#a855f7" />
        <RiskBar title="Wildfire Risk" value={risks.wildfire?.risk||0} unit="%" color="#ef4444" />
        <RiskBar title="Cyclone Alert" value={data?.cyclone_tracker?.active?75:10} unit="%" color="#8b5cf6" />
      </div>
    </div>
  );
}
