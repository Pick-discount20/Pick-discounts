'use client';

import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { Play, Pause } from 'lucide-react';
import { HERO_SLIDES_DATA } from '@/data/quickDiscountData';
import { getAssetPath } from '@/utils/assetPath';

const SLIDE_DURATION_MS = 4000;

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (type: string, listener: () => void) => void;
  removeEventListener?: (type: string, listener: () => void) => void;
}

function getNetworkConnection(): NetworkInformationLike | undefined {
  if (typeof navigator === 'undefined') return undefined;
  return (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
}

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

function subscribeLowBandwidth(callback: () => void) {
  const conn = getNetworkConnection();
  if (!conn?.addEventListener) return () => {};
  conn.addEventListener('change', callback);
  return () => conn.removeEventListener?.('change', callback);
}

function getLowBandwidthSnapshot() {
  const conn = getNetworkConnection();
  if (!conn) return false;
  return Boolean(conn.saveData || conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g');
}

function getLowBandwidthServerSnapshot() {
  return false;
}

function subscribeTabHidden(callback: () => void) {
  if (typeof document === 'undefined') return () => {};
  document.addEventListener('visibilitychange', callback);
  return () => document.removeEventListener('visibilitychange', callback);
}

function getTabHiddenSnapshot() {
  if (typeof document === 'undefined') return false;
  return document.hidden;
}

function getTabHiddenServerSnapshot() {
  return false;
}

export const HeroCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [transitionCount, setTransitionCount] = useState(0);
  const [readyVideos, setReadyVideos] = useState<Record<string, boolean>>({});
  const [failedVideos, setFailedVideos] = useState<Record<string, boolean>>({});
  const [mountedSlides, setMountedSlides] = useState<Record<number, boolean>>({ 0: true });

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const isLowBandwidth = useSyncExternalStore(
    subscribeLowBandwidth,
    getLowBandwidthSnapshot,
    getLowBandwidthServerSnapshot
  );

  const isTabHidden = useSyncExternalStore(
    subscribeTabHidden,
    getTabHiddenSnapshot,
    getTabHiddenServerSnapshot
  );

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const prevSlideIndexRef = useRef<number>(0);

  const totalSlides = HERO_SLIDES_DATA.length;
  const allowVideoPlayback = !prefersReducedMotion && !isLowBandwidth;
  const isAutoplayActive = !isPaused && !isTabHidden && !prefersReducedMotion && totalSlides > 1;

  const ensureSlidesMounted = useCallback(
    (index: number) => {
      const nextIdx = (index + 1) % totalSlides;
      setMountedSlides((prev) => {
        if (prev[index] && prev[nextIdx]) return prev;
        return { ...prev, [index]: true, [nextIdx]: true };
      });
    },
    [totalSlides]
  );

  const clearScheduledTransition = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const goToSlide = useCallback(
    (index: number) => {
      const normalized = ((index % totalSlides) + totalSlides) % totalSlides;
      clearScheduledTransition();
      setCurrentIndex(normalized);
      setTransitionCount((prev) => prev + 1);
      ensureSlidesMounted(normalized);
    },
    [totalSlides, clearScheduledTransition, ensureSlidesMounted]
  );

  const nextSlide = useCallback(() => {
    clearScheduledTransition();
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
    setTransitionCount((prev) => prev + 1);
  }, [totalSlides, clearScheduledTransition]);

  const prevSlide = useCallback(() => {
    clearScheduledTransition();
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    setTransitionCount((prev) => prev + 1);
  }, [totalSlides, clearScheduledTransition]);

  const togglePause = useCallback(() => {
    setIsPaused((prev) => !prev);
  }, []);

  // Ensure current and upcoming slide videos are mounted cleanly (never called inside a state updater)
  useEffect(() => {
    if (!allowVideoPlayback) return;
    const preloadTimer = setTimeout(() => {
      ensureSlidesMounted(currentIndex);
    }, 300);
    return () => clearTimeout(preloadTimer);
  }, [currentIndex, allowVideoPlayback, ensureSlidesMounted]);

  // Single-timer automatic slide progression every 4000ms.
  // Independent of video playback/loading so slow or failed videos never stall the carousel.
  useEffect(() => {
    clearScheduledTransition();

    if (!isAutoplayActive) {
      return;
    }

    timerRef.current = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
      setTransitionCount((prev) => prev + 1);
    }, SLIDE_DURATION_MS);

    return () => {
      clearScheduledTransition();
    };
  }, [isAutoplayActive, currentIndex, transitionCount, totalSlides, clearScheduledTransition]);

  // Synchronize video playback: play only the active slide's video, pause all inactive videos.
  useEffect(() => {
    const slideChanged = prevSlideIndexRef.current !== currentIndex;
    prevSlideIndexRef.current = currentIndex;

    HERO_SLIDES_DATA.forEach((slide, idx) => {
      const video = videoRefs.current[idx];
      if (!video) return;

      const shouldPlay =
        allowVideoPlayback &&
        !failedVideos[slide.id] &&
        idx === currentIndex &&
        !isPaused &&
        !isTabHidden;

      if (!shouldPlay) {
        if (!video.paused) {
          video.pause();
        }
        return;
      }

      // Restart clip from beginning when newly activated; preserve position when resuming from pause
      if (slideChanged && video.readyState >= 1) {
        try {
          video.currentTime = 0;
        } catch {
          // Ignore seek errors while metadata is still settling
        }
      }

      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err: unknown) => {
          const errorName = err instanceof DOMException ? err.name : '';
          // Ignore AbortError when rapid navigation or pause interrupts an in-flight play()
          if (errorName === 'AbortError') return;
          setFailedVideos((prev) => (prev[slide.id] ? prev : { ...prev, [slide.id]: true }));
        });
      }
    });
  }, [currentIndex, isPaused, isTabHidden, allowVideoPlayback, failedVideos, readyVideos, mountedSlides]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === ' ') {
      e.preventDefault();
      togglePause();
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
      className="relative w-full h-[clamp(480px,68vh,720px)] md:h-[clamp(540px,70vh,760px)] lg:h-[clamp(620px,78vh,840px)] max-h-[calc(100vh-16px)] overflow-hidden bg-[#16191d] text-white select-none focus:outline-none"
      aria-label="Featured Services Slideshow"
      aria-roledescription="carousel"
      id="heroCarousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* 1. Background Cinematic Video Layer with Static Poster Fallback */}
      <div className="absolute inset-0 z-[1] overflow-hidden">
        {HERO_SLIDES_DATA.map((slide, idx) => {
          const isActive = idx === currentIndex;
          const shouldMountVideo = allowVideoPlayback && mountedSlides[idx] && !failedVideos[slide.id];
          const isVideoReady = !!readyVideos[slide.id] && !failedVideos[slide.id];
          const objectPositionClass = idx === 2 ? 'object-[center_68%]' : 'object-center';

          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none z-0'
              }`}
              aria-hidden={!isActive}
            >
              {/* Static Poster & Fallback Image (instant first paint, zero layout shift, reduced-motion / error fallback) */}
              <Image
                src={getAssetPath(slide.image)}
                alt={`${slide.bizName} — ${slide.category}`}
                fill
                priority={idx === 0}
                loading={idx === 0 ? 'eager' : 'lazy'}
                sizes="100vw"
                className={`object-cover ${objectPositionClass} w-full h-full`}
              />

              {/* Background Loop Video (fades smoothly over poster once decoded) */}
              {shouldMountVideo && (
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={getAssetPath(slide.video)}
                  poster={getAssetPath(slide.image)}
                  autoPlay={idx === 0}
                  muted
                  loop
                  playsInline
                  preload={idx === 0 ? 'auto' : 'metadata'}
                  disablePictureInPicture
                  aria-hidden="true"
                  onLoadedData={() => {
                    setReadyVideos((prev) => (prev[slide.id] ? prev : { ...prev, [slide.id]: true }));
                  }}
                  onPlaying={() => {
                    setReadyVideos((prev) => (prev[slide.id] ? prev : { ...prev, [slide.id]: true }));
                  }}
                  onError={() => {
                    setFailedVideos((prev) => (prev[slide.id] ? prev : { ...prev, [slide.id]: true }));
                  }}
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300 ease-out ${
                    isVideoReady ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              )}

              {/* Controlled Dark Gradient Overlay for Crisp White Text Readability */}
              <div
                className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/15"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/35"
                aria-hidden="true"
              />
            </div>
          );
        })}
      </div>

      {/* 2. Carousel Content Layer: Staggered Vertical Side Indicators + Emerging Masked Text */}
      <div className="relative z-10 w-full max-w-[1360px] h-full mx-auto px-5 sm:px-10 pt-[116px] md:pt-[112px] pb-[112px] sm:pb-[108px] lg:pb-[128px] flex flex-col justify-center">
        <div className="flex flex-col-reverse md:grid md:grid-cols-[26px_minmax(0,620px)] gap-5 md:gap-6 items-start">
          {/* Left Column: Staggered Vertical Slide Indicators + Play/Pause */}
          <div className="flex flex-row md:flex-col items-center gap-2.5 md:pt-1.5">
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
                    style={{ animationDelay: `${idx * 90}ms` }}
                    className={`hero-indicator-stagger relative w-12 h-2 md:w-[10px] md:h-[54px] rounded-full cursor-pointer overflow-hidden transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                      isActive
                        ? 'bg-white/55 shadow-[0_0_10px_rgba(255,255,255,0.4)]'
                        : 'bg-white/30 hover:bg-white/55'
                    }`}
                  >
                    {isActive && (
                      <span
                        key={`v-${transitionCount}`}
                        className="absolute top-0 left-0 bg-white rounded-full hidden md:block animate-progress-vertical"
                        style={{
                          animationDuration: `${SLIDE_DURATION_MS}ms`,
                          animationPlayState: isAutoplayActive ? 'running' : 'paused',
                        }}
                      />
                    )}
                    {isActive && (
                      <span
                        key={`h-${transitionCount}`}
                        className="absolute top-0 left-0 bg-white rounded-full md:hidden animate-progress-horizontal"
                        style={{
                          animationDuration: `${SLIDE_DURATION_MS}ms`,
                          animationPlayState: isAutoplayActive ? 'running' : 'paused',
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
              onClick={togglePause}
              aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
              style={{ animationDelay: `${totalSlides * 90}ms` }}
              className="hero-indicator-stagger w-6 h-6 rounded-full bg-black/25 hover:bg-black/45 text-white/95 hover:text-white flex items-center justify-center cursor-pointer transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white border border-white/60"
            >
              {isPaused ? (
                <Play className="w-3 h-3 fill-current ml-0.5" />
              ) : (
                <Pause className="w-3 h-3 fill-current" />
              )}
            </button>
          </div>

          {/* Right Column: Keyed per transition so masked left-to-right text animation replays cleanly */}
          <div
            key={`${activeSlide.id}-${transitionCount}`}
            className="flex flex-col items-start min-w-0 overflow-hidden"
            aria-live="polite"
          >
            <h1
              id="carouselHeading"
              className="hero-emerge-heading font-hero text-[30px] sm:text-[40px] md:text-[46px] lg:text-[52px] font-bold leading-[1.12] tracking-[-0.025em] mb-5 drop-shadow-md"
            >
              {activeSlide.heading}
            </h1>

            <div className="hero-emerge-cta">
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
            </div>
          </div>
        </div>
      </div>

      {/* 3. Compact Bottom-Right Glassmorphism Photo Attribution Panel */}
      <div
        key={`attr-${activeSlide.id}-${transitionCount}`}
        data-hero-attribution
        className="hero-emerge-attribution absolute z-20 bottom-4 right-5 sm:bottom-6 sm:right-7 lg:bottom-7 lg:right-10 w-[calc(100%-2.5rem)] max-w-[236px] sm:w-[248px] lg:w-[272px] sm:max-w-none rounded-[14px] bg-[#14181c]/60 backdrop-blur-md border border-white/20 shadow-[0_10px_28px_-8px_rgba(0,0,0,0.45)] px-3.5 py-2.5 sm:px-4 sm:py-3"
      >
        <a
          href="#recentActivity"
          onClick={handleCtaClick}
          className="block font-heading text-[13.5px] sm:text-[14px] font-semibold leading-[1.3] text-white hover:underline cursor-pointer truncate"
          id="carouselBizLink"
        >
          {activeSlide.bizName}
        </a>
        <p className="font-body text-[12px] sm:text-[12.5px] leading-[1.4] text-white/75 mt-0.5 truncate">
          Photo by{' '}
          <span className="font-medium text-white/90" id="carouselAuthorLink">
            {activeSlide.authorName}
          </span>
        </p>
      </div>
    </section>
  );
};
