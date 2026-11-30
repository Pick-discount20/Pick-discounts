'use client';

import React from 'react';
import { Header } from '@/components/quick/Header';
import { HeroCarousel } from '@/components/quick/HeroCarousel';
import { RecentActivity } from '@/components/quick/RecentActivity';
import { Footer } from '@/components/quick/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#222222] font-body antialiased selection:bg-[#e60023] selection:text-white">
      {/* 1. Header with original Quick Discount branding and pill search */}
      <Header />

      <main className="flex-1">
        {/* 2. Full-width Photographic Hero Carousel (3 slides, 5s rotation, vertical indicators, attribution) */}
        <HeroCarousel />

        {/* 3. Recent Activity Section (3-column desktop grid with 9 original cards, reviews, photo galleries, reaction counters) */}
        <RecentActivity />
      </main>

      {/* 4. Minimal Professional Footer */}
      <Footer />
    </div>
  );
}
