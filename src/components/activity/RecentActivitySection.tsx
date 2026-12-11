'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  ActivityCardItem,
  EXPLORE_ACTIVITY_ROUTE,
  FEATURED_RECENT_ACTIVITIES,
  RECENT_ACTIVITY_CAPTION,
  RECENT_ACTIVITY_HEADING,
  RECENT_ACTIVITY_ROUTE,
} from '@/data/recentActivityData';
import { ActivityCard } from './ActivityCard';

interface RecentActivitySectionProps {
  /**
   * 'page' renders the dedicated Recent Activity page layout (with h1 and subtle left back arrow).
   * 'section' renders the embedded homepage section (with h2 linking to the Recent Activity page).
   */
  variant?: 'page' | 'section';
  activities?: ActivityCardItem[];
}

export const RecentActivitySection: React.FC<RecentActivitySectionProps> = ({
  variant = 'page',
  activities = FEATURED_RECENT_ACTIVITIES,
}) => {
  const featuredCards = activities.slice(0, 3);
  const isDedicatedPage = variant === 'page';

  return (
    <section
      id="recentActivity"
      aria-labelledby="recent-activity-heading"
      className={`w-full bg-[#f8f9fb] text-[#111827] font-body ${
        isDedicatedPage
          ? 'min-h-screen py-10 sm:py-14 px-5 sm:px-8 lg:px-10'
          : 'py-12 sm:py-16 px-5 sm:px-8 lg:px-10'
      }`}
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Clean Uncluttered Header: Left Arrow (page) + Left Heading/Caption + Right Explore Link */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="flex items-start gap-3.5 min-w-0">
            {isDedicatedPage && (
              <Link
                href="/"
                aria-label="Back to Home"
                data-back-arrow
                className="mt-0.5 w-9 h-9 rounded-full bg-white border border-[#e6e8ec] text-[#4b5563] hover:text-[#1E5631] hover:border-[#cfd5df] shadow-[0_2px_6px_rgba(16,24,40,0.05)] inline-flex items-center justify-center transition-colors duration-150 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5631]"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </Link>
            )}

            <div className="min-w-0">
              {isDedicatedPage ? (
                <h1
                  id="recent-activity-heading"
                  className="font-heading text-[28px] sm:text-[32px] font-bold text-[#111827] tracking-[-0.02em] leading-[1.2]"
                >
                  {RECENT_ACTIVITY_HEADING}
                </h1>
              ) : (
                <h2
                  id="recent-activity-heading"
                  className="font-heading text-[26px] sm:text-[30px] font-bold text-[#111827] tracking-[-0.02em] leading-[1.2]"
                >
                  <Link
                    href={RECENT_ACTIVITY_ROUTE}
                    className="hover:text-[#1E5631] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5631] rounded-xs"
                  >
                    {RECENT_ACTIVITY_HEADING}
                  </Link>
                </h2>
              )}

              <p className="font-body text-[14px] text-[#6b7280] mt-1.5 leading-[1.45]">
                {RECENT_ACTIVITY_CAPTION}
              </p>
            </div>
          </div>

          {/* Right-aligned Explore action with right-facing arrow */}
          <div className="shrink-0 self-end sm:self-auto sm:pb-0.5">
            <Link
              href={EXPLORE_ACTIVITY_ROUTE}
              data-explore-link
              className="inline-flex items-center gap-1.5 font-heading text-[14.5px] font-semibold text-[#1f2937] hover:text-[#1E5631] transition-colors duration-150 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5631] rounded-xs"
            >
              <span>Explore</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </Link>
          </div>
        </header>

        {/* Exactly Three Equal-Dimension Activity Cards (1 row on desktop, 2 cols on tablet, 1 col on mobile) */}
        <div
          data-activity-grid
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          {featuredCards.map((card) => (
            <ActivityCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
};
