'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Clock, ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import { Business } from '@/types';
import { RatingStars } from '@/components/common/RatingStars';
import { PriceIndicator } from '@/components/common/PriceIndicator';

interface BusinessCardProps {
  business: Business;
  layout?: 'grid' | 'list';
  featuredHighlight?: boolean;
}

export const BusinessCard: React.FC<BusinessCardProps> = ({
  business,
  layout = 'grid',
  featuredHighlight = false,
}) => {
  const isList = layout === 'list';
  const [imgSrc, setImgSrc] = useState(business.primaryImage);

  return (
    <article
      className={`group bg-[#0F172A]/80 backdrop-blur-xl border rounded-3xl transition-all duration-300 overflow-hidden text-white ${
        featuredHighlight
          ? 'border-blue-500/40 shadow-xl shadow-blue-500/5 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-500/15'
          : 'border-white/10 shadow-lg hover:border-white/25 hover:shadow-xl'
      } ${isList ? 'flex flex-col sm:flex-row' : 'flex flex-col'}`}
    >
      {/* Card Image Header */}
      <div
        className={`relative overflow-hidden bg-slate-800 ${
          isList
            ? 'w-full sm:w-64 md:w-72 lg:w-80 h-56 sm:h-auto min-h-[220px] shrink-0'
            : 'w-full aspect-[16/10] shrink-0'
        }`}
      >
        <Image
          src={imgSrc}
          alt={business.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 380px, 420px"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          onError={() => {
            setImgSrc('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80');
          }}
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none gap-2">
          <span className="bg-[#0B132B]/85 backdrop-blur-md text-[11px] font-semibold text-white px-2.5 py-1 rounded-full border border-white/15 truncate max-w-[170px] shadow-sm">
            {business.subcategory}
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            {business.verificationStatus === 'verified' && (
              <span className="bg-[#249C91] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-md flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                <span>Verified</span>
              </span>
            )}
            {business.isNew && (
              <span className="bg-blue-600 text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full shadow-md">
                New
              </span>
            )}
          </div>
        </div>

        {/* Deal Badge (if active) */}
        {business.deal && (
          <div className="absolute top-11 left-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-md flex items-center gap-1">
            <Tag className="w-3 h-3" />
            <span>{business.deal.discount}</span>
          </div>
        )}

        {/* Bottom Distance Pill */}
        <div className="absolute bottom-3 left-3 bg-[#0B132B]/85 backdrop-blur-md text-slate-200 text-[11px] px-2.5 py-0.5 rounded-md flex items-center gap-1 font-medium border border-white/10">
          <MapPin className="w-3 h-3 text-teal-400" />
          <span>{business.distanceKm} km away</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          {/* Header Row: Category & Price */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-bold text-[#249C91] uppercase tracking-wider text-[11px]">
                {business.category}
              </span>
              <span className="text-slate-600">•</span>
              <PriceIndicator price={business.priceRange} />
            </div>

            {business.establishedYear && (
              <span className="text-[11px] text-slate-400 font-medium">
                Est. {business.establishedYear}
              </span>
            )}
          </div>

          {/* Business Name */}
          <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-blue-400 transition-colors leading-snug">
            <Link href={`/business/${business.slug}`} className="focus:outline-none focus:underline">
              {business.name}
            </Link>
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2 text-xs">
            <RatingStars
              rating={business.rating}
              showScore={true}
              reviewCount={business.reviewCount}
              size="sm"
            />
          </div>

          {/* Description */}
          <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
            {business.description || business.tagline}
          </p>

          {/* Deal Highlight Box if present */}
          {business.deal && (
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs flex items-start gap-2">
              <Tag className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <span className="font-bold">{business.deal.title}</span>
                {business.deal.validUntil && (
                  <span className="text-[10px] text-amber-400/80 block mt-0.5">{business.deal.validUntil}</span>
                )}
              </div>
            </div>
          )}

          {/* Locality & Address */}
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span className="font-semibold text-slate-200">{business.locality}</span>
            <span className="text-slate-500 truncate">— {business.address}</span>
          </div>
        </div>

        {/* Footer: Opening Status & Action */}
        <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-xs">
            <Clock className={`w-3.5 h-3.5 ${business.isOpenNow ? 'text-[#249C91]' : 'text-slate-500'}`} />
            <span className={`font-semibold ${business.isOpenNow ? 'text-[#249C91]' : 'text-slate-400'}`}>
              {business.isOpenNow ? 'Open Now' : 'Closed'}
            </span>
            <span className="text-slate-500 text-[11px] hidden sm:inline">
              • Closes {business.hours[0]?.close || 'Evening'}
            </span>
          </div>

          <Link
            href={`/business/${business.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-white/10 hover:bg-blue-600 px-3.5 py-2 rounded-xl transition-all border border-white/15 hover:border-blue-500 shadow-sm"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
};
