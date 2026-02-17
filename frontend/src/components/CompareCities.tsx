import { useState } from "react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function CompareCities() {
  const [cities, setCities] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const addCity = () => { if (input.trim() && cities.length < 4) { setCities([...cities, input.trim()]); setInput(""); } };
  const removeCity = (i: number) => setCities(cities.filter((_,idx) => idx !== i));

  const compare = async () => {
    if (cities.length < 2) return alert("Add at least 2 cities");
    setLoading(true);
    try {
      const params = cities.map(c => `cities=${encodeURIComponent(c)}`).join("&");
      const res = await fetch(`${API_BASE}/compare-cities?${params}`);
      setData(await res.json());
    } catch(e) { console.error(e); }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold text-gray-900">Compare Cities</h1>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex gap-2 mb-4">
          <input type="text" value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key==="Enter" && addCity()}
            placeholder="Enter city name (e.g. Chennai, London)" className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300" />
          <button onClick={addCity} className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">Add</button>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {cities.map((c,i) => (
            <span key={i} className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
              {c} <button onClick={() => removeCity(i)} className="text-blue-400 hover:text-red-500 ml-1">×</button>
            </span>
          ))}
        </div>
        <button onClick={compare} disabled={loading} className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50">
          {loading ? "Comparing..." : "Compare Cities"}
        </button>
      </div>

      {data && (
        <div className="grid grid-cols-2 gap-4">
          {data.cities?.map((city: any, i: number) => (
            <div key={i} className={`bg-white rounded-xl shadow-sm p-6 ${city.is_winner?"border-2 border-yellow-400":""}`}>
              {city.is_winner && <div className="text-yellow-500 text-sm font-medium mb-2">🏆 Best Climate</div>}
              <h3 className="text-xl font-semibold mb-4">{city.name}</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {[["🌡️ Temperature",`${city.temp}°C`],["😊 Feels Like",`${city.feels}°C`],["💧 Humidity",`${city.humidity}%`],["💨 AQI",`${city.aqi} (${city.aqi_cat})`],["☀️ UV Index",city.uv],["🌿 Stability",`${city.csi}/100`]].map(([label,val]) => (
                  <div key={label as string} className="bg-gray-50 rounded p-2">
                    <p className="text-gray-500 text-xs">{label}</p>
                    <p className="font-semibold">{val}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
