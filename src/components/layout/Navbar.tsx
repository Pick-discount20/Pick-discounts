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
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { SupportModal } from '@/components/layout/SupportModal';
import { SearchBar } from '@/components/discovery/SearchBar';
import { getWhatsAppSupportUrl } from '@/config/support';

interface NavbarProps {
  transparent?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ transparent = false }) => {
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

  // Determine styling: on homepage or when transparent prop is passed, use rgba(11, 19, 43, 0.18) with backdrop-blur-md
  const isHomepage = pathname === '/' || pathname === '/Pick-discounts/' || pathname === '/Pick-discounts';
  const useTransparentNav = transparent || isHomepage;

  return (
    <>
      {/* ===================================================================
          NON-STICKY NAVBAR: Absolute on top of hero on homepage, scrolls away naturally
          Subtle glassmorphism: rgba(11, 19, 43, 0.18) with 8px backdrop blur
          No bottom border or white divider line
          =================================================================== */}
      <header
        className={`w-full z-40 text-white transition-colors duration-200 ${
          useTransparentNav
            ? 'absolute top-0 left-0 right-0 bg-[#0B132B]/[0.18] backdrop-blur-[8px]'
            : 'relative bg-[#0B132B]'
        }`}
        style={useTransparentNav ? { backgroundColor: 'rgba(11, 19, 43, 0.18)' } : undefined}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[72px] gap-3 xl:gap-6">
            {/* ===================================================================
                LEFT: PICK DISCOUNT BRANDING
                =================================================================== */}
            <div className="shrink-0 flex items-center">
              <Link
                href="/"
                className="flex items-center group py-1 pr-2 focus:outline-none focus:ring-2 focus:ring-[#249C91] rounded-lg"
                aria-label="Pick Discount Homepage"
              >
                <span className="text-xl sm:text-2xl font-black tracking-tight font-sans transition-colors drop-shadow-md">
                  <span className="text-white">PICK</span>
                  <span className="text-[#249C91] ml-1">DISCOUNT</span>
                </span>
              </Link>
            </div>

            {/* ===================================================================
                CENTRE: SEARCH BAR
                Accessible in main navigation with placeholder "Hidden gem locals love"
                =================================================================== */}
            <div className="hidden md:flex flex-1 max-w-md lg:max-w-lg mx-2">
              <SearchBar className="!h-10 sm:!h-11 shadow-inner bg-white/95" />
            </div>

            {/* ===================================================================
                RIGHT: NAVIGATION LINKS & ACTIONS
                Pick Discount for Business | Deals | Rate & Reviews | Support | Log In | Get Started
                =================================================================== */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-4 shrink-0 text-sm font-medium">
              {/* Pick Discount for Business Dropdown */}
              <div className="relative" ref={businessDropdownRef}>
                <button
                  type="button"
                  onClick={() => setBusinessDropdownOpen(!businessDropdownOpen)}
                  className="px-2.5 py-2 rounded-xl text-slate-100 hover:text-white hover:bg-white/10 flex items-center gap-1.5 transition-colors cursor-pointer text-xs xl:text-sm drop-shadow-sm"
                  aria-expanded={businessDropdownOpen}
                  aria-haspopup="true"
                >
                  <span>Pick Discount for Business</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      businessDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {businessDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-[#0F172A]/95 backdrop-blur-xl border border-white/15 shadow-2xl p-2 z-50 text-slate-200 animate-in fade-in zoom-in-95 duration-150">
                    <Link
                      href="/owner/profile"
                      onClick={() => setBusinessDropdownOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/10 text-white transition-colors"
                    >
                      <PlusCircle className="w-4 h-4 text-[#249C91] shrink-0" />
                      <div className="text-xs">
                        <div className="font-semibold">Add a Business</div>
                        <div className="text-[11px] text-slate-400">List and verify your establishment</div>
                      </div>
                    </Link>
                    <Link
                      href="/login"
                      onClick={() => setBusinessDropdownOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/10 text-white transition-colors"
                    >
                      <LogIn className="w-4 h-4 text-blue-400 shrink-0" />
                      <div className="text-xs">
                        <div className="font-semibold">Business Account Login</div>
                        <div className="text-[11px] text-slate-400">Access your merchant portal</div>
                      </div>
                    </Link>
                    <Link
                      href="/business/help"
                      onClick={() => setBusinessDropdownOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/10 text-white transition-colors"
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

              {/* Deals (clean link without icons or badges) */}
              <Link
                href="/search?deals=true"
                className="hover:text-white transition-colors px-2 py-2 text-xs xl:text-sm text-slate-100 drop-shadow-sm"
              >
                Deals
              </Link>

              {/* Rate & Reviews */}
              <Link
                href="/search?intent=review"
                className="hover:text-white transition-colors px-2 py-2 text-slate-100 text-xs xl:text-sm drop-shadow-sm"
              >
                Rate &amp; Reviews
              </Link>

              {/* Support */}
              <button
                type="button"
                onClick={handleSupportClick}
                className="hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer text-slate-100 px-2 py-2 text-xs xl:text-sm drop-shadow-sm"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Support</span>
              </button>

              {/* Log In */}
              <Link
                href="/login"
                className="text-slate-100 hover:text-white px-2.5 py-2 rounded-xl transition-colors text-xs xl:text-sm drop-shadow-sm"
              >
                Log In
              </Link>

              {/* Get Started Button */}
              <Link
                href="/register"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-3.5 xl:px-4 py-2 rounded-xl font-bold shadow-md shadow-blue-500/25 transition-all hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-xs xl:text-sm shrink-0"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-2">
              <Link
                href="/register"
                className="text-xs font-bold px-3 py-1.5 rounded-lg bg-blue-600 text-white"
              >
                Get Started
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-slate-100 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar below brand header on small screens */}
          <div className="md:hidden pb-3 pt-1">
            <SearchBar className="!h-10 text-xs shadow-inner bg-white/95" />
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0B132B]/95 backdrop-blur-xl px-4 pt-4 pb-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200 border-t border-white/10">
            <nav className="flex flex-col space-y-2 text-sm font-medium text-slate-200">
              <Link
                href="/search"
                className="px-3 py-2.5 rounded-xl hover:bg-white/10 flex items-center gap-2"
              >
                <Compass className="w-4 h-4 text-blue-400" />
                <span>Explore Businesses</span>
              </Link>

              <Link
                href="/search?deals=true"
                className="px-3 py-2.5 rounded-xl hover:bg-white/10 flex items-center justify-between"
              >
                <span>Deals</span>
              </Link>

              <Link
                href="/search?intent=review"
                className="px-3 py-2.5 rounded-xl hover:bg-white/10 flex items-center gap-2"
              >
                <span>Rate &amp; Reviews</span>
              </Link>

              <button
                type="button"
                onClick={handleSupportClick}
                className="px-3 py-2.5 rounded-xl hover:bg-white/10 flex items-center gap-2 text-left w-full cursor-pointer text-slate-200"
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
                  className="px-3 py-2 rounded-xl hover:bg-white/10 flex items-center gap-2 text-slate-300"
                >
                  <PlusCircle className="w-4 h-4 text-[#249C91]" />
                  <span>List Your Business</span>
                </Link>
                <Link
                  href="/login"
                  className="px-3 py-2 rounded-xl hover:bg-white/10 flex items-center gap-2 text-slate-300"
                >
                  <LogIn className="w-4 h-4 text-blue-400" />
                  <span>Business Login</span>
                </Link>
              </div>

              <div className="pt-4 border-t border-white/10 flex gap-2">
                <Link
                  href="/login"
                  className="flex-1 text-center py-2.5 rounded-xl border border-white/20 text-white font-medium hover:bg-white/10"
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  className="flex-1 text-center py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold"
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
