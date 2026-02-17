import { useState } from "react";

export default function Settings() {
  const [units, setUnits] = useState("metric");
  const [theme, setTheme] = useState("light");
  const [refresh, setRefresh] = useState("5");

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold text-gray-900">Settings</h1>
      {[
        { title: "Units", options: [["metric","Metric (°C, km/h)"],["imperial","Imperial (°F, mph)"]], value: units, set: setUnits },
        { title: "Theme", options: [["light","Light"],["dark","Dark"],["system","System"]], value: theme, set: setTheme },
      ].map(({ title, options, value, set }) => (
        <div key={title} className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-4">{title}</h2>
          <div className="flex gap-4">
            {options.map(([val, label]) => (
              <label key={val} className="flex items-center gap-2 cursor-pointer">
                <input type="radio" checked={value===val} onChange={() => set(val)} className="accent-blue-500" />
                <span className="text-sm">{label}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4">Data Refresh Interval</h2>
        <select value={refresh} onChange={e => setRefresh(e.target.value)} className="border rounded-md p-2">
          <option value="1">1 minute</option><option value="5">5 minutes</option>
          <option value="15">15 minutes</option><option value="30">30 minutes</option>
        </select>
      </div>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-lg font-semibold mb-4">About ClimatIQ</h2>
        <p className="text-sm text-gray-600">Version 1.0.0 — Climate Intelligence Dashboard</p>
        <p className="text-sm text-gray-500 mt-1">Data sources: Open-Meteo, WAQI, OpenAQ, Nominatim</p>
      </div>
    </div>
  );
}
