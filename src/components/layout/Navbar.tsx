'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LogIn,
  Menu,
  X,
  ChevronDown,
  PlusCircle,
  HelpCircle,
  Compass,
  Star,
  Tag,
  Briefcase,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { SupportModal } from '@/components/layout/SupportModal';
import { SearchBar } from '@/components/discovery/SearchBar';
import { getWhatsAppSupportUrl } from '@/config/support';

const SECONDARY_CATEGORIES = [
  { name: 'Restaurants & Cafes', href: '/search?category=Restaurants%20%26%20Cafes' },
  { name: 'Home Services', href: '/search?category=Home%20Services' },
  { name: 'Auto Repair', href: '/search?category=Automotive%20Care' },
  { name: 'Beauty & Spas', href: '/search?category=Beauty%20%26%20Wellness' },
  { name: 'Dentists & Clinics', href: '/search?category=Healthcare%20%26%20Clinics' },
  { name: 'Professional Services', href: '/search?category=Professional%20Services' },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [supportModalOpen, setSupportModalOpen] = useState(false);
  const [businessDropdownOpen, setBusinessDropdownOpen] = useState(false);

  const businessDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click or escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (businessDropdownRef.current && !businessDropdownRef.current.contains(e.target as Node)) {
        setBusinessDropdownOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBusinessDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Reset dropdowns on route changes
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setBusinessDropdownOpen(false);
    setMobileMenuOpen(false);
  }

  const handleSupportClick = () => {
    const whatsappUrl = getWhatsAppSupportUrl();
    if (whatsappUrl) {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    } else {
      setSupportModalOpen(true);
    }
  };

  return (
    <>
      {/* ===================================================================
          PROFESSIONAL RED & CHARCOAL HEADER
          Top Navigation: Brand, Search, Business Link, Write Review, Login, Get Started
          Secondary Navigation: Categories row with dropdown indicators
          =================================================================== */}
      <header className="w-full z-40 bg-[#0A0F1D] text-white border-b border-white/10 shadow-md">
        {/* Top Navigation Row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 lg:h-20 gap-3 xl:gap-6">
            {/* LEFT: PICK DISCOUNT WORDMARK */}
            <div className="shrink-0 flex items-center">
              <Link
                href="/"
                className="flex items-center group py-1 pr-2 focus:outline-none focus:ring-2 focus:ring-[#D32323] rounded-lg"
                aria-label="Pick Discount Homepage"
              >
                <span className="text-[24px] sm:text-[26px] lg:text-[28px] font-black tracking-tight font-sans select-none">
                  <span className="text-white">PICK</span>
                  <span className="text-[#D32323] ml-1.5">DISCOUNT</span>
                </span>
              </Link>
            </div>

            {/* CENTRE: SEARCH BAR WITH RED ACCENT BUTTON */}
            <div className="hidden md:flex flex-1 max-w-sm lg:max-w-md xl:max-w-xl mx-2">
              <SearchBar placeholder="Find local businesses, deals and services" />
            </div>

            {/* RIGHT: NAVIGATION LINKS & ACTIONS */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-4 shrink-0 text-sm font-semibold">
              {/* Pick Discount for Business Dropdown */}
              <div className="relative" ref={businessDropdownRef}>
                <button
                  type="button"
                  onClick={() => setBusinessDropdownOpen(!businessDropdownOpen)}
                  className="px-2.5 py-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#D32323]"
                  aria-expanded={businessDropdownOpen}
                  aria-haspopup="true"
                >
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  <span>Pick Discount for Business</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                      businessDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {businessDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 rounded-xl bg-[#1E293B] border border-white/15 shadow-2xl p-2 z-50 text-slate-200 animate-in fade-in zoom-in-95 duration-150">
                    <Link
                      href="/owner/profile"
                      onClick={() => setBusinessDropdownOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/10 text-white transition-colors"
                    >
                      <PlusCircle className="w-4 h-4 text-[#D32323] shrink-0" />
                      <div className="text-xs">
                        <div className="font-semibold">Add / Claim a Business</div>
                        <div className="text-[11px] text-slate-400">List and verify your establishment</div>
                      </div>
                    </Link>
                    <Link
                      href="/login"
                      onClick={() => setBusinessDropdownOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/10 text-white transition-colors"
                    >
                      <LogIn className="w-4 h-4 text-slate-300 shrink-0" />
                      <div className="text-xs">
                        <div className="font-semibold">Business Account Login</div>
                        <div className="text-[11px] text-slate-400">Access your merchant portal</div>
                      </div>
                    </Link>
                    <Link
                      href="/business/help"
                      onClick={() => setBusinessDropdownOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/10 text-white transition-colors"
                    >
                      <HelpCircle className="w-4 h-4 text-amber-400 shrink-0" />
                      <div className="text-xs">
                        <div className="font-semibold">Help for Business</div>
                        <div className="text-[11px] text-slate-400">Merchant guides & support</div>
                      </div>
                    </Link>
                  </div>
                )}
              </div>

              {/* Write a Review */}
              <Link
                href="/search?intent=review"
                className="hover:text-white transition-colors px-2 py-2 text-slate-200 whitespace-nowrap flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-[#D32323] rounded-lg"
              >
                <Star className="w-4 h-4 text-amber-400" />
                <span>Write a Review</span>
              </Link>

              {/* Deals */}
              <Link
                href="/search?deals=true"
                className="hover:text-white transition-colors px-2 py-2 text-slate-200 whitespace-nowrap flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-[#D32323] rounded-lg"
              >
                <Tag className="w-4 h-4 text-[#D32323]" />
                <span>Deals</span>
              </Link>

              {/* WhatsApp Support */}
              <button
                type="button"
                onClick={handleSupportClick}
                className="hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer text-slate-200 px-2 py-2 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#D32323] rounded-lg"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Support</span>
              </button>

              {/* Log In */}
              <Link
                href="/login"
                className="text-slate-200 hover:text-white px-2.5 py-2 rounded-lg transition-colors whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#D32323]"
              >
                Log In
              </Link>

              {/* Get Started Button (Red Accent) */}
              <Link
                href="/register"
                className="bg-[#D32323] hover:bg-[#B51D1D] active:scale-95 text-white px-4 py-2.5 rounded-xl font-bold shadow-md shadow-red-900/30 transition-all hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-sm shrink-0 whitespace-nowrap"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-2">
              <Link
                href="/register"
                className="text-xs font-bold px-3 py-1.5 rounded-lg bg-[#D32323] text-white"
              >
                Get Started
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-slate-200 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="md:hidden pb-3 pt-1">
            <SearchBar placeholder="Find local businesses, deals..." className="!h-10 text-xs shadow-inner bg-white/95" />
          </div>
        </div>

        {/* Secondary Category Navigation Bar (Desktop) */}
        <div className="hidden lg:block border-t border-white/10 bg-[#0E1526]/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-8 h-11 text-xs font-medium text-slate-300">
              {SECONDARY_CATEGORIES.map((cat) => (
                <Link
                  key={cat.name}
                  href={cat.href}
                  className="hover:text-white transition-colors flex items-center gap-1.5 whitespace-nowrap py-1 group"
                >
                  <span className="group-hover:text-white">{cat.name}</span>
                  <ChevronDown className="w-3 h-3 text-slate-500 group-hover:text-slate-300 transition-colors" />
                </Link>
              ))}
              <Link
                href="/search"
                className="ml-auto text-xs font-bold text-[#D32323] hover:text-red-400 transition-colors flex items-center gap-1"
              >
                <span>View All Categories</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0A0F1D] px-4 pt-4 pb-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200 border-t border-white/10">
            <nav className="flex flex-col space-y-2 text-sm font-semibold text-slate-200">
              <Link
                href="/search"
                className="px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center gap-2.5"
              >
                <Compass className="w-4 h-4 text-[#D32323]" />
                <span>Explore Businesses</span>
              </Link>

              <Link
                href="/search?intent=review"
                className="px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center gap-2.5"
              >
                <Star className="w-4 h-4 text-amber-400" />
                <span>Write a Review</span>
              </Link>

              <Link
                href="/search?deals=true"
                className="px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <Tag className="w-4 h-4 text-[#D32323]" />
                  <span>Deals</span>
                </div>
              </Link>

              <button
                type="button"
                onClick={handleSupportClick}
                className="px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center gap-2.5 text-left w-full cursor-pointer text-slate-200"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Support</span>
              </button>

              <div className="pt-2 border-t border-white/10 space-y-2">
                <div className="text-xs font-semibold text-slate-400 px-3 uppercase tracking-wider">
                  For Businesses
                </div>
                <Link
                  href="/owner/profile"
                  className="px-3 py-2 rounded-lg hover:bg-white/10 flex items-center gap-2 text-slate-300"
                >
                  <PlusCircle className="w-4 h-4 text-[#D32323]" />
                  <span>List / Claim Your Business</span>
                </Link>
                <Link
                  href="/login"
                  className="px-3 py-2 rounded-lg hover:bg-white/10 flex items-center gap-2 text-slate-300"
                >
                  <LogIn className="w-4 h-4 text-slate-400" />
                  <span>Business Login</span>
                </Link>
              </div>

              <div className="pt-4 border-t border-white/10 flex gap-2">
                <Link
                  href="/login"
                  className="flex-1 text-center py-2.5 rounded-lg border border-white/20 text-white font-medium hover:bg-white/10"
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  className="flex-1 text-center py-2.5 rounded-lg bg-[#D32323] text-white font-bold"
                >
                  Get Started
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Support Modal (Fallback if WhatsApp is not directly available) */}
      <SupportModal
        isOpen={supportModalOpen}
        onClose={() => setSupportModalOpen(false)}
      />
    </>
  );
};
