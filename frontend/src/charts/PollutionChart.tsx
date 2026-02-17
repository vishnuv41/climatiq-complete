import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function PollutionChart({ data }: { data: any[] }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4">
      <h2 className="text-[15px] font-semibold text-gray-800 mb-2">PM2.5 Trend (Air Pollution)</h2>
      <ResponsiveContainer width="100%" height={140}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="pollFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <XAxis dataKey="time" tick={{ fontSize:10,fill:"#64748b" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize:10,fill:"#64748b" }} width={28} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ background:"white",borderRadius:"8px",fontSize:"11px",border:"1px solid #e5e7eb" }} />
          <Area type="monotone" dataKey="pm25" stroke="#7c3aed" strokeWidth={2} fill="url(#pollFill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
