'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/search?find_desc=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      router.push('/search');
    }
  };

  return (
    <header className="absolute top-0 left-0 w-full z-20 bg-gradient-to-b from-black/70 via-black/40 to-transparent">
      <div className="max-w-[1360px] min-h-[68px] mx-auto px-5 sm:px-10 py-4 flex items-center justify-between gap-6">
        {/* Left: Brand Logo + Pill Search Bar */}
        <div className="flex items-center gap-6 sm:gap-7 flex-1 min-w-0">
          {/* Original Brand Wordmark */}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-white font-heading font-bold text-xl sm:text-2xl tracking-tight shrink-0 select-none focus:outline-none"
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

          {/* Prominent Pill Search Bar from Reference */}
          <form
            onSubmit={handleSearch}
            role="search"
            aria-label="Search businesses"
            className="hidden md:flex items-center gap-2 flex-1 max-w-[460px] min-w-[220px] h-[46px] p-1 pl-4.5 bg-white rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.18)] focus-within:ring-2 focus-within:ring-[#e60023]"
          >
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              name="find_desc"
              placeholder="Find the best deals, offers and discounts"
              autoComplete="off"
              aria-label="Search businesses"
              className="flex-1 min-w-0 h-full border-0 outline-none bg-transparent text-[#222222] placeholder-[#6e6368] text-sm font-body"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="inline-flex items-center justify-center shrink-0 w-11 h-[38px] border-0 rounded-full bg-[#e60023] hover:bg-[#c90020] text-white cursor-pointer transition-colors duration-200 focus:outline-none"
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
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </form>
        </div>

        {/* Right Navigation Links (Desktop) */}
        <nav
          aria-label="Header quick links"
          className="hidden lg:flex items-center gap-5 text-sm font-heading font-semibold text-white/90"
        >
          <Link href="/owner/claim" className="hover:text-white transition-colors">
            For Business
          </Link>
          <Link href="/search?intent=review" className="hover:text-white transition-colors">
            Write a Review
          </Link>
          <Link href="/login" className="hover:text-white transition-colors">
            Log In
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 rounded-md bg-[#e60023] hover:bg-[#c90020] text-white font-semibold transition-colors shadow-sm"
          >
            Sign Up
          </Link>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Search Bar Row */}
      <div className="md:hidden px-5 pb-3">
        <form
          onSubmit={handleSearch}
          role="search"
          aria-label="Search businesses"
          className="flex items-center gap-2 w-full h-[44px] p-1 pl-4 bg-white rounded-full shadow-md"
        >
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Find deals, offers, discounts"
            className="flex-1 min-w-0 h-full border-0 outline-none bg-transparent text-[#222222] placeholder-[#6e6368] text-xs font-body"
          />
          <button
            type="submit"
            aria-label="Submit search"
            className="inline-flex items-center justify-center shrink-0 w-9 h-[34px] rounded-full bg-[#e60023] text-white"
          >
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m21 21-5.482-5.482m-5.185 2.149a7.333 7.333 0 1 0 0-14.667 7.333 7.333 0 0 0 0 14.667Z" />
            </svg>
          </button>
        </form>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#171717] border-t border-[#242424] px-5 py-4 space-y-3 font-heading text-sm text-white/90 animate-in fade-in slide-in-from-top-2 duration-150">
          <Link
            href="/owner/claim"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 hover:text-[#ff523d]"
          >
            Quick Discount for Business
          </Link>
          <Link
            href="/search?intent=review"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 hover:text-[#ff523d]"
          >
            Write a Review
          </Link>
          <Link
            href="/search?deals=true"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 hover:text-[#ff523d]"
          >
            Explore Deals
          </Link>
          <div className="pt-2 border-t border-white/10 flex gap-2">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 text-center py-2 rounded-md border border-white/20 text-white"
            >
              Log In
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 text-center py-2 rounded-md bg-[#e60023] text-white font-semibold"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
