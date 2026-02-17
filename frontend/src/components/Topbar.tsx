import { useState } from "react";
import { MagnifyingGlassIcon, BellIcon } from "@heroicons/react/24/outline";

interface Props { onSearch: (city: string) => void; }

export default function Topbar({ onSearch }: Props) {
  const [query, setQuery] = useState("");
  return (
    <div className="flex justify-end items-center mb-4 gap-3">
      <div className="flex items-center gap-2 px-3 py-[6px] bg-white/50 backdrop-blur-md border border-white/30 rounded-full shadow-sm">
        <MagnifyingGlassIcon className="w-4 h-4 text-gray-500" />
        <input className="bg-transparent outline-none text-sm text-gray-700 w-[170px] placeholder-gray-400"
          placeholder="Search city…" value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter" && query.trim()) { onSearch(query.trim()); setQuery(""); } }} />
      </div>
      <button className="p-2 rounded-lg hover:bg-gray-100 transition"><BellIcon className="w-5 h-5 text-gray-600" /></button>
      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-green-400 shadow-sm" />
    </div>
  );
}
