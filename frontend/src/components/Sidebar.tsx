import { useState } from "react";
import { FiHome, FiSettings, FiAlertTriangle, FiHeart, FiUsers, FiMap, FiClock, FiCpu, FiGitBranch } from "react-icons/fi";

interface Props { active: string; onChange: (x: string) => void; }

const items = [
  { key: "dashboard", icon: FiHome, label: "Dashboard" },
  { key: "climate-risk", icon: FiAlertTriangle, label: "Climate Risk" },
  { key: "health-impact", icon: FiHeart, label: "Health Impact" },
  { key: "disaster-alert", icon: FiAlertTriangle, label: "Disaster Alerts" },
  { key: "migration", icon: FiUsers, label: "Migration" },
  { key: "global-map", icon: FiMap, label: "Global Map" },
  { key: "historical", icon: FiClock, label: "Historical" },
  { key: "ai-predictions", icon: FiCpu, label: "AI Predictions" },
  { key: "compare", icon: FiGitBranch, label: "Compare Cities" },
  { key: "settings", icon: FiSettings, label: "Settings" },
];

export default function Sidebar({ active, onChange }: Props) {
  const [expanded, setExpanded] = useState(true);
  return (
    <aside className="h-full py-5 flex flex-col gap-4 bg-white/70 backdrop-blur-lg transition-all duration-300 shadow-sm" style={{ width: expanded ? 220 : 80 }}>
      <div className="flex items-center gap-3 px-4 mb-3 cursor-pointer" onClick={() => setExpanded(!expanded)}>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-green-400 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">CQ</div>
        {expanded && <span className="font-semibold text-gray-800 text-[18px] tracking-tight">ClimatIQ</span>}
      </div>
      <div className="flex flex-col gap-1 px-2 mt-2">
        {items.map(({ key, icon: Icon, label }) => (
          <button key={key} onClick={() => onChange(key)}
            className={`flex items-center ${expanded ? "gap-3 justify-start px-3" : "justify-center px-0"} py-2.5 w-full rounded-xl transition-all duration-200 ${active === key ? "bg-blue-200/60 shadow-sm" : "hover:bg-gray-200/40"}`}>
            <Icon size={20} className={active === key ? "text-blue-700" : "text-gray-600"} />
            {expanded && <span className={`text-[14px] font-medium ${active === key ? "text-blue-700" : "text-gray-700"}`}>{label}</span>}
          </button>
        ))}
      </div>
    </aside>
  );
}
