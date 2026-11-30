'use client';

import React from 'react';
import Link from 'next/link';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#141414] text-[#9fb0ab] border-t border-[#27332f] font-body text-xs sm:text-sm py-12 px-5 sm:px-10 mt-auto">
      <div className="max-w-[1360px] mx-auto space-y-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-white/10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white font-heading font-bold text-xl tracking-tight select-none"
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

          <nav aria-label="Footer links" className="flex flex-wrap items-center gap-5 sm:gap-7 font-heading text-xs sm:text-sm text-slate-300">
            <Link href="/about" className="hover:text-white transition-colors">
              About Quick Discount
            </Link>
            <Link href="/owner/claim" className="hover:text-white transition-colors">
              Quick for Business
            </Link>
            <Link href="/search?intent=review" className="hover:text-white transition-colors">
              Write a Review
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 Quick Discount. Local Business Discovery &amp; Deals Marketplace. All rights reserved.</p>
          <p>Crafted for genuine neighborhood businesses and verified community savings.</p>
        </div>
      </div>
    </footer>
  );
};
