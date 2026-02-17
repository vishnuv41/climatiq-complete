interface Props { temp: number; insights: string[]; emoji: string; }
export default function InsightsCard({ temp, insights, emoji }: Props) {
  return (
    <div className="rounded-2xl bg-white shadow-sm border border-gray-100 p-6">
      <div className="text-lg font-medium text-gray-700 mb-1">Now</div>
      <div className="flex items-center gap-2 mb-3">
        <div className="text-6xl font-semibold text-gray-900 leading-none">{Math.round(temp)}°</div>
        <div className="text-6xl leading-none">{emoji}</div>
      </div>
      <div className="space-y-[3px] text-[15px] text-gray-700">
        {insights.map((line, i) => <div key={i}>{line}</div>)}
      </div>
    </div>
  );
}
