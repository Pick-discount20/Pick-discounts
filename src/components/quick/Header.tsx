'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export const Header: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById('recentActivity');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="absolute top-0 left-0 w-full z-30 bg-transparent">
      <div className="max-w-[1360px] min-h-[72px] mx-auto px-5 sm:px-10 py-4 flex items-center gap-5 sm:gap-7">
        {/* Left: Text-only Pick Discount Brand Name (pure white, clearly visible over all hero slides) */}
        <Link
          href="/"
          onClick={handleScrollToTop}
          style={{ color: '#FFFFFF' }}
          className="text-white font-heading font-extrabold text-[25px] sm:text-[27px] tracking-[-0.02em] leading-tight shrink-0 select-none whitespace-nowrap [text-shadow:0_1px_4px_rgba(0,0,0,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
          aria-label="Pick Discount Home"
        >
          Pick Discount
        </Link>

        {/* Rounded Pill Search Bar (Desktop / Tablet) */}
        <form
          onSubmit={handleSearch}
          role="search"
          aria-label="Search businesses and deals"
          className="hidden md:flex items-center gap-2 flex-1 max-w-[460px] min-w-[220px] h-[46px] p-1 pl-[18px] bg-white rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.18)] transition-shadow duration-200 focus-within:ring-2 focus-within:ring-[#e60023]"
        >
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            name="find_desc"
            placeholder="Find the best deals, offers and discounts"
            autoComplete="off"
            aria-label="Search businesses"
            className="search-input-field flex-1 min-w-0 h-full py-0 border-0 outline-none bg-transparent"
          />
          <button
            type="submit"
            aria-label="Submit search"
            className="inline-flex items-center justify-center shrink-0 w-11 h-[38px] border-0 rounded-full bg-[#e60023] hover:bg-[#c90020] text-white cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#e60023]"
          >
            <svg
              className="w-[18px] h-[18px]"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="m21 21-5.482-5.482m-5.185 2.149a7.333 7.333 0 1 0 0-14.667 7.333 7.333 0 0 0 0 14.667Z"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </form>
      </div>

      {/* Mobile Search Bar Row (Transparent wrapper over Hero) */}
      <div className="md:hidden px-5 pb-3 bg-transparent">
        <form
          onSubmit={handleSearch}
          role="search"
          aria-label="Search businesses"
          className="flex items-center gap-2 w-full h-[44px] p-1 pl-4 bg-white rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.18)] focus-within:ring-2 focus-within:ring-[#e60023]"
        >
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Find the best deals, offers and discounts"
            aria-label="Search businesses"
            className="search-input-field flex-1 min-w-0 h-full py-0 border-0 outline-none bg-transparent"
          />
          <button
            type="submit"
            aria-label="Submit search"
            className="inline-flex items-center justify-center shrink-0 w-10 h-[36px] rounded-full bg-[#e60023] hover:bg-[#c90020] text-white cursor-pointer transition-colors"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m21 21-5.482-5.482m-5.185 2.149a7.333 7.333 0 1 0 0-14.667 7.333 7.333 0 0 0 0 14.667Z" />
            </svg>
          </button>
        </form>
      </div>
    </header>
  );
};
