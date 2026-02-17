import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function ComparisonChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="temp" fill="#3b82f6" name="Temperature °C" />
        <Bar dataKey="aqi" fill="#ef4444" name="AQI" />
        <Bar dataKey="csi" fill="#22c55e" name="Stability" />
      </BarChart>
    </ResponsiveContainer>
  );
}
