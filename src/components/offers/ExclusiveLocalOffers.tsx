'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  EXCLUSIVE_OFFER_CATEGORIES,
  EXCLUSIVE_OFFERS_HEADING,
  ExclusiveOfferCategory,
} from '@/data/exclusiveOffersData';
import { OfferCategoryCard } from './OfferCategoryCard';

interface ExclusiveLocalOffersProps {
  categories?: ExclusiveOfferCategory[];
}

export const ExclusiveLocalOffers: React.FC<ExclusiveLocalOffersProps> = ({
  categories = EXCLUSIVE_OFFER_CATEGORIES,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [pendingCategory, setPendingCategory] =
    useState<ExclusiveOfferCategory | null>(null);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(maxScrollLeft - el.scrollLeft > 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    updateScrollState();

    const handleScroll = () => updateScrollState();
    const handleResize = () => updateScrollState();

    el.addEventListener('scroll', handleScroll, { passive: true });
    el.addEventListener('scrollend', handleScroll);
    window.addEventListener('resize', handleResize);

    return () => {
      el.removeEventListener('scroll', handleScroll);
      el.removeEventListener('scrollend', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [updateScrollState, categories.length]);

  const scrollByCards = useCallback((direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;

    const firstCard = el.querySelector<HTMLElement>('[data-offer-card]');
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 288;
    const gap = 20;
    const step = cardWidth + gap;
    const visibleFullCards = Math.max(1, Math.floor((el.clientWidth + gap) / step));
    const cardsToAdvance = Math.min(visibleFullCards, 2);
    const maxScrollLeft = Math.max(0, el.scrollWidth - el.clientWidth);
    const currentIndex = Math.round(el.scrollLeft / step);
    const nextIndex =
      direction === 'next'
        ? currentIndex + cardsToAdvance
        : Math.max(0, currentIndex - cardsToAdvance);
    const targetLeft = Math.min(maxScrollLeft, Math.max(0, nextIndex * step));

    el.scrollTo({
      left: targetLeft,
      behavior: 'smooth',
    });
  }, []);

  const handleTrackKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollByCards('next');
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollByCards('prev');
    }
  };

  return (
    <section
      id="exclusiveLocalOffers"
      aria-labelledby="exclusive-local-offers-heading"
      className="w-full bg-white text-[#111827] font-body pt-6 pb-10 sm:pt-8 sm:pb-12 lg:pt-9 lg:pb-14 px-5 sm:px-8 lg:px-10 overflow-x-clip"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Header: Left-Aligned Heading + Top-Right Circular Previous/Next Controls */}
        <header className="flex items-center justify-between gap-4 mb-5 sm:mb-6">
          <h2
            id="exclusive-local-offers-heading"
            className="font-heading text-[28px] sm:text-[32px] lg:text-[34px] font-bold text-[#111827] tracking-[-0.022em] leading-[1.18]"
          >
            {EXCLUSIVE_OFFERS_HEADING}
          </h2>

          {/* Exactly Two Circular Navigation Arrow Controls */}
          <div
            className="flex items-center gap-2.5 shrink-0"
            role="group"
            aria-label="Exclusive Local Offers carousel controls"
          >
            <button
              type="button"
              onClick={() => scrollByCards('prev')}
              disabled={!canScrollPrev}
              aria-label="Previous offer categories"
              data-carousel-prev
              className="carousel-nav-btn w-10 h-10 rounded-full bg-white border border-[#dfe3e8] text-[#1f2937] shadow-[0_2px_8px_rgba(16,24,40,0.06)] inline-flex items-center justify-center transition-colors duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e60023]"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollByCards('next')}
              disabled={!canScrollNext}
              aria-label="Next offer categories"
              data-carousel-next
              className="carousel-nav-btn w-10 h-10 rounded-full bg-white border border-[#dfe3e8] text-[#1f2937] shadow-[0_2px_8px_rgba(16,24,40,0.06)] inline-flex items-center justify-center transition-colors duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e60023]"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Horizontal Category Carousel Track (max 4 complete cards on desktop + subtle next-card peek) */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Exclusive Local Offers categories"
          onKeyDown={handleTrackKeyDown}
          data-offers-carousel-track
          className="no-scrollbar flex flex-nowrap gap-5 overflow-x-auto snap-x snap-proximity pt-2 pb-4 -mt-2 -mb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e60023] rounded-[20px]"
        >
          {categories.map((category) => (
            <OfferCategoryCard
              key={category.id}
              category={category}
              onPendingCategorySelect={setPendingCategory}
            />
          ))}
        </div>

        {/* Honest Status Notice When Clicking a Category Whose Listing Route Is Not Yet Built */}
        {pendingCategory && (
          <div
            role="status"
            aria-live="polite"
            data-pending-route-notice
            className="mt-5 flex items-center justify-between gap-4 rounded-[12px] bg-[#f8f9fb] border border-[#e6e8ec] px-4 py-3 text-[13px] text-[#374151]"
          >
            <p className="min-w-0">
              <strong className="font-semibold text-[#111827]">
                {pendingCategory.name}
              </strong>{' '}
              category listings ({pendingCategory.route}) are not yet connected to live offer data.
            </p>
            <button
              type="button"
              onClick={() => setPendingCategory(null)}
              aria-label="Dismiss notice"
              className="w-7 h-7 rounded-full hover:bg-[#eaecf0] text-[#6b7280] hover:text-[#111827] inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
