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
  const [keyCounter, setKeyCounter] = useState(0);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const totalSlides = HERO_SLIDES_DATA.length;

  const clearAutoplay = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
    setKeyCounter((prev) => prev + 1);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
    setKeyCounter((prev) => prev + 1);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    setKeyCounter((prev) => prev + 1);
  }, [totalSlides]);

  // Autoplay management (5s interval, cleanly reset on manual navigation)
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
      className="relative w-full h-[540px] sm:h-[580px] min-h-[460px] max-h-[calc(100vh-16px)] overflow-hidden bg-[#101816] text-white select-none focus:outline-none"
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
      {/* 1. Background Photographic Slides with Smooth Cross-Fade (all eagerly loaded) */}
      <div className="absolute inset-0 z-[1] overflow-hidden">
        {HERO_SLIDES_DATA.map((slide, idx) => {
          const isActive = idx === currentIndex;
          const objectPositionClass = idx === 2 ? 'object-[center_68%]' : 'object-center';
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
              }`}
              aria-hidden={!isActive}
            >
              <Image
                src={getAssetPath(slide.image)}
                alt={`${slide.bizName} — ${slide.category}`}
                fill
                priority
                loading="eager"
                sizes="100vw"
                className={`object-cover ${objectPositionClass} w-full h-full`}
              />
              {/* Dual Photographic Gradient Overlays */}
              <div
                className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/60"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"
                aria-hidden="true"
              />
            </div>
          );
        })}
      </div>

      {/* 2. Desktop / Tablet Previous & Next Arrow Controls (never overlap content) */}
      <div className="hidden md:flex absolute inset-y-0 left-0 right-0 z-20 items-center justify-between px-4 pointer-events-none">
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="pointer-events-auto w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-black/40 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-xs border border-white/25 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white shadow-lg cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2.2]" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="pointer-events-auto w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-black/40 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-xs border border-white/25 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white shadow-lg cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 stroke-[2.2]" />
        </button>
      </div>

      {/* 3. Carousel Content Layer: Slider Controls beside Headline, CTA, and Attribution */}
      <div className="relative z-10 w-full max-w-[1360px] h-full mx-auto px-5 sm:px-10 md:px-18 lg:px-20 pt-[132px] sm:pt-[148px] pb-10 flex flex-col justify-center">
        <div className="flex flex-col-reverse md:grid md:grid-cols-[26px_minmax(0,600px)] gap-5 md:gap-6 items-start">
          {/* Left Column: Vertical Pill Indicators + Pause/Play (+ Mobile Prev/Next arrows) */}
          <div className="flex flex-row md:flex-col items-center gap-2.5 md:pt-1.5">
            {/* Mobile Previous Arrow */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="md:hidden w-7 h-7 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center border border-white/25 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.2]" />
            </button>

            {/* Pill Dots */}
            <div className="flex flex-row md:flex-col gap-2" role="tablist" aria-label="Slides">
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
                    className="relative w-10 h-2 md:w-[10px] md:h-[54px] rounded-full bg-white/35 hover:bg-white/60 cursor-pointer overflow-hidden transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
              className="w-6 h-6 rounded-full bg-transparent hover:bg-white/15 text-white/90 hover:text-white flex items-center justify-center cursor-pointer transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white border border-white/60"
            >
              {isPaused ? (
                <Play className="w-3 h-3 fill-current ml-0.5" />
              ) : (
                <Pause className="w-3 h-3 fill-current" />
              )}
            </button>

            {/* Mobile Next Arrow */}
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="md:hidden w-7 h-7 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center border border-white/25 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="w-4 h-4 stroke-[2.2]" />
            </button>
          </div>

          {/* Right Column: Headline, CTA, and Active Slide Attribution right beside slider controls */}
          <div className="flex flex-col items-start min-w-0" aria-live="polite">
            <h1
              id="carouselHeading"
              className="font-hero text-[28px] sm:text-[38px] md:text-[42px] lg:text-[48px] font-bold leading-[1.15] tracking-[-0.02em] mb-5 drop-shadow-md"
            >
              {activeSlide.heading}
            </h1>

            <a
              href="#recentActivity"
              onClick={handleCtaClick}
              id="carouselCta"
              className="inline-flex items-center justify-center gap-2.5 h-[46px] px-[22px] rounded-[4px] bg-[#e60023] hover:bg-[#c90020] text-white font-heading text-[15px] font-semibold transition-colors duration-200 cursor-pointer shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#e60023]"
            >
              <svg className="w-[18px] h-[18px] fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="m21.853 20.355-3.444-3.443a9.428 9.428 0 1 0-16.761-6.171 9.428 9.428 0 0 0 15.348 7.586l3.443 3.442a1 1 0 1 0 1.414-1.414ZM5.82 16.245a7.429 7.429 0 1 1 5.253 2.175 7.38 7.38 0 0 1-5.253-2.176Z" />
              </svg>
              <span id="carouselCtaText">{activeSlide.ctaText}</span>
            </a>

            {/* Slide Attribution positioned directly beside slider controls & beneath CTA */}
            <div className="mt-6 sm:mt-7 font-body text-[14px] leading-[1.45] text-white/90 drop-shadow-xs">
              <a
                href="#recentActivity"
                onClick={handleCtaClick}
                className="block font-heading text-[14px] font-bold text-white hover:underline cursor-pointer"
                id="carouselBizLink"
              >
                {activeSlide.bizName}
              </a>
              <p className="font-body text-[14px] text-white/85">
                Photo by{' '}
                <span className="font-bold text-white" id="carouselAuthorLink">
                  {activeSlide.authorName}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
