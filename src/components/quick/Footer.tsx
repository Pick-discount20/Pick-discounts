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
    <footer className="bg-[#0f1514] text-[#9fb0ab] border-t border-[#27332f] font-body text-[13px] py-10 px-5 sm:px-10 mt-auto">
      <div className="max-w-[1360px] mx-auto space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 pb-6 border-b border-[#27332f]">
          {/* Text-only Business Directory Heading */}
          <Link
            href="/"
            onClick={handleScrollToTop}
            className="text-white font-heading font-semibold text-[18px] tracking-[-0.015em] select-none cursor-pointer"
            aria-label="Business Directory Home"
          >
            Business Directory
          </Link>

          {/* Footer Navigation Links */}
          <nav
            aria-label="Footer links"
            className="flex flex-wrap items-center gap-5 sm:gap-7 font-heading text-[13px] sm:text-[14px] font-medium text-[#c5d4d0]"
          >
            <a href="#about" onClick={handleFooterLinkClick} className="hover:text-white transition-colors cursor-pointer">
              About
            </a>
            <a href="#write-review" onClick={handleFooterLinkClick} className="hover:text-white transition-colors cursor-pointer">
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

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-body text-[12px] text-[#9fb0ab]">
          <p>© 2026 Business Directory. Local Business Discovery &amp; Deals Marketplace. All rights reserved.</p>
          <p>Trusted neighborhood businesses and community reviews.</p>
        </div>
      </div>
    </footer>
  );
};
