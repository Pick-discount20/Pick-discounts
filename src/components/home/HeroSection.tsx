'use client';

import React, { useState, useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Play, Pause } from 'lucide-react';
import { getAssetPath } from '@/utils/assetPath';

const HERO_BACKGROUND_IMAGES = [
  {
    src: getAssetPath('/images/hero/modern-restaurant.jpg'),
    title: 'Modern Dining & Bistros',
    tagline: 'Experience top-rated culinary artisans and neighborhood bistros',
  },
  {
    src: getAssetPath('/images/hero/artisan-cafe.jpg'),
    title: 'Artisan Cafes & Roasters',
    tagline: 'Discover handcrafted coffee, bakeries and welcoming spaces',
  },
  {
    src: getAssetPath('/images/hero/wellness-clinic.jpg'),
    title: 'Clinics & Wellness Studios',
    tagline: 'Connect directly with certified health specialists and studios',
  },
  {
    src: getAssetPath('/images/hero/boutique-retail.jpg'),
    title: 'Premium Local Retailers',
    tagline: 'Shop unique local fashion, jewelry and specialty stores',
  },
  {
    src: getAssetPath('/images/hero/contemporary-interior.jpg'),
    title: 'Home & Professional Services',
    tagline: 'Trusted contractors, architects and verified service professionals',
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

  const currentSlide = HERO_BACKGROUND_IMAGES[bgIndex];

  return (
    <section
      className="relative min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex items-center overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Featured businesses hero"
    >
      {/* ===================================================================
          1. BACKGROUND IMAGE LAYER: z-0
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
              alt={img.title}
              fill
              priority={idx === 0 || idx === 1}
              sizes="100vw"
              className="object-cover object-center w-full h-full"
            />
          </div>
        ))}
      </div>

      {/* ===================================================================
          2. DARK CONTROLLED OVERLAY: z-1
          Charcoal/black cinematic gradient for high contrast white typography
          =================================================================== */}
      <div className="absolute inset-0 z-1 pointer-events-none select-none">
        <div className="absolute inset-0 bg-[#0A0F1D]/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0F1D]/90 via-[#0A0F1D]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1D] via-transparent to-black/30" />
      </div>

      {/* ===================================================================
          3. MAIN HERO CONTENT & CONTROLS: z-2
          Left-aligned composition with vertical indicators on right
          =================================================================== */}
      <div className="relative z-2 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* LEFT-ALIGNED HERO MESSAGING */}
          <div className="lg:col-span-8 xl:col-span-7 space-y-6 text-left">
            {/* Category Subtitle Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 border border-white/20 text-xs font-semibold text-slate-200 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#D32323] animate-pulse" />
              <span>{currentSlide.title}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12]">
              Discover Local.{' '}
              <span className="block text-white">
                Choose Better.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-slate-200 max-w-xl leading-relaxed font-normal">
              Find trusted local businesses, discover exclusive deals and connect with verified professionals near you.
            </p>

            {/* Call To Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              {/* Primary CTA (Red) */}
              <Link
                href="/search"
                className="bg-[#D32323] hover:bg-[#B51D1D] active:scale-98 text-white font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-red-950/40 transition-all flex items-center justify-center gap-2 text-base focus:outline-none focus:ring-2 focus:ring-red-400"
              >
                <span>Explore Businesses</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Secondary CTA (Subtle Grey/Glass) */}
              <Link
                href="/owner/profile"
                className="bg-white/15 hover:bg-white/25 active:scale-98 text-white font-semibold px-6 py-3.5 rounded-xl border border-white/25 backdrop-blur-md transition-all text-base text-center"
              >
                <span>List Your Business</span>
              </Link>
            </div>
          </div>

          {/* VERTICAL SLIDE INDICATORS (Yelp-inspired vertical stack) */}
          <div className="lg:col-span-4 xl:col-span-5 flex lg:justify-end items-center">
            <div className="bg-[#0A0F1D]/80 border border-white/15 rounded-2xl p-3 sm:p-4 backdrop-blur-md shadow-2xl flex flex-row lg:flex-col gap-3 items-center">
              <div className="flex flex-row lg:flex-col gap-2">
                {HERO_BACKGROUND_IMAGES.map((img, idx) => {
                  const slideNumber = String(idx + 1).padStart(2, '0');
                  const isActive = idx === bgIndex;
                  return (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setBgIndex(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-2 ${
                        isActive
                          ? 'bg-[#D32323] text-white shadow-md'
                          : 'text-slate-400 hover:text-white hover:bg-white/10'
                      }`}
                      aria-label={`Go to slide ${idx + 1}: ${img.title}`}
                      aria-current={isActive ? 'true' : 'false'}
                    >
                      <span>{slideNumber}</span>
                      <span className="hidden xl:inline text-[11px] font-sans font-medium text-slate-200">
                        {img.title.split('&')[0].trim()}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Pause / Resume Button */}
              <div className="pt-0 lg:pt-2 border-l lg:border-l-0 lg:border-t border-white/10 pl-2 lg:pl-0 flex items-center justify-center w-full">
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                >
                  {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
