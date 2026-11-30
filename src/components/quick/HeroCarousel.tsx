'use client';

import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { HERO_SLIDES_DATA } from '@/data/quickDiscountData';
import { getAssetPath } from '@/utils/assetPath';

const SLIDE_DURATION = 5000;

function subscribeReducedMotion(callback: () => void) {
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

export const HeroCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [keyCounter, setKeyCounter] = useState(0); // Restarts CSS animation on slide change

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const totalSlides = HERO_SLIDES_DATA.length;

  // Clear running autoplay timer
  const clearAutoplay = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Jump to specific slide
  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
    setKeyCounter((prev) => prev + 1);
  }, []);

  // Next slide
  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
    setKeyCounter((prev) => prev + 1);
  }, [totalSlides]);

  // Previous slide
  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    setKeyCounter((prev) => prev + 1);
  }, [totalSlides]);

  // Autoplay management
  useEffect(() => {
    clearAutoplay();

    if (isPaused || isHovered || prefersReducedMotion) {
      return;
    }

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
      setKeyCounter((k) => k + 1);
    }, SLIDE_DURATION);

    return () => {
      clearAutoplay();
    };
  }, [isPaused, isHovered, prefersReducedMotion, totalSlides, keyCounter, clearAutoplay]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === ' ') {
      e.preventDefault();
      setIsPaused((p) => !p);
    }
  };

  const handleCtaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById('recentActivity');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeSlide = HERO_SLIDES_DATA[currentIndex];

  return (
    <section
      className="relative w-full h-[600px] min-h-[480px] max-h-[calc(100vh-16px)] overflow-hidden bg-[#141414] text-white select-none focus:outline-none"
      aria-label="Featured Services Slideshow"
      aria-roledescription="carousel"
      id="heroCarousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
      {/* 1. Background Photographic Slides with Smooth Cross-Fade */}
      <div className="absolute inset-0 z-[1] overflow-hidden">
        {HERO_SLIDES_DATA.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? 'opacity-100 visible z-10' : 'opacity-0 invisible z-0'
              }`}
              aria-hidden={!isActive}
            >
              <Image
                src={getAssetPath(slide.image)}
                alt={slide.category}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="object-cover object-center w-full h-full"
              />
              {/* Dual Photographic Gradient Overlays from Welcome Page Reference */}
              <div
                className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/60"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent"
                aria-hidden="true"
              />
            </div>
          );
        })}
      </div>

      {/* 2. Previous and Next Arrow Controls (Desktop & Mobile Accessible) */}
      <div className="absolute inset-y-0 left-0 right-0 z-20 flex items-center justify-between px-3 sm:px-6 pointer-events-none">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="pointer-events-auto w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-black/40 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-xs border border-white/25 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-white shadow-lg cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.2]" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="pointer-events-auto w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-black/40 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-xs border border-white/25 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-white shadow-lg cursor-pointer"
        >
          <ChevronRight className="w-6 h-6 stroke-[2.2]" />
        </button>
      </div>

      {/* 3. Carousel Content Layer */}
      <div className="relative z-10 w-full max-w-[1360px] h-full mx-auto px-5 sm:px-12 pt-[135px] sm:pt-[150px] pb-8 flex flex-col justify-between">
        {/* Main Grid: Left Indicators + Headline & CTA */}
        <div className="flex flex-col-reverse md:grid md:grid-cols-[30px_minmax(0,620px)] gap-4 sm:gap-6 items-start mt-2">
          {/* Controls: Vertical Pill Dots + Pause/Resume Button */}
          <div className="flex flex-row md:flex-col items-center gap-3 md:pt-2">
            {/* Pill Dots */}
            <div className="flex flex-row md:flex-col gap-2.5" role="tablist" aria-label="Slides">
              {HERO_SLIDES_DATA.map((slide, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    id={`slide-tab-${idx}`}
                    aria-selected={isActive}
                    aria-label={`Go to slide ${idx + 1}: ${slide.heading}`}
                    onClick={() => goToSlide(idx)}
                    className="relative w-12 h-2.5 md:w-2.5 md:h-[54px] rounded-full bg-white/35 hover:bg-white/60 cursor-pointer overflow-hidden transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {isActive && (
                      <span
                        key={keyCounter}
                        className="absolute top-0 left-0 bg-white rounded-full hidden md:block animate-progress-vertical"
                        style={{
                          animationDuration: `${SLIDE_DURATION}ms`,
                          animationPlayState: isPaused || isHovered ? 'paused' : 'running',
                        }}
                      />
                    )}
                    {isActive && (
                      <span
                        key={`h-${keyCounter}`}
                        className="absolute top-0 left-0 bg-white rounded-full md:hidden animate-progress-horizontal"
                        style={{
                          animationDuration: `${SLIDE_DURATION}ms`,
                          animationPlayState: isPaused || isHovered ? 'paused' : 'running',
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Pause / Play Toggle */}
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
              className="w-7 h-7 rounded-full bg-black/30 hover:bg-black/60 text-white/90 hover:text-white flex items-center justify-center cursor-pointer transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white border border-white/20"
            >
              {isPaused ? (
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              ) : (
                <Pause className="w-3.5 h-3.5 fill-current" />
              )}
            </button>
          </div>

          {/* Headline & CTA */}
          <div className="flex flex-col items-start min-w-0">
            <h1
              id="carouselHeading"
              className="font-hero text-3xl sm:text-4xl md:text-[42px] lg:text-[48px] font-bold leading-[1.15] tracking-tight mb-5 drop-shadow-md transition-opacity duration-300"
            >
              {activeSlide.heading}
            </h1>

            <a
              href="#recentActivity"
              onClick={handleCtaClick}
              id="carouselCta"
              className="inline-flex items-center justify-center gap-2.5 h-[46px] px-6 rounded-md bg-[#e60023] hover:bg-[#c90020] text-white font-nav-btn text-[14px] sm:text-[15px] transition-colors duration-200 cursor-pointer shadow-md group focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#e60023]"
            >
              <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="m21.853 20.355-3.444-3.443a9.428 9.428 0 1 0-16.761-6.171 9.428 9.428 0 0 0 15.348 7.586l3.443 3.442a1 1 0 1 0 1.414-1.414ZM5.82 16.245a7.429 7.429 0 1 1 5.253 2.175 7.38 7.38 0 0 1-5.253-2.176Z" />
              </svg>
              <span id="carouselCtaText">{activeSlide.ctaText}</span>
            </a>
          </div>
        </div>

        {/* Attribution Row at Bottom */}
        <div className="md:ml-12 font-meta text-[13px] leading-[1.45] text-white/90">
          <a
            href="#recentActivity"
            onClick={handleCtaClick}
            className="text-white font-bold hover:underline transition-all block sm:inline cursor-pointer"
            id="carouselBizLink"
          >
            {activeSlide.bizName}
          </a>
          <span className="hidden sm:inline"> • </span>
          <span className="text-white/80 block sm:inline">
            Photo by{' '}
            <span className="text-white font-semibold" id="carouselAuthorLink">
              {activeSlide.authorName}
            </span>
          </span>
        </div>
      </div>
    </section>
  );
};
