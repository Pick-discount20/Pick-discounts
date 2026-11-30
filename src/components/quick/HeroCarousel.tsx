'use client';

import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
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
  const [keyCounter, setKeyCounter] = useState(0); // Forces CSS progress animation to restart

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const totalSlides = HERO_SLIDES_DATA.length;

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
    setKeyCounter((prev) => prev + 1);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
    setKeyCounter((prev) => prev + 1);
  }, [totalSlides]);

  // Autoplay timer
  useEffect(() => {
    if (isPaused || isHovered || prefersReducedMotion) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      nextSlide();
    }, SLIDE_DURATION);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPaused, isHovered, prefersReducedMotion, nextSlide, keyCounter]);

  const activeSlide = HERO_SLIDES_DATA[currentIndex];

  return (
    <section
      className={`relative w-full h-[580px] min-h-[460px] max-h-[calc(100vh-16px)] overflow-hidden bg-[#141414] text-white select-none ${
        isPaused || isHovered ? 'is-paused' : ''
      }`}
      aria-label="Featured Services Slideshow"
      id="heroCarousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsHovered(true)}
      onBlurCapture={() => setIsHovered(false)}
    >
      {/* 1. Background Slides */}
      <div className="absolute inset-0 z-[1] overflow-hidden">
        {HERO_SLIDES_DATA.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-[650ms] ease-in-out ${
                isActive ? 'opacity-100 visible z-10' : 'opacity-0 invisible z-0'
              }`}
            >
              <Image
                src={getAssetPath(slide.image)}
                alt={slide.category}
                fill
                priority={idx === 0 || idx === 1}
                sizes="100vw"
                className="object-cover object-center w-full h-full"
              />
              {/* Dual Photographic Gradient Overlays from Welcome Page Reference */}
              <div
                className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/45"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/22 to-transparent"
                aria-hidden="true"
              />
            </div>
          );
        })}
      </div>

      {/* 2. Carousel Content Layer */}
      <div className="relative z-[2] w-full max-w-[1360px] h-full mx-auto px-5 sm:px-10 pt-[140px] sm:pt-[153px] pb-7 flex flex-col justify-between">
        {/* Main Grid: Controls + Headline & CTA */}
        <div className="flex flex-col-reverse md:grid md:grid-cols-[24px_minmax(0,560px)] gap-4 sm:gap-6 items-start mt-4">
          {/* Controls: Vertical Pill Dots + Pause/Resume Button */}
          <div className="flex flex-row md:flex-col items-center gap-2.5 md:pt-2">
            {/* Pill Dots */}
            <div className="flex flex-row md:flex-col gap-2">
              {HERO_SLIDES_DATA.map((slide, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`Slide ${idx + 1}: ${slide.heading}`}
                    aria-pressed={isActive}
                    className="relative w-12 h-2 md:w-2.5 md:h-[54px] rounded-full bg-white/35 hover:bg-white/55 cursor-pointer overflow-hidden transition-colors focus:outline-none focus:ring-1 focus:ring-white"
                  >
                    {isActive && (
                      <span
                        key={keyCounter}
                        className="absolute top-0 left-0 bg-white rounded-full animate-progress"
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
              aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
              className="w-6 h-6 rounded-full bg-transparent text-white/90 hover:text-white flex items-center justify-center cursor-pointer transition-transform hover:scale-110 focus:outline-none"
            >
              {isPaused ? (
                /* Play Icon */
                <svg className="w-4 h-4 fill-current ml-0.5" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M8 14.75A6.75 6.75 0 1 1 14.75 8 6.757 6.757 0 0 1 8 14.75Zm0-12A5.25 5.25 0 1 0 13.25 8 5.256 5.256 0 0 0 8 2.75Z" />
                  <path d="M6.75 10.5a.75.75 0 0 1-.75-.75v-3.5a.75.75 0 0 1 1.14-.64l2.85 1.75a.75.75 0 0 1 0 1.28l-2.85 1.75a.75.75 0 0 1-.39.11Z" />
                </svg>
              ) : (
                /* Pause Icon */
                <svg className="w-4 h-4 fill-current" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M8 14.75A6.75 6.75 0 1 1 14.75 8 6.757 6.757 0 0 1 8 14.75Zm0-12A5.25 5.25 0 1 0 13.25 8 5.256 5.256 0 0 0 8 2.75Z" />
                  <path d="M6.5 10.5a.75.75 0 0 1-.75-.75v-3.5a.75.75 0 0 1 1.5 0v3.5a.75.75 0 0 1-.75.75Zm3 0a.75.75 0 0 1-.75-.75v-3.5a.75.75 0 0 1 1.5 0v3.5a.75.75 0 0 1-.75.75Z" />
                </svg>
              )}
            </button>
          </div>

          {/* Headline & CTA */}
          <div className="flex flex-col items-start min-w-0">
            <h1
              id="carouselHeading"
              className="font-heading text-3xl sm:text-4xl md:text-[42px] lg:text-[48px] font-bold leading-[1.15] tracking-tight mb-5 drop-shadow-md"
            >
              {activeSlide.heading}
            </h1>

            <Link
              href={activeSlide.ctaUrl}
              id="carouselCta"
              className="inline-flex items-center justify-center gap-2.5 h-[46px] px-5 sm:px-6 rounded-[4px] bg-[#e60023] hover:bg-[#c90020] text-white font-heading text-sm sm:text-base font-semibold transition-colors duration-200 cursor-pointer shadow-md group"
            >
              <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="m21.853 20.355-3.444-3.443a9.428 9.428 0 1 0-16.761-6.171 9.428 9.428 0 0 0 15.348 7.586l3.443 3.442a1 1 0 1 0 1.414-1.414ZM5.82 16.245a7.429 7.429 0 1 1 5.253 2.175 7.38 7.38 0 0 1-5.253-2.176Z" />
              </svg>
              <span id="carouselCtaText">{activeSlide.ctaText}</span>
            </Link>
          </div>
        </div>

        {/* Attribution Row at Bottom */}
        <div className="md:ml-12 font-body text-sm leading-[1.45] text-white/90">
          <Link
            href={activeSlide.bizUrl}
            className="text-white font-bold hover:underline transition-all block sm:inline"
            id="carouselBizLink"
          >
            {activeSlide.bizName}
          </Link>
          <span className="hidden sm:inline"> • </span>
          <span className="text-white/80 block sm:inline">
            Photo by{' '}
            <Link
              href={activeSlide.authorUrl}
              className="text-white font-bold hover:underline"
              id="carouselAuthorLink"
            >
              {activeSlide.authorName}
            </Link>
          </span>
        </div>
      </div>
    </section>
  );
};
