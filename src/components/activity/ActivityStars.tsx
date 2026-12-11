'use client';

import React from 'react';

interface ActivityStarsProps {
  rating: number;
  size?: 'sm' | 'md';
}

export const ActivityStars: React.FC<ActivityStarsProps> = ({
  rating,
  size = 'md',
}) => {
  const clampedRating = Math.max(0, Math.min(5, Math.round(rating)));

  return (
    <div
      className="inline-flex items-center gap-[3px] shrink-0"
      role="img"
      aria-label={`${clampedRating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          aria-hidden="true"
          className={`rounded-[4px] text-white inline-flex items-center justify-center leading-none select-none ${
            size === 'sm'
              ? 'w-[15px] h-[15px] text-[9px]'
              : 'w-[16px] h-[16px] text-[10px]'
          } ${star <= clampedRating ? 'bg-[#e36434]' : 'bg-[#dfe3e8]'}`}
        >
          ★
        </span>
      ))}
    </div>
  );
};
