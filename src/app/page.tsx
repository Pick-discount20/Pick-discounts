'use client';

import React from 'react';
import { Header } from '@/components/quick/Header';
import { HeroCarousel } from '@/components/quick/HeroCarousel';
import { RecentActivity } from '@/components/quick/RecentActivity';
import { ExclusiveLocalOffers } from '@/components/offers/ExclusiveLocalOffers';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#222222] font-body antialiased selection:bg-[#e60023] selection:text-white overflow-x-hidden">
      {/* 1. Fully transparent overlay header with Pick Discount and pill search bar */}
      <Header />

      <main className="flex-1">
        {/* 2. Full-bleed Photographic Hero Carousel starting from top of page */}
        <HeroCarousel />

        {/* 3. Recent Activity Section */}
        <RecentActivity />

        {/* 4. Exclusive Local Offers Horizontal Category Carousel */}
        <ExclusiveLocalOffers />
      </main>
    </div>
  );
}
