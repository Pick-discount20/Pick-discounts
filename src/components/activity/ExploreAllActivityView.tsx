'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import {
  ActivityCardItem,
  RECENT_ACTIVITY_ROUTE,
  REMAINING_RECENT_ACTIVITIES,
} from '@/data/recentActivityData';
import { ActivityCard } from './ActivityCard';

const PAGE_SIZE = 6;

interface ExploreAllActivityViewProps {
  activities?: ActivityCardItem[];
}

export const ExploreAllActivityView: React.FC<ExploreAllActivityViewProps> = ({
  activities = REMAINING_RECENT_ACTIVITIES,
}) => {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const visibleActivities = activities.slice(0, visibleCount);
  const hasMore = visibleCount < activities.length;

  return (
    <section
      aria-labelledby="explore-activity-heading"
      className="min-h-screen w-full bg-[#f8f9fb] text-[#111827] font-body py-10 sm:py-14 px-5 sm:px-8 lg:px-10"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Header with Return to Recent Activity Control */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="flex items-start gap-3.5 min-w-0">
            <Link
              href={RECENT_ACTIVITY_ROUTE}
              aria-label="Back to Recent Activity"
              data-back-to-recent
              className="mt-0.5 w-9 h-9 rounded-full bg-white border border-[#e6e8ec] text-[#4b5563] hover:text-[#1E5631] hover:border-[#cfd5df] shadow-[0_2px_6px_rgba(16,24,40,0.05)] inline-flex items-center justify-center transition-colors duration-150 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5631]"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </Link>

            <div className="min-w-0">
              <h1
                id="explore-activity-heading"
                className="font-heading text-[28px] sm:text-[32px] font-bold text-[#111827] tracking-[-0.02em] leading-[1.2]"
              >
                Explore All Activity
              </h1>
              <p className="font-body text-[14px] text-[#6b7280] mt-1.5 leading-[1.45]">
                More fresh photos and honest reviews from local businesses.
              </p>
            </div>
          </div>

          <div className="shrink-0 sm:pb-0.5">
            <Link
              href={RECENT_ACTIVITY_ROUTE}
              className="inline-flex items-center gap-1.5 font-heading text-[14px] font-semibold text-[#1f2937] hover:text-[#1E5631] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5631] rounded-xs"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              <span>Back to Recent Activity</span>
            </Link>
          </div>
        </header>

        {/* Remaining Activity Cards Grid */}
        {visibleActivities.length > 0 ? (
          <>
            <div
              data-explore-activity-grid
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
            >
              {visibleActivities.map((card) => (
                <ActivityCard key={card.id} card={card} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="px-6 py-2.5 rounded-full bg-white border border-[#dfe3e8] text-[#1f2937] hover:text-[#1E5631] hover:border-[#1E5631]/40 font-heading text-[14px] font-semibold shadow-[0_4px_12px_-4px_rgba(16,24,40,0.08)] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5631]"
                >
                  Load more activity
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-[18px] bg-white border border-[#e6e8ec] p-10 text-center shadow-[0_10px_24px_-8px_rgba(16,24,40,0.06)]">
            <p className="font-heading text-[16px] font-semibold text-[#111827]">
              No additional recent activities available yet.
            </p>
            <p className="font-body text-[13.5px] text-[#6b7280] mt-1.5">
              Return to the Recent Activity page to view the latest featured entries.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
