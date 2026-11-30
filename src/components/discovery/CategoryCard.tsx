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
        className="group flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-200 hover:border-[#D32323] shadow-xs hover:shadow-md transition-all text-slate-800"
      >
        <div className="w-10 h-10 rounded-lg bg-red-50 text-[#D32323] group-hover:bg-[#D32323] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
          <IconComponent className="w-5 h-5" />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="text-xs font-semibold text-slate-900 group-hover:text-[#D32323] truncate transition-colors">
            {category.name}
          </h4>
          <p className="text-[11px] text-slate-500">{category.count} listings</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/search?category=${encodeURIComponent(category.name)}`}
      className="group relative flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:border-[#D32323] hover:shadow-xl transition-all duration-300 text-slate-900"
    >
      {/* Category Image Header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

        {/* Floating Icon badge */}
        <div className="absolute bottom-3 left-4 w-10 h-10 rounded-xl bg-white text-[#D32323] shadow-md flex items-center justify-center group-hover:bg-[#D32323] group-hover:text-white transition-colors">
          <IconComponent className="w-5 h-5" />
        </div>

        <span className="absolute top-3 right-3 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-black/75 text-white border border-white/20 shadow-sm">
          {category.count} listings
        </span>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col justify-between flex-1">
        <div>
          <h3 className="text-base font-bold text-slate-900 group-hover:text-[#D32323] transition-colors leading-snug">
            {category.name}
          </h3>
          <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
            {category.description}
          </p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span className="truncate max-w-[170px] text-[11px]">
            {category.popularLocalities.slice(0, 2).join(', ')}
          </span>
          <span className="inline-flex items-center text-[#D32323] font-bold text-xs group-hover:translate-x-0.5 transition-transform shrink-0">
            Explore
            <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
};
