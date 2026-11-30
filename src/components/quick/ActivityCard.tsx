'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ActivityCardItem } from '@/data/quickDiscountData';

interface ActivityCardProps {
  card: ActivityCardItem;
  onShowAllPhotos?: (bizName: string, count: number) => void;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({ card, onShowAllPhotos }) => {
  // Review Read more / Show less toggle
  const [isExpanded, setIsExpanded] = useState(false);

  // Reaction button states & counts
  const [reactions, setReactions] = useState(
    card.reactions || { helpful: 0, thanks: 0, love: 0, wow: 0 }
  );
  const [activeReactions, setActiveReactions] = useState<Record<string, boolean>>({});

  // Gallery like button states & counts
  const [galleryLikes, setGalleryLikes] = useState<number[]>(
    card.galleryImages ? card.galleryImages.map((g) => g.initialLikes) : []
  );
  const [activeGalleryLikes, setActiveGalleryLikes] = useState<boolean[]>(
    card.galleryImages ? card.galleryImages.map(() => false) : []
  );

  const toggleReaction = (type: 'helpful' | 'thanks' | 'love' | 'wow') => {
    const isCurrentlyActive = !!activeReactions[type];
    setActiveReactions((prev) => ({ ...prev, [type]: !isCurrentlyActive }));
    setReactions((prev) => ({
      ...prev,
      [type]: isCurrentlyActive ? prev[type] - 1 : prev[type] + 1,
    }));
  };

  const toggleGalleryLike = (index: number) => {
    const isCurrentlyActive = !!activeGalleryLikes[index];
    const newActive = [...activeGalleryLikes];
    newActive[index] = !isCurrentlyActive;
    setActiveGalleryLikes(newActive);

    const newLikes = [...galleryLikes];
    newLikes[index] = isCurrentlyActive ? newLikes[index] - 1 : newLikes[index] + 1;
    setGalleryLikes(newLikes);
  };

  // Render Stars
  const renderStars = (rating: number, size: 'normal' | 'sm' = 'normal') => {
    const colorClass = rating >= 5 ? 'bg-[#e60023]' : rating >= 4 ? 'bg-[#ff523d]' : 'bg-[#ff8a1f]';
    return (
      <div
        className="inline-flex gap-[3px]"
        role="img"
        aria-label={`${rating} out of 5 stars`}
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`rounded-[4px] text-white flex items-center justify-center font-bold leading-none select-none ${
              size === 'sm' ? 'w-4 h-4 text-[10px]' : 'w-5 h-5 text-[12px]'
            } ${star <= rating ? colorClass : 'bg-[#e2e2e6]'}`}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <article className="bg-white border border-[#ebebeb] rounded-[6px] p-4 flex flex-col gap-3.5 shadow-xs hover:shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition-shadow duration-200">
      {/* 1. Customer User Header */}
      <div className="flex items-center gap-3">
        {card.userAvatar ? (
          <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-slate-100">
            <Image
              src={card.userAvatar}
              alt={card.userName}
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
        ) : (
          <div
            className="w-10 h-10 rounded-full text-white font-heading font-semibold text-sm flex items-center justify-center shrink-0"
            style={{ backgroundColor: card.avatarBg || '#0b6e5f' }}
          >
            {card.userName.slice(0, 2)}
          </div>
        )}

        <div>
          <p className="text-sm text-[#222222] leading-tight font-body">
            <strong className="font-semibold">{card.userName}</strong>{' '}
            {card.type === 'review' ? 'wrote a review' : `added ${card.photoCount || 0} photos`}
          </p>
          <time className="text-xs text-[#6e6368] font-body mt-0.5 block">{card.time}</time>
        </div>
      </div>

      {/* 2. Review Card Layout */}
      {card.type === 'review' && (
        <>
          {/* Review Hero Photo */}
          {card.heroImage && (
            <Link
              href={card.bizUrl}
              className="block -mx-4 h-[170px] overflow-hidden relative group/img cursor-pointer"
            >
              <Image
                src={card.heroImage}
                alt={`Photo of ${card.bizName}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                className="object-cover group-hover/img:scale-105 transition-transform duration-500"
              />
            </Link>
          )}

          {/* Review Body */}
          <div className="flex flex-col gap-2">
            <Link
              href={card.bizUrl}
              className="font-heading text-base font-bold text-[#222222] hover:underline transition-colors"
            >
              {card.bizName}
            </Link>

            <div className="flex items-center gap-2">
              {renderStars(card.rating, 'sm')}
            </div>

            <div>
              <div
                id={`review-text-${card.id}`}
                className={`text-sm text-[#222222] leading-[1.55] font-body space-y-2.5 transition-all duration-200 ${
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
                className="mt-1 text-sm font-semibold text-[#027a97] hover:underline cursor-pointer bg-transparent border-0 p-0 font-body"
              >
                {isExpanded ? 'Show less' : 'Read more'}
              </button>
            </div>
          </div>

          {/* Card Footer: 4 Reaction Buttons */}
          <div className="border-t border-[#ebebeb] pt-3 mt-auto flex items-center justify-between">
            {/* Helpful */}
            <button
              type="button"
              onClick={() => toggleReaction('helpful')}
              aria-label="Helpful"
              aria-pressed={!!activeReactions.helpful}
              className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-semibold font-body cursor-pointer transition-colors ${
                activeReactions.helpful
                  ? 'text-[#e60023] bg-red-50'
                  : 'text-[#6e6368] hover:bg-slate-100 hover:text-[#222222]'
              }`}
            >
              <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.489 8.323a.75.75 0 0 1-.74-.877 5.052 5.052 0 0 1 3.93-4.03.75.75 0 0 1 .286 1.474A3.52 3.52 0 0 0 8.227 7.7a.75.75 0 0 1-.738.623Z" />
                <path d="M16.993 14.94a7.898 7.898 0 0 0 .032-12.225 7.952 7.952 0 0 0-6.606-1.648A7.902 7.902 0 0 0 7.006 14.94a1.148 1.148 0 0 1 .428.891v1.384a.731.731 0 0 0 0 1.434v.315a2.653 2.653 0 0 0 2.373 2.63 2.414 2.414 0 0 0 4.386 0 2.653 2.653 0 0 0 2.374-2.63v-.315a.731.731 0 0 0 0-1.434V15.83a1.145 1.145 0 0 1 .426-.89Zm-11.3-7.269a6.352 6.352 0 0 1 6.29-5.255 6.399 6.399 0 0 1 4.061 11.363 2.65 2.65 0 0 0-.746.987H8.702a2.655 2.655 0 0 0-.747-.988A6.376 6.376 0 0 1 5.694 7.67Zm3.24 8.595h6.133v.916H8.934v-.916Zm4.975 3.857h-3.816a1.16 1.16 0 0 1-1.158-1.159v-.282h6.132v.282a1.16 1.16 0 0 1-1.158 1.159Z" />
              </svg>
              <span>{reactions.helpful}</span>
            </button>

            {/* Thanks */}
            <button
              type="button"
              onClick={() => toggleReaction('thanks')}
              aria-label="Thanks"
              aria-pressed={!!activeReactions.thanks}
              className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-semibold font-body cursor-pointer transition-colors ${
                activeReactions.thanks
                  ? 'text-[#e60023] bg-red-50'
                  : 'text-[#6e6368] hover:bg-slate-100 hover:text-[#222222]'
              }`}
            >
              <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22.442 10.185a2.366 2.366 0 0 0-3.07-.611l-.464.206.943-3.98a2.294 2.294 0 0 0-2.597-2.853A2.295 2.295 0 0 0 15.19.916a2.354 2.354 0 0 0-2.394 1.575 2.317 2.317 0 0 0-1.113-.415A2.358 2.358 0 0 0 9.228 3.85l-.737 2.76h-.014a2.296 2.296 0 0 0-1.999 2.097 2.132 2.132 0 0 0-.597-.006 2.296 2.296 0 0 0-1.908 2.94l1.195 3.968-.654-.233a2.425 2.425 0 0 0-2.992.73 2.294 2.294 0 0 0 .645 3.184s1.686 1.099 3.53 2.276a9.702 9.702 0 0 0 5.23 1.53 5.65 5.65 0 0 0 5.657-5.88 26.192 26.192 0 0 0 5.4-3.896 2.314 2.314 0 0 0 .458-3.135Z" />
              </svg>
              <span>{reactions.thanks}</span>
            </button>

            {/* Love this */}
            <button
              type="button"
              onClick={() => toggleReaction('love')}
              aria-label="Love this"
              aria-pressed={!!activeReactions.love}
              className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-semibold font-body cursor-pointer transition-colors ${
                activeReactions.love
                  ? 'text-[#e60023] bg-red-50'
                  : 'text-[#6e6368] hover:bg-slate-100 hover:text-[#222222]'
              }`}
            >
              <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="m22.405 15.316-1.76-.725a5.182 5.182 0 0 1-.791-.423 10.626 10.626 0 0 0 2.481-6.403c0-3.48-2.366-6.006-5.627-6.006-2.242 0-3.976 1.634-4.856 2.677-.879-1.043-2.613-2.677-4.856-2.677-3.26 0-5.627 2.526-5.627 6.006 0 7.212 9.66 12.689 10.071 12.918a.748.748 0 0 0 .366.095 11.195 11.195 0 0 0 2.575-1.513c.229.317.421.658.574 1.017l.725 1.76a.75.75 0 0 0 1.386 0l.725-1.76a5.286 5.286 0 0 1 2.854-2.854l1.76-.725a.75.75 0 0 0 0-1.387Z" />
              </svg>
              <span>{reactions.love}</span>
            </button>

            {/* Wow */}
            <button
              type="button"
              onClick={() => toggleReaction('wow')}
              aria-label="Wow"
              aria-pressed={!!activeReactions.wow}
              className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-semibold font-body cursor-pointer transition-colors ${
                activeReactions.wow
                  ? 'text-[#e60023] bg-red-50'
                  : 'text-[#6e6368] hover:bg-slate-100 hover:text-[#222222]'
              }`}
            >
              <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <circle cx="9" cy="10" r=".8" />
                <circle cx="15" cy="10" r=".8" />
                <ellipse cx="12" cy="15.5" rx="2" ry="2.5" />
              </svg>
              <span>{reactions.wow}</span>
            </button>
          </div>
        </>
      )}

      {/* 3. Photo Upload Card & Minimal Card Layout */}
      {card.type !== 'review' && (
        <>
          {/* Business Information Box */}
          <div className="border border-[#ebebeb] rounded-[6px] p-3 flex flex-col gap-1.5">
            <Link
              href={card.bizUrl}
              className="font-heading text-base font-bold text-[#222222] hover:underline transition-colors"
            >
              {card.bizName}
            </Link>

            <div className="flex items-center gap-2">
              {renderStars(card.rating)}
              {card.reviewCount && (
                <span className="text-xs text-[#6e6368] font-body">{card.reviewCount}</span>
              )}
            </div>

            {card.categories && (
              <div className="flex items-center flex-wrap gap-1.5 text-xs text-[#6e6368] font-body">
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

          {/* 2-Photo Gallery Grid (if photos present) */}
          {card.galleryImages && card.galleryImages.length > 0 && (
            <div className="grid grid-cols-2 gap-2.5">
              {card.galleryImages.map((img, idx) => (
                <div
                  key={idx}
                  className="border border-[#ebebeb] rounded-[6px] overflow-hidden flex flex-col"
                >
                  <Link
                    href={card.bizUrl}
                    className="block aspect-square overflow-hidden relative group/tile"
                  >
                    <Image
                      src={img.url}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 960px) 25vw, 16vw"
                      className="object-cover group-hover/tile:scale-105 transition-transform duration-300"
                    />
                  </Link>
                  <div className="p-2 bg-white flex items-center justify-start">
                    <button
                      type="button"
                      onClick={() => toggleGalleryLike(idx)}
                      aria-label="Like photo"
                      aria-pressed={!!activeGalleryLikes[idx]}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold font-body cursor-pointer transition-colors ${
                        activeGalleryLikes[idx] ? 'text-[#e60023]' : 'text-[#6e6368] hover:text-[#222222]'
                      }`}
                    >
                      <svg
                        className="w-4 h-4 fill-current shrink-0"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M22.35 9.13A3 3 0 0 0 20 8h-3V4.28A3.28 3.28 0 0 0 13.72 1a2 2 0 0 0-1.9 1.37L9.28 10H2a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h13.25c.21 0 5.11-.08 6.7-7.12l1-4.21a3 3 0 0 0-.6-2.54ZM3 12h6v9H3v-9Zm18-.77-1 4.2C18.78 20.85 15.38 21 15.25 21H11v-9.84L13.72 3c.707 0 1.28.573 1.28 1.28V9a1 1 0 0 0 1 1h4a1 1 0 0 1 .78.38 1 1 0 0 1 .22.85Z" />
                      </svg>
                      <span>{galleryLikes[idx]}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Footer: Show All Photos Button */}
          <div className="border-t border-[#ebebeb] pt-3 mt-auto">
            <button
              type="button"
              onClick={() => onShowAllPhotos?.(card.bizName, card.photoCount || 0)}
              className="text-sm font-semibold text-[#027a97] hover:underline cursor-pointer bg-transparent border-0 p-0 font-body text-left"
            >
              Show all {card.photoCount || 0} photos
            </button>
          </div>
        </>
      )}
    </article>
  );
};
