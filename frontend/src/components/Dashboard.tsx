import { useState } from "react";
import Topbar from "./Topbar";
import TempCard from "../cards/TempCard";
import AQICard from "../cards/AQICard";
import HumidityCard from "../cards/HumidityCard";
import HeatIndexCard from "../cards/HeatIndexCard";
import HealthRiskCard from "../cards/HealthRiskCard";
import DewPointCard from "../cards/DewPointCard";
import UVCard from "../cards/UVCard";
import WindCard from "../cards/WindCard";
import InsightsCard from "../cards/InsightsCard";
import HourlyForecastCard from "../cards/HourlyForecastCard";
import PollutionChart from "../charts/PollutionChart";
import MiniChart from "../charts/MiniChart";
import ExpandModal from "../charts/ExpandModal";
import UVExpandModal from "../cards/UVExpandModal";

interface Props { data: any; city: string; onSearch: (city: string) => void; }

const fmt = (s: string) => s?.split("T")[1]?.slice(0,5) || "";

export default function Dashboard({ data, city, onSearch }: Props) {
  const [expanded, setExpanded] = useState<null | "temp" | "humidity">(null);
  const [uvExpanded, setUvExpanded] = useState(false);
  const [uvView, setUvView] = useState<"card"|"chart">("card");

  const now = new Date(data.local_time);
  const { temp, humidity, wind_speed, wind_dir, wind_gust } = data.current;
  const aqi = data.air.aqi;
  const uv = data.is_night ? 0 : data.current.uv;
  const dew = data.dewPoint;
  const heatIndex = data.heatIndex;

  let emoji = "☀️";
  if (data.is_night) emoji = "🌙";
  else if (temp <= 0) emoji = "❄️";
  else if (heatIndex > 40) emoji = "🥵";
  else if (heatIndex > 32) emoji = "🌞";
  else emoji = "⛅";

  const insights: string[] = [];
  if (data.is_night) insights.push(temp < 15 ? "Cool night — layered clothing ideal 🌙🧣" : "Mild night — pleasant outdoors 🌙😊");
  else if (heatIndex > 40) insights.push("Dangerous heat — avoid sun & hydrate 🥵💧");
  else if (heatIndex > 32) insights.push("Hot & humid — high discomfort 😓💦");
  else insights.push("Comfortable weather — good for outdoor activity 🌤️");

  if (aqi > 200) insights.push("Very unhealthy — limit outdoor exposure 😷⚠️");
  else if (aqi > 100) insights.push("Moderate air — sensitive groups caution 🌫️");
  else insights.push("Good air quality — safe outdoors 🌬️");

  if (humidity > 70) insights.push("High humidity — sweating likely 💧😓");
  else if (humidity < 30) insights.push("Low humidity — hydrate skin 💧🧴");
  else insights.push("Comfortable humidity 😊");

  if (data.is_night) insights.push("No UV exposure — safe 🌙");
  else if (uv < 3) insights.push("Low UV — sunglasses optional 🕶️");
  else if (uv < 8) insights.push("Moderate-High UV — SPF recommended 🧴");
  else insights.push("Very high UV — SPF50 + shade 🌞⚠️");

  insights.push(`Sunrise ${fmt(data.sun.sunrise)} 🌅 / Sunset ${fmt(data.sun.sunset)} 🌄`);

  const hourly = data.trend.map((x: any) => ({ time: x.time, temp: x.temp, uv: x.uv, precip: x.precip, humidity: x.humidity }));

  return (
    <div className="space-y-4">
      <Topbar onSearch={onSearch} />
      <div className="mb-2">
        <h1 className="text-4xl font-semibold text-gray-900">ClimatIQ</h1>
        <p className="text-sm text-gray-500">Climate Intelligence — {data.location.city}, {data.location.state}</p>
        <p className="text-xs text-gray-500 italic">Showing: {city} • {now.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</p>
      </div>

      <div className="grid grid-cols-4 gap-3 items-stretch">
        <div className="col-span-3"><InsightsCard temp={temp} emoji={emoji} insights={insights} /></div>
        <div onClick={() => setUvExpanded(true)} className="cursor-pointer h-full"><UVCard uv={uv} isNight={data.is_night} /></div>
      </div>

      <UVExpandModal open={uvExpanded} onClose={() => setUvExpanded(false)} uvView={uvView} setUvView={setUvView} uv={uv} isNight={data.is_night} hourly={hourly} />

      <div className="grid grid-cols-4 gap-3">
        <div className="col-span-3"><HourlyForecastCard hourly={hourly} sunrise={fmt(data.sun.sunrise)} sunset={fmt(data.sun.sunset)} /></div>
        <WindCard speed={wind_speed} direction={wind_dir} gust={wind_gust} />
      </div>

      <div className="grid grid-cols-4 gap-4">
        <TempCard temp={temp} />
        <AQICard aqi={aqi} cat={data.air.aqi_cat} />
        <HumidityCard humidity={humidity} />
        <HeatIndexCard heat={heatIndex} isNight={data.is_night} />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2"><PollutionChart data={data.trend} /></div>
        <HealthRiskCard aqi={aqi} humidity={humidity} heat={heatIndex} dew={dew} isNight={data.is_night} />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <MiniChart title="Temperature (°C)" type="temp" data={data.trend} onClick={() => setExpanded("temp")} />
        <MiniChart title="Humidity (%)" type="humidity" data={data.trend} onClick={() => setExpanded("humidity")} />
        <DewPointCard dew={dew} />
      </div>

      <ExpandModal open={expanded !== null} type={expanded} data={data.trend} onClose={() => setExpanded(null)} />
    </div>
  );
}
