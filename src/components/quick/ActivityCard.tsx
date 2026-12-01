'use client';

import React, { useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { ActivityCardItem } from '@/data/quickDiscountData';
import {
  ReviewReactionType,
  subscribeReactionStore,
  getReactionSnapshot,
  getReactionServerSnapshot,
  toggleCardReaction,
  togglePhotoLike,
} from '@/utils/reactionStore';

interface ActivityCardProps {
  card: ActivityCardItem;
}

function getInitials(name: string): string {
  const parts = name
    .replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.)\s+/i, '')
    .trim()
    .split(/\s+/);
  return parts
    .map((p) => p[0] || '')
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

const REACTION_OPTIONS: {
  type: ReviewReactionType;
  label: string;
}[] = [
  { type: 'helpful', label: 'Idea' },
  { type: 'thanks', label: 'Like' },
  { type: 'love', label: 'Heart' },
  { type: 'wow', label: 'Wow' },
];

export const ActivityCard: React.FC<ActivityCardProps> = ({ card }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const store = useSyncExternalStore(
    subscribeReactionStore,
    getReactionSnapshot,
    getReactionServerSnapshot
  );

  // Single-selection reaction state for this card (independent per card)
  const selectedReaction: ReviewReactionType | null = store.cardReactions[card.id] ?? null;

  const renderReactionIcon = (type: ReviewReactionType, isActive: boolean) => {
    const commonProps = {
      className: `w-[20px] h-[20px] shrink-0 transition-colors ${
        isActive ? 'fill-[#4cc8b2]/20' : 'fill-none'
      }`,
      viewBox: '0 0 24 24',
      stroke: 'currentColor',
      strokeWidth: 1.8,
      strokeLinecap: 'round' as const,
      strokeLinejoin: 'round' as const,
      'aria-hidden': true,
    };

    switch (type) {
      case 'helpful':
        return (
          <svg {...commonProps}>
            <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
          </svg>
        );
      case 'thanks':
        return (
          <svg {...commonProps}>
            <path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" />
          </svg>
        );
      case 'love':
        return (
          <svg {...commonProps}>
            <path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20z" />
          </svg>
        );
      case 'wow':
        return (
          <svg {...commonProps}>
            <circle cx="12" cy="12" r="9" />
            <circle cx="9" cy="10" r=".8" />
            <circle cx="15" cy="10" r=".8" />
            <ellipse cx="12" cy="15.5" rx="2" ry="2.5" />
          </svg>
        );
    }
  };

  // Render amber stars matching reference screenshot
  const renderStars = (rating: number, size: 'normal' | 'sm' = 'normal') => {
    return (
      <div
        className="inline-flex gap-[3px]"
        role="img"
        aria-label={`${rating} out of 5 stars`}
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            aria-hidden="true"
            className={`rounded-[4px] text-white flex items-center justify-center leading-none select-none ${
              size === 'sm' ? 'w-[15px] h-[15px] text-[9px]' : 'w-[18px] h-[18px] text-[11px]'
            } ${star <= rating ? 'bg-[#f5a524]' : 'bg-[#2c3935]'}`}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <article className="bg-[#172120] border border-[#27332f] rounded-[10px] p-4 flex flex-col gap-[14px] transition-colors duration-200 hover:border-[#344640]">
      {/* 1. User Header */}
      <div className="flex items-center gap-3">
        <span
          className="inline-flex items-center justify-center w-10 h-10 rounded-full text-white font-heading font-semibold text-[14px] shrink-0 select-none"
          style={{ backgroundColor: card.avatarBg || '#0b6e5f' }}
          aria-hidden="true"
        >
          {getInitials(card.userName)}
        </span>

        <div className="min-w-0">
          <p className="font-body text-[14px] leading-[1.3] text-[#e8efed] truncate">
            <strong className="font-semibold text-white">{card.userName}</strong>{' '}
            <span className="text-[#e8efed]/90">
              {card.type === 'review' ? 'wrote a review' : `added ${card.photoCount || 0} photos`}
            </span>
          </p>
          <time className="font-body text-[12px] text-[#9fb0ab] mt-0.5 block leading-[1.3]">
            {card.time}
          </time>
        </div>
      </div>

      {/* 2. Review Card Layout */}
      {card.type === 'review' && (
        <>
          {/* Full-bleed Review Hero Image */}
          {card.heroImage && (
            <div className="-mx-4 h-[170px] overflow-hidden relative bg-[#131b1a]">
              <Image
                src={card.heroImage}
                alt={`Photo of ${card.bizName}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
          )}

          {/* Review Body */}
          <div className="flex flex-col gap-2">
            <h3 className="font-heading text-[16px] font-bold text-[#e8efed] leading-[1.3]">
              {card.bizName}
            </h3>

            <div className="flex items-center gap-2">
              {renderStars(card.rating, 'sm')}
            </div>

            <div>
              <div
                id={`review-text-${card.id}`}
                className={`font-body text-[14px] text-[#e8efed] leading-[1.55] space-y-2.5 ${
                  !isExpanded ? 'line-clamp-4' : ''
                }`}
              >
                {card.reviewParagraphs?.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                aria-expanded={isExpanded}
                aria-controls={`review-text-${card.id}`}
                className="mt-1.5 font-heading text-[14px] font-semibold text-[#4cc8b2] hover:underline cursor-pointer bg-transparent border-0 p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4cc8b2] rounded-xs"
              >
                {isExpanded ? 'Show less' : 'Read more'}
              </button>
            </div>
          </div>

          {/* Single-Selection Reaction Footer (all default to 0, max 1 active per card) */}
          <div
            className="border-t border-[#27332f] pt-3 mt-auto flex items-center justify-between"
            role="group"
            aria-label={`Reactions for ${card.bizName}`}
          >
            {REACTION_OPTIONS.map(({ type, label }) => {
              const isActive = selectedReaction === type;
              const baseCount = card.reactions?.[type] ?? 0;
              const count = baseCount + (isActive ? 1 : 0);

              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => toggleCardReaction(card.id, type)}
                  aria-label={label}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-[5px] px-2 py-1.5 rounded-[6px] font-heading text-[13px] font-semibold cursor-pointer transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4cc8b2] ${
                    isActive
                      ? 'text-[#4cc8b2] bg-[#4cc8b2]/15'
                      : 'text-[#9fb0ab] hover:bg-[#131b1a] hover:text-[#e8efed]'
                  }`}
                >
                  {renderReactionIcon(type, isActive)}
                  <span>{count}</span>
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* 3. Photo Upload & Minimal Card Layout */}
      {card.type !== 'review' && (
        <>
          {/* Inner Bordered Business Listing Box */}
          <div className="border border-[#27332f] rounded-[8px] p-3 flex flex-col gap-1.5">
            <h3 className="font-heading text-[16px] font-bold text-[#e8efed] leading-[1.3]">
              {card.bizName}
            </h3>

            <div className="flex items-center gap-2">
              {renderStars(card.rating, 'normal')}
              {card.reviewCount !== undefined && (
                <span className="font-body text-[13px] text-[#9fb0ab]">
                  {card.reviewCount} reviews
                </span>
              )}
            </div>

            {card.categories && (
              <div className="flex items-center flex-wrap gap-1.5 font-body text-[13px] text-[#9fb0ab] leading-[1.4]">
                {card.price && (
                  <>
                    <span aria-label="Price range">{card.price}</span>
                    <span>•</span>
                  </>
                )}
                <span>{card.categories}</span>
              </div>
            )}
          </div>

          {/* 2-Photo Gallery Grid */}
          {card.galleryImages && card.galleryImages.length > 0 && (
            <div className="grid grid-cols-2 gap-[10px]">
              {card.galleryImages.map((img, idx) => {
                const isLiked = !!store.photoLikes[`${card.id}:${idx}`];
                const likeCount = (img.initialLikes || 0) + (isLiked ? 1 : 0);

                return (
                  <div
                    key={idx}
                    className="border border-[#27332f] rounded-[8px] overflow-hidden flex flex-col bg-[#172120]"
                  >
                    <div className="block aspect-square overflow-hidden relative bg-[#131b1a]">
                      <Image
                        src={img.url}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 960px) 25vw, 16vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="px-2 py-1.5 bg-[#172120] flex items-center justify-start">
                      <button
                        type="button"
                        onClick={() => togglePhotoLike(card.id, idx)}
                        aria-label="Like photo"
                        aria-pressed={isLiked}
                        className={`inline-flex items-center gap-[5px] px-1.5 py-1 rounded-[6px] font-heading text-[13px] font-semibold cursor-pointer transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4cc8b2] ${
                          isLiked
                            ? 'text-[#4cc8b2] bg-[#4cc8b2]/15'
                            : 'text-[#9fb0ab] hover:bg-[#131b1a] hover:text-[#e8efed]'
                        }`}
                      >
                        <svg
                          className={`w-[20px] h-[20px] shrink-0 ${
                            isLiked ? 'fill-[#4cc8b2]/20' : 'fill-none'
                          }`}
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M7 11v9H4v-9zM7 11l4-8a2 2 0 0 1 2 2v4h6a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 17.8 20H7" />
                        </svg>
                        <span>{likeCount}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Footer: Show all X photos (stays on Welcome Page, no popup/modal) */}
          <div className="border-t border-[#27332f] pt-3 mt-auto">
            <button
              type="button"
              onClick={(e) => e.preventDefault()}
              className="font-heading text-[14px] font-semibold text-[#4cc8b2] hover:underline cursor-pointer bg-transparent border-0 p-0 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4cc8b2] rounded-xs"
            >
              Show all {card.photoCount || 0} photos
            </button>
          </div>
        </>
      )}
    </article>
  );
};
