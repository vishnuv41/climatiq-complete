import UVCard from "./UVCard";
import UVTrendChart from "../charts/UVTrendChart";

interface Props { open: boolean; onClose: () => void; uvView: "card"|"chart"; setUvView: (v: "card"|"chart") => void; uv: number; isNight: boolean; hourly: any[]; }

export default function UVExpandModal({ open, onClose, uvView, setUvView, uv, isNight, hourly }: Props) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/30 flex items-center justify-center">
      <div className="bg-white rounded-3xl shadow-xl w-[900px] max-w-[95%] p-6 relative">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">UV Details</h2>
          <div className="flex items-center gap-3">
            <button onClick={() => setUvView("card")} className={`px-3 py-1 text-sm rounded-lg ${uvView==="card"?"bg-blue-600 text-white":"bg-gray-200 text-gray-700"}`}>Card</button>
            <button onClick={() => setUvView("chart")} className={`px-3 py-1 text-sm rounded-lg ${uvView==="chart"?"bg-blue-600 text-white":"bg-gray-200 text-gray-700"}`}>Chart</button>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-900 text-lg font-bold">✕</button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <UVCard uv={uv} isNight={isNight} />
          <UVTrendChart hourly={hourly} />
        </div>
      </div>
    </div>
  );
}
