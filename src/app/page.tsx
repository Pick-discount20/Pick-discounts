'use client';

import React from 'react';
import { Header } from '@/components/quick/Header';
import { HeroCarousel } from '@/components/quick/HeroCarousel';
import { RecentActivity } from '@/components/quick/RecentActivity';
import { Footer } from '@/components/quick/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#131b1a] text-[#e8efed] font-body antialiased selection:bg-[#e60023] selection:text-white overflow-x-hidden">
      {/* 1. Header with text-only Business Directory heading, pill search bar, and navigation */}
      <Header />

      <main className="flex-1">
        {/* 2. Full-width Photographic Hero Carousel with attribution beside slider controls */}
        <HeroCarousel />

        {/* 3. Recent Activity Section matching client card reference */}
        <RecentActivity />
      </main>

      {/* 4. Minimal Footer */}
      <Footer />
    </div>
  );
}
