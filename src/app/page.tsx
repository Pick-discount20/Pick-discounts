'use client';

import React from 'react';
import { Header } from '@/components/quick/Header';
import { HeroCarousel } from '@/components/quick/HeroCarousel';
import { RecentActivity } from '@/components/quick/RecentActivity';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#222222] font-body antialiased selection:bg-[#e60023] selection:text-white overflow-x-hidden">
      {/* 1. White Header with Pick Discount, pill search bar, Login and Sign Up */}
      <Header />

      <main className="flex-1">
        {/* 2. Photographic Hero Carousel (autoplay, indicators, attribution; no corner arrows) */}
        <HeroCarousel />

        {/* 3. Recent Activity Section (final visible content on the page) */}
        <RecentActivity />
      </main>
    </div>
  );
}
