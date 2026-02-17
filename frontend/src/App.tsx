import { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import ClimateRisk from "./components/ClimateRisk";
import HealthImpact from "./components/HealthImpact";
import DisasterAlert from "./components/DisasterAlert";
import MigrationInsights from "./components/MigrationInsights";
import GlobalMap from "./components/GlobalMap";
import HistoricalTrends from "./components/HistoricalTrends";
import AIPredictions from "./components/AIPredictions";
import CompareCities from "./components/CompareCities";
import Settings from "./components/Settings";
import Sidebar from "./components/Sidebar";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

function computeHeatIndex(t: number, h: number) {
  const hi = -8.784695 + 1.61139411*t + 2.338549*h - 0.14611605*t*h
    - 0.012308094*t*t - 0.016424828*h*h + 0.002211732*t*t*h
    + 0.00072546*t*h*h - 0.000003582*t*t*h*h;
  return Math.round(hi * 10) / 10;
}

function computeDewPoint(temp: number, humidity: number) {
  const a = 17.27, b = 237.7;
  const alpha = ((a * temp) / (b + temp)) + Math.log(humidity / 100);
  return Math.round(((b * alpha) / (a - alpha)) * 10) / 10;
}

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [data, setData] = useState<any>(null);
  const [city, setCity] = useState("Chennai");
  const [lat, setLat] = useState(13.08);
  const [lon, setLon] = useState(80.27);

  useEffect(() => {
    fetch(`${API_BASE}/climate?lat=${lat}&lon=${lon}`)
      .then(r => r.json())
      .then(d => {
        const trend = d.trend.map((x: any) => ({
          ...x,
          time: x.t ? x.t.split("T")[1].slice(0,5) : "",
          dewPoint: computeDewPoint(x.temp, x.humidity),
          heatIndex: computeHeatIndex(x.temp, x.humidity)
        }));
        setData({ ...d, dewPoint: computeDewPoint(d.current.temp, d.current.humidity), heatIndex: computeHeatIndex(d.current.temp, d.current.humidity), trend });
      })
      .catch(console.error);
  }, [lat, lon]);

  async function searchCity(query: string) {
    try {
      const geo = await fetch(`https://nominatim.openstreetmap.org/search?q=${query}&format=json&limit=1`).then(r => r.json());
      if (!geo || geo.length === 0) return alert("City not found");
      setLat(parseFloat(geo[0].lat));
      setLon(parseFloat(geo[0].lon));
      setCity(geo[0].display_name.split(",")[0]);
    } catch(e) { console.error(e); }
  }

  if (!data) return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-50 to-white">
      <div className="text-center">
        <div className="text-5xl mb-4">🌍</div>
        <p className="text-gray-600 text-lg">Loading ClimatIQ...</p>
      </div>
    </div>
  );

  const renderContent = () => {
    switch(activeTab) {
      case "dashboard": return <Dashboard data={data} city={city} onSearch={searchCity} />;
      case "climate-risk": return <ClimateRisk lat={lat} lon={lon} />;
      case "health-impact": return <HealthImpact lat={lat} lon={lon} />;
      case "disaster-alert": return <DisasterAlert lat={lat} lon={lon} />;
      case "migration": return <MigrationInsights lat={lat} lon={lon} />;
      case "global-map": return <GlobalMap />;
      case "historical": return <HistoricalTrends lat={lat} lon={lon} />;
      case "ai-predictions": return <AIPredictions lat={lat} lon={lon} />;
      case "compare": return <CompareCities />;
      case "settings": return <Settings />;
      default: return <Dashboard data={data} city={city} onSearch={searchCity} />;
    }
  };

  return (
    <div className="flex h-screen w-screen bg-gradient-to-br from-[#e9f3ff] via-[#f6faff] to-white overflow-hidden">
      <Sidebar active={activeTab} onChange={setActiveTab} />
      <main className="flex-1 px-6 py-3 overflow-auto">{renderContent()}</main>
    </div>
  );
}
