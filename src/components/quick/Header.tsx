'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById('recentActivity');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
  };

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 left-0 w-full z-30 bg-white border-b border-[#e5e7eb] shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
      <div className="max-w-[1360px] min-h-[72px] mx-auto px-5 sm:px-10 py-3.5 flex items-center justify-between gap-4 sm:gap-6">
        {/* Left: Text-only Pick Discount Brand Name + Pill Search Bar */}
        <div className="flex items-center gap-5 sm:gap-7 flex-1 min-w-0">
          <Link
            href="/"
            onClick={handleScrollToTop}
            className="text-[#171717] font-heading font-extrabold text-[21px] sm:text-[24px] tracking-[-0.025em] leading-tight shrink-0 select-none whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e60023] rounded-sm"
            aria-label="Pick Discount Home"
          >
            Pick Discount
          </Link>

          {/* Rounded Pill Search Bar (Desktop / Tablet) */}
          <form
            onSubmit={handleSearch}
            role="search"
            aria-label="Search businesses and deals"
            className="hidden md:flex items-center gap-2 flex-1 max-w-[460px] min-w-[220px] h-[46px] p-1 pl-[18px] bg-[#f8f9fa] border border-[#dfe3e8] rounded-full transition-all duration-200 focus-within:bg-white focus-within:border-[#e60023] focus-within:ring-2 focus-within:ring-[#e60023]/20"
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

        {/* Right Navigation Links (Desktop): Login and Sign Up */}
        <nav
          aria-label="Header navigation"
          className="hidden lg:flex items-center gap-3.5 font-heading text-[14px] font-semibold shrink-0"
        >
          <a
            href="#login"
            onClick={handleNavClick}
            className="px-4 py-2 rounded-[6px] border border-[#e5e7eb] text-[#222222] hover:bg-[#f8f9fa] hover:border-[#d1d5db] transition-colors cursor-pointer whitespace-nowrap"
          >
            Login
          </a>
          <a
            href="#signup"
            onClick={handleNavClick}
            className="px-4 py-2 rounded-[6px] bg-[#e60023] hover:bg-[#c90020] text-white font-semibold transition-colors shadow-xs cursor-pointer whitespace-nowrap"
          >
            Sign Up
          </a>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-[#222222] hover:bg-[#f3f4f6] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e60023] shrink-0"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Search Bar Row */}
      <div className="md:hidden px-5 pb-3 bg-white">
        <form
          onSubmit={handleSearch}
          role="search"
          aria-label="Search businesses"
          className="flex items-center gap-2 w-full h-[44px] p-1 pl-4 bg-[#f8f9fa] border border-[#dfe3e8] rounded-full focus-within:bg-white focus-within:border-[#e60023] focus-within:ring-2 focus-within:ring-[#e60023]/20"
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

      {/* Mobile Dropdown Menu (White theme, Login and Sign Up only) */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-[#e5e7eb] px-5 py-4 font-heading text-[14px] text-[#222222] shadow-sm">
          <div className="flex gap-2.5">
            <a
              href="#login"
              onClick={handleNavClick}
              className="flex-1 text-center py-2.5 rounded-[6px] border border-[#d1d5db] text-[#222222] font-semibold hover:bg-[#f8f9fa] transition-colors"
            >
              Login
            </a>
            <a
              href="#signup"
              onClick={handleNavClick}
              className="flex-1 text-center py-2.5 rounded-[6px] bg-[#e60023] hover:bg-[#c90020] text-white font-semibold transition-colors"
            >
              Sign Up
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
