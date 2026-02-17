import { useState } from "react";

export default function GlobalMap() {
  const [layer, setLayer] = useState("temperature");
  const layers = ["temperature","aqi","uv","heat_risk","flood_risk","drought"];
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold text-gray-900">Global Climate Map</h1>
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex flex-wrap gap-2 mb-4">
          {layers.map(l => (
            <button key={l} onClick={() => setLayer(l)} className={`px-3 py-1 rounded-lg text-sm capitalize transition-colors ${layer===l?"bg-blue-500 text-white":"bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
              {l.replace("_"," ")}
            </button>
          ))}
        </div>
        <div className="h-[500px] bg-gradient-to-b from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
          <div className="text-center text-gray-600">
            <p className="text-6xl mb-4">🗺️</p>
            <p className="text-xl font-medium">Global {layer.replace("_"," ")} Map</p>
            <p className="text-sm text-gray-500 mt-2">Integrate Mapbox or Leaflet for interactive heatmaps</p>
          </div>
        </div>
      </div>
    </div>
  );
}
