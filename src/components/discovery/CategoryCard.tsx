import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  UtensilsCrossed,
  Stethoscope,
  Sparkles,
  Home,
  Car,
  GraduationCap,
  ShoppingBag,
  Briefcase,
  ChevronRight,
  LucideIcon,
} from 'lucide-react';
import { Category } from '@/types';

const iconMap: Record<string, LucideIcon> = {
  UtensilsCrossed,
  Stethoscope,
  Sparkles,
  Home,
  Car,
  GraduationCap,
  ShoppingBag,
  Briefcase,
};

interface CategoryCardProps {
  category: Category;
  compact?: boolean;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, compact = false }) => {
  const IconComponent = iconMap[category.iconName] || Briefcase;

  if (compact) {
    return (
      <Link
        href={`/search?category=${encodeURIComponent(category.name)}`}
        className="group flex items-center gap-3 p-3 bg-[#0F172A]/70 backdrop-blur-md rounded-2xl border border-white/10 hover:border-blue-500/40 shadow-md hover:shadow-xl transition-all text-white"
      >
        <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors flex items-center justify-center shrink-0 border border-blue-500/20">
          <IconComponent className="w-5 h-5" />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="text-xs font-semibold text-white group-hover:text-blue-400 truncate transition-colors">
            {category.name}
          </h4>
          <p className="text-[11px] text-slate-400">{category.count} listings</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/search?category=${encodeURIComponent(category.name)}`}
      className="group relative flex flex-col bg-[#0F172A]/80 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden shadow-xl hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 text-white"
    >
      {/* Category Image Header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-800">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/40 to-transparent" />

        {/* Floating Icon badge */}
        <div className="absolute bottom-3 left-4 w-10 h-10 rounded-xl bg-[#0B132B]/90 border border-white/15 backdrop-blur-md text-blue-400 shadow-md flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
          <IconComponent className="w-5 h-5" />
        </div>

        <span className="absolute top-3 right-3 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#0B132B]/85 text-slate-200 border border-white/15 shadow-sm backdrop-blur-md">
          {category.count} listings
        </span>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col justify-between flex-1">
        <div>
          <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors leading-snug">
            {category.name}
          </h3>
          <p className="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
            {category.description}
          </p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
          <span className="truncate max-w-[170px] text-[11px]">
            {category.popularLocalities.slice(0, 2).join(', ')}
          </span>
          <span className="inline-flex items-center text-blue-400 font-semibold text-xs group-hover:translate-x-0.5 transition-transform shrink-0">
            Explore
            <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
};
