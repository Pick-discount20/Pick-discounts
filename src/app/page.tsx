'use client';

import React from 'react';
import Link from 'next/link';
import {
  Compass,
  ShieldCheck,
  Tag,
  ArrowRight,
  Sparkles,
  Award,
  CheckCircle2,
  Clock,
  Store,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { DemoDisclaimer } from '@/components/layout/DemoDisclaimer';
import { HeroSection } from '@/components/home/HeroSection';
import { CategoryCard } from '@/components/discovery/CategoryCard';
import { BusinessCard } from '@/components/discovery/BusinessCard';
import { DEMO_CATEGORIES, DEMO_BUSINESSES } from '@/data/mockData';

export default function HomePage() {
  // 1. Featured Businesses
  const featuredBusinesses = DEMO_BUSINESSES.filter((b) => b.featured).slice(0, 3);

  // 2. Verified Local Businesses (strictly verified premises)
  const verifiedBusinesses = DEMO_BUSINESSES.filter(
    (b) => b.verificationStatus === 'verified' && !b.featured
  ).slice(0, 3);

  // 3. Exclusive Deals (businesses with active special promotions)
  const dealBusinesses = DEMO_BUSINESSES.filter((b) => Boolean(b.deal)).slice(0, 3);

  // 4. Recently Added Businesses
  const recentBusinesses = DEMO_BUSINESSES.filter((b) => b.isNew || b.establishedYear >= 2019).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-[#0B132B] text-slate-100 antialiased selection:bg-blue-600 selection:text-white">
      <DemoDisclaimer />

      {/* =========================================================================
          SECTION 2: HEADER / NAVIGATION BAR (HouseHunt Translucent Header)
          ========================================================================= */}
      <Navbar />

      <main className="flex-1">
        {/* =========================================================================
            SECTION 3 & 4: HERO SECTION WITH FLOATING CARDS & PROMINENT SEARCH PANEL
            ========================================================================= */}
        <HeroSection />

        {/* =========================================================================
            HOMEPAGE SECTION 1: POPULAR BUSINESS CATEGORIES
            ========================================================================= */}
        <section id="categories" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>POPULAR SPECIALTIES</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                Popular Business{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                  Categories
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-xl leading-relaxed">
                Browse verified local establishments grouped by service expertise and trade credentials.
              </p>
            </div>

            <Link
              href="/search"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors self-start sm:self-auto shrink-0 group"
            >
              <span>View all categories</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DEMO_CATEGORIES.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>

        {/* =========================================================================
            HOMEPAGE SECTION 2: FEATURED BUSINESSES
            ========================================================================= */}
        <section className="py-16 sm:py-24 bg-[#070B19]/70 border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-12 gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2">
                  <Award className="w-3.5 h-3.5" />
                  <span>CURATED EXCELLENCE</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                  Featured{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
                    Businesses
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-xl leading-relaxed">
                  Top-rated customer favourites renowned for exceptional workmanship and confirmed local presence.
                </p>
              </div>

              <Link
                href="/search"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/15 text-white transition-all border border-white/15 w-fit shrink-0"
              >
                <span>Explore All Featured</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredBusinesses.map((biz) => (
                <BusinessCard key={biz.id} business={biz} layout="grid" featuredHighlight={true} />
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            HOMEPAGE SECTION 3: VERIFIED LOCAL BUSINESSES
            ========================================================================= */}
        <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#249C91]/15 border border-[#249C91]/30 text-[#249C91] text-xs font-bold uppercase tracking-wider mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>100% AUDITED PREMISES</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                Verified Local{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-emerald-400">
                  Businesses
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-xl leading-relaxed">
                Establishments with physically inspected storefronts, validated trade registrations, and confirmed phone numbers.
              </p>
            </div>

            <Link
              href="/search"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-400 hover:text-teal-300 transition-colors self-start sm:self-auto shrink-0 group"
            >
              <span>See verified directory</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {verifiedBusinesses.map((biz) => (
              <BusinessCard key={biz.id} business={biz} layout="grid" />
            ))}
          </div>
        </section>

        {/* =========================================================================
            HOMEPAGE SECTION 4: EXCLUSIVE DEALS
            ========================================================================= */}
        <section className="py-16 sm:py-24 bg-[#070B19]/70 border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-12 gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
                  <Tag className="w-3.5 h-3.5" />
                  <span>COMMUNITY SAVINGS</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                  Exclusive{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400">
                    Deals &amp; Offers
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-xl leading-relaxed">
                  Special perks, complimentary consultations, and promotional discounts provided directly by local business owners.
                </p>
              </div>

              <Link
                href="/search?deals=true"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 transition-all border border-amber-500/40 w-fit shrink-0"
              >
                <span>View All Active Deals</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dealBusinesses.map((biz) => (
                <BusinessCard key={biz.id} business={biz} layout="grid" />
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            HOMEPAGE SECTION 5: RECENTLY ADDED BUSINESSES
            ========================================================================= */}
        <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Clock className="w-3.5 h-3.5" />
                <span>FRESH ARRIVALS</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                Recently Added{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                  Businesses
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-xl leading-relaxed">
                Newly onboarded local spots expanding your discovery options across Bangalore’s commercial neighbourhoods.
              </p>
            </div>

            <Link
              href="/search"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors self-start sm:self-auto shrink-0 group"
            >
              <span>Explore all new spots</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentBusinesses.map((biz) => (
              <BusinessCard key={biz.id} business={biz} layout="grid" />
            ))}
          </div>
        </section>

        {/* =========================================================================
            HOMEPAGE SECTION 6: HOW PICK DISCOUNT WORKS
            ========================================================================= */}
        <section className="py-16 sm:py-24 bg-[#070B19]/70 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-bold uppercase tracking-wider mb-3">
                <Compass className="w-3.5 h-3.5" />
                <span>SIMPLE &amp; TRANSPARENT</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                How PICK DISCOUNT{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
                  Works
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                Four simple steps to discovering trusted services and claiming exclusive local deals.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Step 1 */}
              <div className="bg-[#0F172A]/80 backdrop-blur-xl border border-white/10 p-6 sm:p-7 rounded-3xl shadow-xl hover:border-blue-500/40 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-5 font-black text-sm">
                  01
                </div>
                <h3 className="text-base font-bold text-white mb-2">Search &amp; Discover</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Explore by business name, trade specialty, or commercial locality to find vetted local providers.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-[#0F172A]/80 backdrop-blur-xl border border-white/10 p-6 sm:p-7 rounded-3xl shadow-xl hover:border-teal-500/40 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center mb-5 font-black text-sm">
                  02
                </div>
                <h3 className="text-base font-bold text-white mb-2">Verify Credentials</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Review confirmed trade licenses, real store photography, and genuine customer feedback.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-[#0F172A]/80 backdrop-blur-xl border border-white/10 p-6 sm:p-7 rounded-3xl shadow-xl hover:border-amber-500/40 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-5 font-black text-sm">
                  03
                </div>
                <h3 className="text-base font-bold text-white mb-2">Claim Exclusive Deals</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Access limited-time discounts and value vouchers with zero intermediary commission markups.
                </p>
              </div>

              {/* Step 4 */}
              <div className="bg-[#0F172A]/80 backdrop-blur-xl border border-white/10 p-6 sm:p-7 rounded-3xl shadow-xl hover:border-purple-500/40 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mb-5 font-black text-sm">
                  04
                </div>
                <h3 className="text-base font-bold text-white mb-2">Connect Directly</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Reach verified business owners directly through WhatsApp, phone, or official booking links.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            BUSINESS OWNER CALL TO ACTION (HouseHunt Glass Banner)
            ========================================================================= */}
        <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-r from-blue-900/40 via-[#0F172A] to-purple-900/40 border border-white/15 p-8 sm:p-12 md:p-16 overflow-hidden shadow-2xl backdrop-blur-2xl">
            <div className="relative z-10 max-w-2xl space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full uppercase tracking-wider">
                <Store className="w-3.5 h-3.5" />
                <span>For Business Owners</span>
              </span>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Grow Your Local Presence with{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
                  Verified Credibility
                </span>
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Claim your existing business listing or submit a new establishment to earn the Pick Discount Verified Badge. Showcase verified customer reviews, promote exclusive deals, and reach local patrons.
              </p>

              <div className="pt-3 flex items-center gap-4 flex-wrap">
                <Link
                  href="/owner/claim"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-6 py-3.5 rounded-2xl font-bold text-xs sm:text-sm shadow-xl shadow-blue-500/25 transition-all hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Claim Your Business Listing</span>
                </Link>

                <Link
                  href="/owner/profile"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white px-5 py-3.5 rounded-2xl font-semibold text-xs sm:text-sm border border-white/20 transition-all hover:scale-[1.02]"
                >
                  <span>Submit New Listing</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================================
          SECTION 7: FOOTER
          ========================================================================= */}
      <Footer />
    </div>
  );
}
