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
    <header className="absolute top-0 left-0 w-full z-30 bg-gradient-to-b from-black/75 via-black/40 to-transparent">
      <div className="max-w-[1360px] min-h-[72px] mx-auto px-5 sm:px-10 py-3.5 flex items-center justify-between gap-6">
        {/* Left: Brand Logo + Standardized Pill Search Bar */}
        <div className="flex items-center gap-6 sm:gap-8 flex-1 min-w-0">
          {/* Brand Wordmark (Stays on Welcome Page) */}
          <Link
            href="/"
            onClick={handleScrollToTop}
            className="inline-flex items-center gap-2.5 text-white font-heading font-bold text-xl sm:text-2xl tracking-tight shrink-0 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md"
            aria-label="Quick Discount Home"
          >
            <div className="w-8 h-8 rounded-lg bg-[#e60023] flex items-center justify-center text-white shadow-md">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z" />
                <circle cx="8" cy="8" r="1.5" />
              </svg>
            </div>
            <span>
              <span className="text-white">QUICK</span>{' '}
              <span className="text-[#ff523d]">DISCOUNT</span>
            </span>
          </Link>

          {/* Standardized Pill Search Bar (Desktop / Tablet) */}
          <form
            onSubmit={handleSearch}
            role="search"
            aria-label="Search businesses and deals"
            className="hidden md:flex items-center flex-1 max-w-[480px] min-w-[240px] h-[46px] px-1.5 py-1 bg-white rounded-full shadow-[0_2px_10px_rgba(0,0,0,0.18)] transition-all duration-200 focus-within:ring-2 focus-within:ring-[#e60023] focus-within:shadow-[0_2px_14px_rgba(230,0,35,0.25)] border border-transparent"
          >
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              name="find_desc"
              placeholder="Find the best deals, offers and discounts"
              autoComplete="off"
              aria-label="Search deals and businesses"
              className="search-input-field flex-1 min-w-0 h-full pl-3.5 pr-2 border-0 outline-none bg-transparent text-[#222222] placeholder-[#6e6368] font-body text-[14px] leading-normal"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="inline-flex items-center justify-center shrink-0 w-11 h-[38px] border-0 rounded-full bg-[#e60023] hover:bg-[#c90020] text-white cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#e60023]"
            >
              <svg
                className="w-4 h-4"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="m21 21-5.482-5.482m-5.185 2.149a7.333 7.333 0 1 0 0-14.667 7.333 7.333 0 0 0 0 14.667Z"
                  stroke="#ffffff"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </form>
        </div>

        {/* Right Navigation Links (Desktop) - Keep appearance, prevent external navigation */}
        <nav
          aria-label="Header quick links"
          className="hidden lg:flex items-center gap-6 text-[14px] font-heading font-semibold text-white/90"
        >
          <a
            href="#recentActivity"
            onClick={handleNavClick}
            className="hover:text-white transition-colors cursor-pointer"
          >
            For Business
          </a>
          <a
            href="#recentActivity"
            onClick={handleNavClick}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Write a Review
          </a>
          <a
            href="#login"
            onClick={handleNavClick}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Log In
          </a>
          <a
            href="#signup"
            onClick={handleNavClick}
            className="px-4 py-2 rounded-md bg-[#e60023] hover:bg-[#c90020] text-white font-semibold transition-colors shadow-sm cursor-pointer"
          >
            Sign Up
          </a>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-1 focus:ring-white"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Search Bar Row (Cleanly centered & padded) */}
      <div className="md:hidden px-5 pb-3">
        <form
          onSubmit={handleSearch}
          role="search"
          aria-label="Search businesses"
          className="flex items-center w-full h-[44px] px-1.5 py-1 bg-white rounded-full shadow-md focus-within:ring-2 focus-within:ring-[#e60023]"
        >
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Find deals, offers, discounts"
            className="search-input-field flex-1 min-w-0 h-full pl-3 pr-2 border-0 outline-none bg-transparent text-[#222222] placeholder-[#6e6368] font-body text-[14px] leading-normal"
          />
          <button
            type="submit"
            aria-label="Submit search"
            className="inline-flex items-center justify-center shrink-0 w-9 h-[34px] rounded-full bg-[#e60023] text-white cursor-pointer"
          >
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m21 21-5.482-5.482m-5.185 2.149a7.333 7.333 0 1 0 0-14.667 7.333 7.333 0 0 0 0 14.667Z" />
            </svg>
          </button>
        </form>
      </div>

      {/* Mobile Dropdown Menu (Prevents external routing/modals, keeps user on Welcome Page) */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#171717] border-t border-[#242424] px-5 py-4 space-y-3 font-heading text-[14px] text-white/90">
          <a
            href="#recentActivity"
            onClick={handleNavClick}
            className="block py-2 hover:text-[#ff523d] transition-colors"
          >
            Quick Discount for Business
          </a>
          <a
            href="#recentActivity"
            onClick={handleNavClick}
            className="block py-2 hover:text-[#ff523d] transition-colors"
          >
            Write a Review
          </a>
          <a
            href="#recentActivity"
            onClick={handleNavClick}
            className="block py-2 hover:text-[#ff523d] transition-colors"
          >
            Explore Deals
          </a>
          <div className="pt-2 border-t border-white/10 flex gap-2">
            <a
              href="#login"
              onClick={handleNavClick}
              className="flex-1 text-center py-2 rounded-md border border-white/20 text-white font-semibold"
            >
              Log In
            </a>
            <a
              href="#signup"
              onClick={handleNavClick}
              className="flex-1 text-center py-2 rounded-md bg-[#e60023] text-white font-semibold"
            >
              Sign Up
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
