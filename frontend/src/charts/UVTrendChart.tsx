import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function UVTrendChart({ hourly }: { hourly: { time: string; uv: number }[] }) {
  const data = hourly.map(h => ({ time: h.time, uv: h.uv||0 }));
  return (
    <div className="flex flex-col h-full w-full min-h-[200px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top:10,right:20,left:0,bottom:0 }}>
          <defs>
            <linearGradient id="uvFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22c55e" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#22c55e" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <XAxis dataKey="time" tick={{ fontSize:10,fill:"#6b7280" }} axisLine={false} tickLine={false} />
          <YAxis domain={[0,12]} width={30} tick={{ fontSize:10,fill:"#6b7280" }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ fontSize:"12px",borderRadius:"8px",border:"none" }} />
          <Area type="monotone" dataKey="uv" stroke="none" fill="url(#uvFill)" />
          <Area type="monotone" dataKey="uv" stroke="#16a34a" strokeWidth={2} fill="none" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
