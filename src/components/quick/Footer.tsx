'use client';

import React from 'react';
import Link from 'next/link';

export const Footer: React.FC = () => {
  const handleFooterLinkClick = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#141414] text-[#9fb0ab] border-t border-[#27332f] font-body text-[13px] py-12 px-5 sm:px-10 mt-auto">
      <div className="max-w-[1360px] mx-auto space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-white/10">
          {/* Brand Logo in Footer */}
          <Link
            href="/"
            onClick={handleScrollToTop}
            className="inline-flex items-center gap-2 text-white font-heading font-bold text-xl tracking-tight select-none cursor-pointer"
            aria-label="Quick Discount Home"
          >
            <div className="w-7 h-7 rounded-md bg-[#e60023] flex items-center justify-center text-white shadow-sm">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z" />
                <circle cx="8" cy="8" r="1.5" />
              </svg>
            </div>
            <span>
              <span className="text-white">QUICK</span>{' '}
              <span className="text-[#ff523d]">DISCOUNT</span>
            </span>
          </Link>

          {/* Footer Navigation Links */}
          <nav aria-label="Footer links" className="flex flex-wrap items-center gap-5 sm:gap-7 font-heading text-[13px] sm:text-[14px] text-slate-300">
            <a href="#about" onClick={handleFooterLinkClick} className="hover:text-white transition-colors cursor-pointer">
              About Quick Discount
            </a>
            <a href="#business" onClick={handleFooterLinkClick} className="hover:text-white transition-colors cursor-pointer">
              Quick for Business
            </a>
            <a href="#review" onClick={handleFooterLinkClick} className="hover:text-white transition-colors cursor-pointer">
              Write a Review
            </a>
            <a href="#privacy" onClick={handleFooterLinkClick} className="hover:text-white transition-colors cursor-pointer">
              Privacy Policy
            </a>
            <a href="#terms" onClick={handleFooterLinkClick} className="hover:text-white transition-colors cursor-pointer">
              Terms of Service
            </a>
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-meta text-[12px] text-slate-400">
          <p>© 2026 Quick Discount. Local Business Discovery &amp; Deals Marketplace. All rights reserved.</p>
          <p>Crafted for genuine neighborhood businesses and verified community savings.</p>
        </div>
      </div>
    </footer>
  );
};
