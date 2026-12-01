'use client';

import React from 'react';
import { ACTIVITY_CARDS_DATA } from '@/data/quickDiscountData';
import { ActivityCard } from '@/components/quick/ActivityCard';

export const RecentActivity: React.FC = () => {
  return (
    <section
      className="bg-[#131b1a] text-[#e8efed] font-body py-10 sm:py-14 px-5 sm:px-10"
      id="recentActivity"
      aria-labelledby="activityTitle"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Centered Section Heading matching reference */}
        <header className="text-center mb-8">
          <h2
            id="activityTitle"
            className="font-heading text-[24px] sm:text-[28px] font-bold text-[#e8efed] tracking-[-0.015em] leading-[1.25]"
          >
            Recent activity
          </h2>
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
