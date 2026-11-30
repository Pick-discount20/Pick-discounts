'use client';

import React, { useState } from 'react';
import { ACTIVITY_CARDS_DATA } from '@/data/quickDiscountData';
import { ActivityCard } from '@/components/quick/ActivityCard';

export const RecentActivity: React.FC = () => {
  const [modalInfo, setModalInfo] = useState<{ bizName: string; count: number } | null>(null);

  const handleShowAllPhotos = (bizName: string, count: number) => {
    setModalInfo({ bizName, count });
  };

  return (
    <section className="bg-white text-[#222222] font-body py-14 px-5 sm:px-10" id="recentActivity" aria-label="Explore Recent Activity Section">
      <div className="max-w-[1360px] mx-auto">
        {/* Centered Heading */}
        <header className="text-center mb-8">
          <h2 className="font-heading text-2xl sm:text-[28px] font-bold text-[#222222] tracking-tight">
            Recent Activity
          </h2>
        </header>

        {/* 3-Column Activity Grid on Desktop, 2 on Tablet, 1 on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {ACTIVITY_CARDS_DATA.map((card) => (
            <ActivityCard
              key={card.id}
              card={card}
              onShowAllPhotos={handleShowAllPhotos}
            />
          ))}
        </div>
      </div>

      {/* Lightweight Photo Modal Feedback */}
      {modalInfo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-xl shadow-2xl p-6 max-w-sm w-full border border-slate-200 text-center space-y-4">
            <h3 className="font-heading font-bold text-lg text-[#222222]">
              {modalInfo.bizName}
            </h3>
            <p className="text-sm text-[#6e6368]">
              Viewing all {modalInfo.count} community photographs for this establishment.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setModalInfo(null)}
                className="w-full py-2.5 px-4 rounded-lg bg-[#e60023] hover:bg-[#c90020] text-white font-heading font-semibold text-sm transition-colors cursor-pointer"
              >
                Close Gallery
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
