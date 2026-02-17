import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

interface Props { title: string; type: "temp"|"humidity"; data: any[]; onClick?: () => void; }

export default function MiniChart({ title, type, data, onClick }: Props) {
  const key = type==="temp"?"temp":"humidity";
  const color = type==="temp"?"#3b82f6":"#a855f7";
  return (
    <div onClick={onClick} className="bg-white rounded-xl shadow-sm p-3 cursor-pointer hover:shadow-lg hover:-translate-y-[2px] transition-all">
      <div className="text-[13px] font-semibold text-gray-700 mb-1">{title}</div>
      <ResponsiveContainer width="100%" height={120}>
        <AreaChart data={data} margin={{ top:5,right:5,left:0,bottom:0 }}>
          <defs>
            <linearGradient id={`${key}-fill`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.35} />
              <stop offset="100%" stopColor={color} stopOpacity={0.08} />
            </linearGradient>
          </defs>
          <XAxis dataKey="time" tick={{ fontSize:9,fill:"#64748b" }} axisLine={false} tickLine={false} />
          <YAxis width={22} tick={{ fontSize:9,fill:"#64748b" }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ background:"#fff",borderRadius:"8px",padding:"4px 8px",border:"1px solid #e5e7eb",fontSize:"11px" }} />
          <Area type="monotone" dataKey={key} stroke={color} strokeWidth={2} fill={`url(#${key}-fill)`} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
