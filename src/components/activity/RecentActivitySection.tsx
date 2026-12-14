'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  ALL_RECENT_ACTIVITIES,
  ActivityCardItem,
  FEATURED_RECENT_ACTIVITIES,
  RECENT_ACTIVITY_CAPTION,
  RECENT_ACTIVITY_HEADING,
  RECENT_ACTIVITY_ROUTE,
} from '@/data/recentActivityData';
import { ActivityCard } from './ActivityCard';

const PAGE_SIZE = 6;

interface RecentActivitySectionProps {
  /**
   * 'page' renders the dedicated Recent Activity page layout (with h1, all available records paginated, and single Back to Home pill).
   * 'section' renders the embedded homepage section (with 3 featured cards and unified Explore pill linking to /recent-activity/).
   */
  variant?: 'page' | 'section';
  activities?: ActivityCardItem[];
}

export const RecentActivitySection: React.FC<RecentActivitySectionProps> = ({
  variant = 'page',
  activities,
}) => {
  const isDedicatedPage = variant === 'page';
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const sourceActivities =
    activities ?? (isDedicatedPage ? ALL_RECENT_ACTIVITIES : FEATURED_RECENT_ACTIVITIES);

  const displayedCards = isDedicatedPage
    ? sourceActivities.slice(0, visibleCount)
    : sourceActivities.slice(0, 3);
  const hasMore = isDedicatedPage && visibleCount < sourceActivities.length;

  return (
    <section
      id="recentActivity"
      aria-labelledby="recent-activity-heading"
      className={`w-full bg-[#f8f9fb] text-[#111827] font-body ${
        isDedicatedPage
          ? 'min-h-screen py-8 sm:py-11 px-5 sm:px-8 lg:px-10'
          : 'pt-7 pb-6 sm:pt-9 sm:pb-7 lg:pt-10 lg:pb-8 px-5 sm:px-8 lg:px-10'
      }`}
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Clean Uncluttered Header: Left Heading/Caption + Right Unified Glassmorphism Pill */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5 sm:mb-6">
          <div className="min-w-0">
            {isDedicatedPage ? (
              <h1
                id="recent-activity-heading"
                className="font-heading text-[30px] sm:text-[34px] lg:text-[36px] font-bold text-[#111827] tracking-[-0.022em] leading-[1.18]"
              >
                {RECENT_ACTIVITY_HEADING}
              </h1>
            ) : (
              <h2
                id="recent-activity-heading"
                className="font-heading text-[28px] sm:text-[32px] lg:text-[34px] font-bold text-[#111827] tracking-[-0.022em] leading-[1.18]"
              >
                <Link
                  href={RECENT_ACTIVITY_ROUTE}
                  className="hover:text-forest-deep transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-deep rounded-xs"
                >
                  {RECENT_ACTIVITY_HEADING}
                </Link>
              </h2>
            )}

            <p className="font-body text-[14.5px] sm:text-[15.5px] text-[#5c6470] mt-1.5 leading-[1.5]">
              {RECENT_ACTIVITY_CAPTION}
            </p>
          </div>

          {/* Right-aligned Unified Glassmorphism Navigation Control */}
          <div className="shrink-0 self-end sm:self-auto">
            {isDedicatedPage ? (
              <Link
                href="/"
                data-back-to-home
                aria-label="Back to Home"
                className="glass-nav-pill font-heading text-[14px] font-semibold leading-none whitespace-nowrap cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-deep focus-visible:ring-offset-2"
              >
                <ArrowLeft
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
                <span>Back to Home</span>
              </Link>
            ) : (
              <Link
                href={`${RECENT_ACTIVITY_ROUTE}/`}
                data-explore-link
                aria-label="Explore Recent Activity"
                className="glass-nav-pill font-heading text-[14px] font-semibold leading-none whitespace-nowrap cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-deep focus-visible:ring-offset-2"
              >
                <span>Explore</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </header>

        {/* Equal-Dimension Activity Cards (1 row on desktop for homepage, paginated full grid on dedicated page) */}
        <div
          data-activity-grid
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          {displayedCards.map((card) => (
            <ActivityCard key={card.id} card={card} />
          ))}
        </div>

        {hasMore && (
          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="glass-nav-pill font-heading text-[14px] font-semibold leading-none px-6 py-2.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-deep focus-visible:ring-offset-2"
            >
              Load more activity
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
