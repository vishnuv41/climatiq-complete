import { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

interface Props { open: boolean; type: "temp"|"humidity"|null; data: any[]; onClose: () => void; }

export default function ExpandModal({ open, type, data, onClose }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!open || !type || !canvasRef.current) return;
    if (chartRef.current) { chartRef.current.destroy(); chartRef.current = null; }
    const labels = data.map(d => d.time);
    const values = type==="temp" ? data.map(d => d.temp) : data.map(d => d.humidity);
    const color = type==="temp"?"#3b82f6":"#8b5cf6";
    chartRef.current = new Chart(canvasRef.current, {
      type: "line",
      data: { labels, datasets: [{ data:values, borderColor:color, backgroundColor:`${color}22`, borderWidth:2.5, tension:0.35, fill:true, pointRadius:0 }] },
      options: { responsive:true, maintainAspectRatio:false, scales:{ x:{ticks:{color:"#475569"},grid:{display:false}}, y:{ticks:{color:"#475569"},grid:{color:"#e2e8f0"}} }, plugins:{ legend:{display:false} } }
    });
    return () => { if (chartRef.current) { chartRef.current.destroy(); chartRef.current = null; } };
  }, [open, type, data]);

  if (!open || !type) return null;
  const title = type==="temp"?"Temperature Trend":"Humidity Trend";

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-5 w-[75vw] h-[70vh] shadow-xl relative">
        <button onClick={onClose} className="absolute right-4 top-3 text-gray-600 hover:text-black font-medium">Close ✕</button>
        <h2 className="text-lg font-semibold mb-3">{title}</h2>
        <div className="w-full h-[85%]"><canvas ref={canvasRef} /></div>
      </div>
    </div>
  );
}
