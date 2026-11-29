'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Sliders, ArrowRight } from 'lucide-react';

interface SearchPanelProps {
  className?: string;
  initialKeyword?: string;
  initialLocation?: string;
  initialRadius?: string;
}

export const SearchPanel: React.FC<SearchPanelProps> = ({
  className = '',
  initialKeyword = '',
  initialLocation = '',
  initialRadius = '5',
}) => {
  const router = useRouter();
  const [keyword, setKeyword] = useState(initialKeyword);
  const [location, setLocation] = useState(initialLocation);
  const [radius, setRadius] = useState(initialRadius);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set('q', keyword.trim());
    if (location.trim()) params.set('location', location.trim());
    if (radius) params.set('radius', radius);

    router.push(`/search?${params.toString()}`);
  };

  return (
    <div
      className={`w-full max-w-5xl mx-auto rounded-3xl bg-[#0F172A]/85 backdrop-blur-2xl border border-white/15 p-4 sm:p-5 shadow-2xl shadow-black/40 text-white ${className}`}
    >
      <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
        {/* Keyword Input */}
        <div className="flex-1 bg-white/[0.06] hover:bg-white/[0.09] border border-white/10 rounded-2xl px-4 py-3 transition-colors flex items-center gap-3">
          <Search className="w-5 h-5 text-blue-400 shrink-0" />
          <div className="flex-1 min-w-0">
            <label htmlFor="hp-keyword" className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Keyword or Business
            </label>
            <input
              id="hp-keyword"
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="e.g. Specialty coffee, dental clinic, salon..."
              className="w-full bg-transparent text-sm font-medium text-white placeholder-slate-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Location Input */}
        <div className="flex-1 bg-white/[0.06] hover:bg-white/[0.09] border border-white/10 rounded-2xl px-4 py-3 transition-colors flex items-center gap-3">
          <MapPin className="w-5 h-5 text-teal-400 shrink-0" />
          <div className="flex-1 min-w-0">
            <label htmlFor="hp-location" className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Locality or Area
            </label>
            <input
              id="hp-location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Indiranagar, Koramangala..."
              className="w-full bg-transparent text-sm font-medium text-white placeholder-slate-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Radius Selector */}
        <div className="bg-white/[0.06] hover:bg-white/[0.09] border border-white/10 rounded-2xl px-4 py-3 transition-colors flex items-center gap-3 shrink-0">
          <Sliders className="w-5 h-5 text-purple-400 shrink-0" />
          <div>
            <label htmlFor="hp-radius" className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Radius
            </label>
            <select
              id="hp-radius"
              value={radius}
              onChange={(e) => setRadius(e.target.value)}
              className="bg-transparent text-sm font-medium text-white focus:outline-none cursor-pointer pr-2"
            >
              <option value="5" className="bg-[#0F172A] text-white">5 km radius</option>
              <option value="10" className="bg-[#0F172A] text-white">10 km radius</option>
              <option value="20" className="bg-[#0F172A] text-white">20 km radius</option>
            </select>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-7 py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 transition-all hover:shadow-xl hover:shadow-blue-500/35 cursor-pointer shrink-0"
        >
          <span>Search</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
