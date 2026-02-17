type Props = { speed: number; direction?: number; gust?: number; };

function degToCompass(d: number) { return ["N","NE","E","SE","S","SW","W","NW"][Math.round(d/45)%8]; }

function WindLines({ speed }: { speed: number }) {
  const dur = speed<4?6:speed<10?4:speed<20?3:2;
  return (
    <svg viewBox="0 0 300 90" className="w-full h-full" fill="none">
      <path d="M10 25 H180 C210 25 210 5 185 5" stroke="#c7d9ef" strokeWidth="10" strokeLinecap="round" className="wind-path" style={{ animationDuration:`${dur}s` }} />
      <path d="M30 45 H260 C290 45 290 25 265 25" stroke="#b9d0eb" strokeWidth="10" strokeLinecap="round" className="wind-path" style={{ animationDuration:`${dur+0.5}s` }} />
      <path d="M10 65 H160 C190 65 190 85 165 85" stroke="#d6e4f5" strokeWidth="10" strokeLinecap="round" className="wind-path" style={{ animationDuration:`${dur+1}s` }} />
    </svg>
  );
}

export default function WindCard({ speed, direction=0, gust }: Props) {
  const level = speed<4?"Calm":speed<10?"Light breeze":speed<18?"Breezy":speed<28?"Windy":"Strong";
  return (
    <div className="relative bg-white rounded-2xl p-4 shadow-sm overflow-hidden">
      <p className="text-sm font-medium text-gray-500 mb-1">Wind</p>
      <div className="flex items-end gap-1"><span className="text-4xl font-semibold text-gray-900">{Math.round(speed)}</span><span className="text-sm text-gray-500 mb-1">km/h</span></div>
      <p className="text-sm text-gray-600">{level}</p>
      {gust && <p className="text-xs text-gray-400 mt-1">Gusts up to {Math.round(gust)} km/h</p>}
      <div className="absolute top-4 right-4 flex flex-col items-center">
        <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-lg transition-transform duration-500" style={{ transform:`rotate(${direction}deg)` }}>↑</div>
        <span className="text-xs text-gray-500 mt-1">{degToCompass(direction)}</span>
      </div>
      <div className="absolute bottom-2 left-2 right-2 h-20"><WindLines speed={speed} /></div>
    </div>
  );
}
