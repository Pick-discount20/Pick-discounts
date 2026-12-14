'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ThumbsUp, Image as ImageIcon } from 'lucide-react';
import {
  ActivityCardItem,
  ActivityReactionKey,
  isValidBusinessUrl,
} from '@/data/recentActivityData';
import { ActivityStars } from './ActivityStars';
import { ActivityReactionBar } from './ActivityReactionBar';
import { ActivityGalleryModal } from './ActivityGalleryModal';

interface ActivityCardProps {
  card: ActivityCardItem;
}

function getInitials(name: string): string {
  const parts = name
    .replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.)\s+/i, '')
    .trim()
    .split(/\s+/);
  return parts
    .map((part) => part[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export const ActivityCard: React.FC<ActivityCardProps> = ({ card }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedReaction, setSelectedReaction] =
    useState<ActivityReactionKey | null>(null);
  const [photoLikes, setPhotoLikes] = useState<Record<number, boolean>>({});
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryStartIndex, setGalleryStartIndex] = useState(0);
  const [heroImageFailed, setHeroImageFailed] = useState(false);
  const [failedGallerySlots, setFailedGallerySlots] = useState<
    Record<number, boolean>
  >({});

  const handleToggleReaction = (reaction: ActivityReactionKey) => {
    setSelectedReaction((prev) => (prev === reaction ? null : reaction));
  };

  const handleTogglePhotoLike = (photoIndex: number) => {
    setPhotoLikes((prev) => ({
      ...prev,
      [photoIndex]: !prev[photoIndex],
    }));
  };

  const openGalleryAt = (index: number) => {
    setGalleryStartIndex(index);
    setGalleryOpen(true);
  };

  const hasValidUrl = isValidBusinessUrl(card.bizUrl);
  const isExternalUrl =
    hasValidUrl &&
    (card.bizUrl!.startsWith('http://') || card.bizUrl!.startsWith('https://'));

  const renderBusinessName = () => {
    const baseClasses =
      'inline-block max-w-full font-heading text-[16.5px] font-bold text-[#111827] leading-[1.28] tracking-[-0.01em] truncate transition-[color,transform] duration-[220ms] ease-out hover:text-[#14532D] hover:-translate-y-[1px] focus-visible:text-[#14532D]';

    if (hasValidUrl && card.bizUrl) {
      if (isExternalUrl) {
        return (
          <a
            href={card.bizUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-business-name
            className={`${baseClasses} cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-xs`}
          >
            {card.bizName}
          </a>
        );
      }
      return (
        <Link
          href={card.bizUrl}
          data-business-name
          className={`${baseClasses} cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-xs`}
        >
          {card.bizName}
        </Link>
      );
    }

    return (
      <span
        data-business-name
        data-business-navigable="false"
        tabIndex={0}
        className={`${baseClasses} cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D] rounded-xs`}
      >
        {card.bizName}
      </span>
    );
  };

  const isReview = card.type === 'review';
  const photoPreviewSlots = [0, 1].map((slotIdx) => ({
    slotIdx,
    image: card.galleryImages?.[slotIdx] ?? null,
  }));

  return (
    <>
      <article
        data-activity-card={card.id}
        data-activity-type={isReview ? 'review' : 'photos'}
        className="activity-card w-full h-[520px] bg-white border border-[#e6e8ec] rounded-[18px] p-5 flex flex-col overflow-hidden shadow-[0_10px_24px_-8px_rgba(16,24,40,0.08),0_2px_6px_-2px_rgba(16,24,40,0.04),inset_0_1px_0_rgba(255,255,255,0.95)]"
      >
        {/* 1. User Activity Header */}
        <div className="flex items-center gap-3 h-[40px] shrink-0">
          {card.userAvatar ? (
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#e2e6ec] bg-[#eef1f5] shrink-0">
              <Image
                src={card.userAvatar}
                alt={card.userName}
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
          ) : (
            <span
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#eef1f5] border border-[#e2e6ec] text-[#374151] font-heading font-semibold text-[13px] shrink-0 select-none"
              aria-hidden="true"
            >
              {getInitials(card.userName)}
            </span>
          )}

          <div className="min-w-0 flex-1">
            <p className="font-body text-[13.5px] leading-[1.3] text-[#374151] truncate">
              <strong className="font-semibold text-[#111827]">
                {card.userName}
              </strong>{' '}
              <span className="text-[#4b5563]">
                {isReview
                  ? 'wrote a review'
                  : `added ${card.photoCount ?? 0} photos`}
              </span>
            </p>
            <time className="block font-body text-[12px] text-[#6b7280] leading-[1.35] mt-0.5">
              {card.time}
            </time>
          </div>
        </div>

        {/* 2A. Review Activity Body */}
        {isReview ? (
          <div className="mt-3.5 flex-1 min-h-0 flex flex-col">
            {/* Prominent Business Photograph (smoothly collapses when expanded to keep fixed card height) */}
            <div
              className={`relative w-full rounded-[12px] overflow-hidden bg-[#eef1f5] shrink-0 transition-all duration-300 ease-in-out ${
                isExpanded
                  ? 'h-0 opacity-0 border-0 mb-0'
                  : 'h-[184px] opacity-100 border border-[#eaecf0] mb-3.5'
              }`}
              aria-hidden={isExpanded}
            >
              {card.heroImage && !heroImageFailed ? (
                <Image
                  src={card.heroImage}
                  alt={`Photo of ${card.bizName}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                  onError={() => setHeroImageFailed(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 text-[#8c95a4]">
                  <ImageIcon className="w-8 h-8" strokeWidth={1.5} aria-hidden="true" />
                  <span className="text-[11px] font-medium">
                    Development placeholder
                  </span>
                </div>
              )}
            </div>

            {/* Business Name & Rating */}
            <div className="shrink-0">
              <h3>{renderBusinessName()}</h3>
              <div className="mt-1.5 flex items-center gap-2">
                <ActivityStars rating={card.rating} size="sm" />
              </div>
            </div>

            {/* Review Content (clamped when collapsed; scrollable inside fixed card height when expanded) */}
            <div className="mt-2.5 flex-1 min-h-0 flex flex-col">
              <div
                id={`review-body-${card.id}`}
                className={`font-body text-[14px] leading-[1.58] text-[#3f4754] ${
                  isExpanded
                    ? 'flex-1 min-h-0 overflow-y-auto pr-1.5 space-y-2.5'
                    : 'line-clamp-4 space-y-1.5'
                }`}
              >
                {card.reviewParagraphs?.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  aria-expanded={isExpanded}
                  aria-controls={`review-body-${card.id}`}
                  data-read-more-button
                  className="font-heading text-[13px] font-semibold text-forest-deep hover:text-forest-deep-hover hover:underline cursor-pointer bg-transparent border-0 p-0 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-deep rounded-xs"
                >
                  {isExpanded ? 'Show less' : 'Read more'}
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* 2B. Photo Activity Body */
          <div className="mt-3.5 flex-1 min-h-0 flex flex-col">
            {/* Light-Grey Business Information Panel */}
            <div className="h-[88px] rounded-[12px] bg-[#f6f7f9] border border-[#edf0f3] px-3.5 py-2.5 flex flex-col justify-center gap-1 shrink-0">
              <h3>{renderBusinessName()}</h3>

              <div className="flex items-center gap-2">
                <ActivityStars rating={card.rating} size="sm" />
                {card.reviewCount !== undefined && (
                  <span className="font-body text-[12.5px] text-[#6b7280] tabular-nums">
                    {card.reviewCount}
                  </span>
                )}
              </div>

              {(card.price || card.categories) && (
                <p className="font-body text-[12px] text-[#6b7280] leading-[1.35] truncate">
                  {card.price && (
                    <>
                      <span aria-label="Price range">{card.price}</span>
                      {card.categories && (
                        <span className="mx-1.5" aria-hidden="true">
                          •
                        </span>
                      )}
                    </>
                  )}
                  {card.categories && <span>{card.categories}</span>}
                </p>
              )}
            </div>

            {/* Two Equally Sized Photo Previews */}
            <div className="mt-3.5 grid grid-cols-2 gap-3 shrink-0">
              {photoPreviewSlots.map(({ slotIdx, image }) => {
                const isLiked = Boolean(photoLikes[slotIdx]);
                const likeCount = isLiked ? 1 : 0;

                return (
                  <div
                    key={slotIdx}
                    className="rounded-[12px] border border-[#eaecf0] bg-white overflow-hidden flex flex-col shadow-[0_2px_6px_-2px_rgba(16,24,40,0.04)]"
                  >
                    <button
                      type="button"
                      onClick={() => openGalleryAt(slotIdx)}
                      aria-label={
                        image
                          ? `Open gallery at ${image.alt}`
                          : `Open photo gallery for ${card.bizName}`
                      }
                      className="relative w-full h-[162px] bg-[#eef1f5] overflow-hidden block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-forest-deep group"
                    >
                      {image && !failedGallerySlots[slotIdx] ? (
                        <Image
                          src={image.url}
                          alt={image.alt}
                          fill
                          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 16vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          onError={() =>
                            setFailedGallerySlots((prev) => ({
                              ...prev,
                              [slotIdx]: true,
                            }))
                          }
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 px-2 text-center text-[#8c95a4]">
                          <ImageIcon
                            className="w-7 h-7"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span className="text-[11px] font-medium leading-tight">
                            Dev placeholder
                          </span>
                        </div>
                      )}
                    </button>

                    {/* Like Count Control Below Photo (initialized to 0) */}
                    <div className="h-[36px] px-2.5 bg-white border-t border-[#f0f2f5] flex items-center">
                      <button
                        type="button"
                        onClick={() => handleTogglePhotoLike(slotIdx)}
                        aria-label={`Like photo ${slotIdx + 1} (${likeCount})`}
                        aria-pressed={isLiked}
                        data-photo-like-count={likeCount}
                        className={`inline-flex items-center gap-1.5 px-1.5 py-1 rounded-[6px] border text-[12px] transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-deep ${
                          isLiked
                            ? 'border-forest-deep bg-white text-forest-deep font-semibold'
                            : 'border-transparent text-[#5c6470] font-medium hover:border-forest-deep hover:bg-white hover:text-forest-deep'
                        }`}
                      >
                        <ThumbsUp
                          className="w-[14px] h-[14px] shrink-0"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                        <span className="tabular-nums leading-none">
                          {likeCount}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Show All Photos Link */}
            <div className="mt-3.5 shrink-0">
              <button
                type="button"
                onClick={() => openGalleryAt(0)}
                data-show-all-photos
                className="font-heading text-[13px] font-semibold text-forest-deep hover:text-forest-deep-hover hover:underline cursor-pointer bg-transparent border-0 p-0 text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-deep rounded-xs"
              >
                Show all {card.photoCount ?? card.galleryImages?.length ?? 0}{' '}
                photos
              </button>
            </div>
          </div>
        )}

        {/* 3. Consistent 4-Reaction Footer (all counts initialized to 0) */}
        <ActivityReactionBar
          businessName={card.bizName}
          selectedReaction={selectedReaction}
          onToggleReaction={handleToggleReaction}
        />
      </article>

      {!isReview && (
        <ActivityGalleryModal
          key={`${card.id}-${galleryStartIndex}-${galleryOpen ? 'open' : 'closed'}`}
          card={card}
          initialIndex={galleryStartIndex}
          isOpen={galleryOpen}
          onClose={() => setGalleryOpen(false)}
        />
      )}
    </>
  );
};
