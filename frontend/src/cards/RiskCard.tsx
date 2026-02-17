// RiskCard
export default function RiskCard({ title, level, color, description }: { title: string; level: number; color: string; description: string }) {
  const labels = ["Low","Moderate","High","Severe","Critical"];
  const r=40, circ=2*Math.PI*r;
  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <h3 className="text-lg font-semibold mb-3">{title}</h3>
      <div className="flex items-center gap-3 mb-3">
        <div className="relative w-16 h-16">
          <svg viewBox="0 0 100 100" className="transform -rotate-90">
            <circle cx="50" cy="50" r={r} fill="none" stroke="#e5e7eb" strokeWidth="8" />
            <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="8"
              strokeDasharray={`${circ*(level/5)} ${circ*(1-level/5)}`} />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center"><span className="text-lg font-bold">{level}</span></div>
        </div>
        <span className="text-xl font-semibold" style={{ color }}>{labels[Math.min(4,level-1)]}</span>
      </div>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
