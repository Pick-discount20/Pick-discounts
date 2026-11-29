'use client';

import React, { useState, useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronDown, Play, Pause } from 'lucide-react';
import { getAssetPath } from '@/utils/assetPath';

const HERO_BACKGROUND_IMAGES = [
  {
    src: getAssetPath('/images/hero/modern-restaurant.jpg'),
    alt: 'Modern fine dining restaurant and bistro interior',
  },
  {
    src: getAssetPath('/images/hero/artisan-cafe.jpg'),
    alt: 'Artisan cafe and contemporary coffee lounge',
  },
  {
    src: getAssetPath('/images/hero/wellness-clinic.jpg'),
    alt: 'Modern professional wellness clinic and healthcare studio',
  },
  {
    src: getAssetPath('/images/hero/boutique-retail.jpg'),
    alt: 'Curated premium boutique retail space',
  },
  {
    src: getAssetPath('/images/hero/contemporary-interior.jpg'),
    alt: 'Contemporary interior design and architecture studio',
  },
];

function subscribeToReducedMotion(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export const HeroSection: React.FC = () => {
  const [bgIndex, setBgIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  // Automatic background crossfade slideshow (5 seconds interval)
  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;

    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % HERO_BACKGROUND_IMAGES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  return (
    <section
      className="relative min-h-[90vh] lg:min-h-screen flex flex-col justify-center items-center text-center overflow-hidden pt-24 sm:pt-28 pb-16 sm:pb-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Hero section"
    >
      {/* ===================================================================
          1. BACKGROUND IMAGE LAYER: z-index 0
          Images: 100% width, 100% height, object-fit cover
          =================================================================== */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        {HERO_BACKGROUND_IMAGES.map((img, idx) => (
          <div
            key={img.src}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              idx === bgIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              priority={idx === 0 || idx === 1}
              sizes="100vw"
              className="object-cover object-center w-full h-full"
            />
          </div>
        ))}
      </div>

      {/* ===================================================================
          2. BLUE TRANSLUCENT GLASS OVERLAY LAYER: z-index 1
          Subtle glass tint keeping photographs clearly visible with contrast
          =================================================================== */}
      <div className="absolute inset-0 z-1 pointer-events-none select-none">
        {/* Soft, light blue/navy translucent tint */}
        <div className="absolute inset-0 bg-[#0B132B]/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B132B]/60 via-[#1C2D5A]/25 to-[#0B132B]/75" />
        <div className="absolute inset-0 bg-radial from-blue-600/15 via-transparent to-transparent" />
      </div>

      {/* ===================================================================
          3. HERO CONTENT: relative positioning, z-index 2
          Stationary typography, supporting caption, and primary CTAs
          =================================================================== */}
      <div className="relative z-2 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto flex flex-col items-center">
        {/* Main Heading (~2 lines on desktop) */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.12] sm:leading-[1.1] max-w-3xl drop-shadow-lg">
          Discover the Best{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-indigo-200 to-purple-300">
            Local Businesses
          </span>
        </h1>

        {/* Supporting Caption */}
        <p className="text-base sm:text-lg md:text-xl text-slate-100 mt-6 max-w-2xl leading-relaxed font-normal drop-shadow-md">
          Find trusted local businesses, explore exclusive deals and connect with professionals near you.
        </p>

        {/* Primary & Secondary Call To Action Buttons */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <Link
            href="/search"
            className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-blue-500/25 transition-all hover:shadow-2xl hover:scale-[1.02] flex items-center justify-center gap-2.5 text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <span>Explore Businesses</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/owner/profile"
            className="w-full sm:w-auto bg-white/20 hover:bg-white/25 text-white font-semibold px-8 py-4 rounded-2xl border border-white/30 backdrop-blur-md transition-all hover:scale-[1.02] text-base text-center shadow-lg"
          >
            <span>List Your Business</span>
          </Link>
        </div>

        {/* Subtle manual slide indicators + controls */}
        <div className="mt-12 flex items-center gap-2" aria-label="Slideshow pagination">
          {HERO_BACKGROUND_IMAGES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setBgIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === bgIndex
                  ? 'w-7 bg-blue-400 shadow-sm'
                  : 'w-2 bg-white/60 hover:bg-white/90'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
              aria-current={idx === bgIndex ? 'true' : 'false'}
            />
          ))}

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="ml-2 text-white/80 hover:text-white transition-colors p-1 cursor-pointer"
            aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-2 flex flex-col items-center justify-center text-slate-300/90 text-xs select-none animate-bounce pointer-events-none">
        <span className="text-[10px] uppercase font-semibold tracking-widest opacity-80">Scroll</span>
        <ChevronDown className="w-3.5 h-3.5 mt-0.5 text-slate-300/90" />
      </div>
    </section>
  );
};
