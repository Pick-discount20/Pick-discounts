'use client';

import React from 'react';
import { ACTIVITY_CARDS_DATA } from '@/data/quickDiscountData';
import { ActivityCard } from '@/components/quick/ActivityCard';

export const RecentActivity: React.FC = () => {
  return (
    <section
      className="bg-white text-[#222222] font-body py-12 sm:py-16 px-5 sm:px-10"
      id="recentActivity"
      aria-label="Recent Community Activity"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Centered Standardized Heading */}
        <header className="text-center mb-9">
          <h2 className="font-section text-[26px] sm:text-[30px] font-bold text-[#222222] tracking-tight">
            Recent Activity
          </h2>
          <p className="font-body text-[14px] text-[#6e6368] mt-1.5 max-w-lg mx-auto">
            Discover real recommendations, photo uploads, and authentic reviews from customers in your area.
          </p>
        </header>

        {/* 3-Column Activity Grid on Desktop, 2 on Tablet, 1 on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {ACTIVITY_CARDS_DATA.map((card) => (
            <ActivityCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
};
