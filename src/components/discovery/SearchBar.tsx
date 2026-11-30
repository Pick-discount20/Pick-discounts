'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Sparkles } from 'lucide-react';

export const POPULAR_SEARCH_SUGGESTIONS = [
  { label: 'Restaurants & Cafes', category: 'Dining', icon: '🍽️' },
  { label: 'Home Cleaners & Plumbers', category: 'Home Services', icon: '🔧' },
  { label: 'Dentists & Healthcare', category: 'Healthcare', icon: '🦷' },
  { label: 'Beauty Salons & Spas', category: 'Wellness', icon: '✨' },
  { label: 'Auto Detailing & Mechanics', category: 'Automotive', icon: '🚗' },
  { label: 'Real Estate & Movers', category: 'Professional', icon: '🏢' },
];

interface SearchBarProps {
  initialKeyword?: string;
  className?: string;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  initialKeyword = '',
  className = '',
  placeholder = 'Find local businesses, deals and services',
}) => {
  const router = useRouter();
  const [keyword, setKeyword] = useState(initialKeyword);
  const [keywordSuggestionsOpen, setKeywordSuggestionsOpen] = useState(false);

  const containerRef = useRef<HTMLFormElement>(null);
  const keywordInputRef = useRef<HTMLInputElement>(null);

  // Close dropdown on outside click or escape key
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setKeywordSuggestionsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setKeywordSuggestionsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const filteredSuggestions = POPULAR_SEARCH_SUGGESTIONS.filter((item) =>
    item.label.toLowerCase().includes(keyword.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setKeywordSuggestionsOpen(false);

    const params = new URLSearchParams();
    if (keyword.trim()) params.set('q', keyword.trim());
    params.set('radius', '5');

    router.push(`/search?${params.toString()}`);
  };

  const handleSelectSuggestion = (suggestedLabel: string) => {
    setKeyword(suggestedLabel);
    setKeywordSuggestionsOpen(false);
    const params = new URLSearchParams();
    params.set('q', suggestedLabel);
    params.set('radius', '5');
    router.push(`/search?${params.toString()}`);
  };

  return (
    <form
      ref={containerRef}
      onSubmit={handleSubmit}
      className={`relative w-full bg-white h-11 md:h-12 rounded-xl border border-slate-300 shadow-md flex items-center pr-1.5 pl-3.5 cursor-text transition-all focus-within:ring-2 focus-within:ring-[#D32323] focus-within:border-transparent ${className}`}
      role="search"
      aria-label="Local business search"
      onClick={() => keywordInputRef.current?.focus()}
    >
      {/* Search icon */}
      <Search className="w-4 h-4 text-slate-400 shrink-0 mr-2.5 select-none pointer-events-none" aria-hidden="true" />

      {/* Input */}
      <input
        id="search-keyword-input"
        ref={keywordInputRef}
        type="text"
        value={keyword}
        onChange={(e) => {
          setKeyword(e.target.value);
          setKeywordSuggestionsOpen(true);
        }}
        onFocus={() => {
          setKeywordSuggestionsOpen(true);
        }}
        placeholder={placeholder}
        aria-label="Search businesses"
        autoComplete="off"
        className="w-full h-full bg-transparent text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none"
      />

      {/* Search Button (Red Accent) */}
      <button
        type="submit"
        className="h-8 md:h-9 px-3.5 bg-[#D32323] hover:bg-[#B51D1D] active:scale-95 text-white rounded-lg flex items-center justify-center transition-all shrink-0 cursor-pointer shadow-sm"
        aria-label="Submit search"
      >
        <Search className="w-4 h-4 text-white" />
      </button>

      {/* Autocomplete Suggestions Dropdown */}
      {keywordSuggestionsOpen && (
        <div
          className="absolute top-[calc(100%+8px)] left-0 right-0 bg-white rounded-xl shadow-2xl border border-slate-200 py-2 z-50 animate-in fade-in duration-150"
          role="listbox"
        >
          <div className="px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#D32323]" />
            <span>Popular Categories</span>
          </div>
          <div className="max-h-64 overflow-y-auto divide-y divide-slate-100">
            {filteredSuggestions.length > 0 ? (
              filteredSuggestions.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectSuggestion(item.label)}
                  className="w-full text-left px-3.5 py-2.5 hover:bg-slate-50 flex items-center justify-between text-xs sm:text-sm text-slate-800 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-base">{item.icon}</span>
                    <span className="font-medium text-slate-900">{item.label}</span>
                  </div>
                  <span className="text-[10px] bg-slate-100 text-slate-600 font-semibold px-2 py-0.5 rounded-full">
                    {item.category}
                  </span>
                </button>
              ))
            ) : (
              <div className="px-3.5 py-3 text-xs text-slate-500">
                Press Enter to search for &ldquo;{keyword}&rdquo;
              </div>
            )}
          </div>
        </div>
      )}
    </form>
  );
};
