'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { ExclusiveOfferCategory } from '@/data/exclusiveOffersData';
import { getAssetPath } from '@/utils/assetPath';

interface OfferCategoryCardProps {
  category: ExclusiveOfferCategory;
  onPendingCategorySelect?: (category: ExclusiveOfferCategory) => void;
}

export const OfferCategoryCard: React.FC<OfferCategoryCardProps> = ({
  category,
  onPendingCategorySelect,
}) => {
  const [imageFailed, setImageFailed] = useState(false);

  const cardInner = (
    <>
      {/* Full-Card Photographic Background with Graceful Fallback */}
      <div className="absolute inset-0 bg-[#1a1f28] overflow-hidden">
        {!imageFailed ? (
          <Image
            src={getAssetPath(category.imageSrc)}
            alt={category.imageAlt}
            fill
            loading="eager"
            sizes="(max-width: 640px) 272px, (max-width: 1024px) 280px, 288px"
            onError={() => setImageFailed(true)}
            className={`offer-card-image object-cover ${
              category.imagePosition ?? 'object-center'
            } w-full h-full transition-transform duration-500 ease-out`}
          />
        ) : (
          <div
            aria-label={`${category.name} image unavailable`}
            className="w-full h-full bg-gradient-to-br from-[#232a36] via-[#1a1f29] to-[#11151d]"
          />
        )}

        {/* Controlled Readability Overlay (top for heading/caption, bottom for CTA footer) */}
        <div className="absolute inset-0 bg-black/15" aria-hidden="true" />
        <div
          className="absolute inset-x-0 top-0 h-[54%] bg-gradient-to-b from-black/75 via-black/38 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-black/78 via-black/32 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Card Content Hierarchy: Top (Heading + Caption) -> Bottom (CTA + Circular Arrow) */}
      <div className="relative z-10 flex flex-col justify-between h-full p-5 text-left">
        {/* Top Content Stack: Category Heading + Supporting Caption */}
        <div className="shrink-0">
          <h3
            data-offer-heading
            className="font-heading text-[23px] sm:text-[24px] font-bold text-white leading-[1.18] tracking-[-0.018em] break-words [text-shadow:0_2px_10px_rgba(0,0,0,0.55)]"
          >
            {category.name}
          </h3>

          <p
            data-offer-caption
            className="font-body text-[14px] font-normal text-white/95 leading-[1.5] mt-2 [text-shadow:0_1px_6px_rgba(0,0,0,0.5)]"
          >
            {category.caption}
          </p>
        </div>

        {/* Bottom Footer: CTA Text (Left) + Circular Arrow Button (Right) */}
        <div
          data-offer-footer
          className="mt-auto flex items-center justify-between gap-3 shrink-0"
        >
          <span
            data-offer-cta
            className="font-heading text-[14px] font-semibold text-white leading-snug tracking-[0.005em] [text-shadow:0_1px_6px_rgba(0,0,0,0.5)]"
          >
            {category.ctaLabel}
          </span>

          <span
            data-offer-arrow
            aria-hidden="true"
            className="offer-card-arrow w-9 h-9 rounded-full bg-white/15 border border-white/35 text-white backdrop-blur-[4px] inline-flex items-center justify-center shrink-0 transition-colors duration-200"
          >
            <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
          </span>
        </div>
      </div>
    </>
  );

  const sharedCardClassName =
    'offer-card relative block shrink-0 snap-start w-[272px] sm:w-[280px] lg:w-[276px] xl:w-[288px] h-[412px] sm:h-[428px] xl:h-[438px] rounded-[20px] overflow-hidden border border-black/10 shadow-[0_12px_28px_-10px_rgba(16,24,40,0.22),0_4px_10px_-4px_rgba(16,24,40,0.12)] transition-[transform,box-shadow] duration-300 ease-out cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e60023] focus-visible:ring-offset-2';

  if (category.routeImplemented) {
    return (
      <Link
        href={category.route}
        data-offer-card={category.id}
        data-category-route={category.route}
        aria-label={`${category.name} — ${category.ctaLabel}`}
        className={sharedCardClassName}
      >
        {cardInner}
      </Link>
    );
  }

  return (
    <button
      type="button"
      data-offer-card={category.id}
      data-category-route={category.route}
      data-route-implemented="false"
      onClick={() => onPendingCategorySelect?.(category)}
      aria-label={`${category.name} — ${category.ctaLabel}`}
      className={sharedCardClassName}
    >
      {cardInner}
    </button>
  );
};
