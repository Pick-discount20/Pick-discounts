/**
 * ============================================================================
 * PICK DISCOUNT — EXCLUSIVE LOCAL OFFERS CATEGORY CONFIGURATION
 * ============================================================================
 * Central, typed, data-driven category configuration for the
 * "Exclusive Local Offers" horizontal category carousel.
 *
 * IMPORTANT:
 * - Offer badge strings below are presentation examples only
 *   (`isDevelopmentPlaceholder: true`). Replace with approved live offer
 *   metadata before production launch.
 * - Category routes (`/offers/<slug>`) are defined for future integration
 *   (`routeImplemented: false` until category listing routes are built).
 * - All image sources reference optimized local assets inside `public/images/`
 *   (no external hotlinking).
 * ============================================================================
 */

export interface OfferMetadata {
  /** Indicates the displayed badge is a development example, not a live active promotion. */
  isExampleOffer: boolean;
  /** Optional campaign code or offer tag for future production wiring. */
  campaignTag?: string;
}

export interface ExclusiveOfferCategory {
  /** Stable unique identifier */
  id: string;
  /** Category display heading */
  name: string;
  /** Concise supporting caption */
  caption: string;
  /** Bottom CTA text label */
  ctaLabel: string;
  /** Configurable pill badge text near top of card */
  offerBadge: string;
  /** Local image asset path relative to `public/` (resolved via getAssetPath) */
  imageSrc: string;
  /** Descriptive accessibility alt text */
  imageAlt: string;
  /** Optional Tailwind object-position class for optimal photographic framing */
  imagePosition?: string;
  /** Target internal category route */
  route: string;
  /** Whether the target internal route is currently implemented */
  routeImplemented: boolean;
  /** Optional offer metadata for future backend integration */
  offerMetadata?: OfferMetadata;
  /** Explicitly marks development-example offer copy */
  isDevelopmentPlaceholder: boolean;
}

export const EXCLUSIVE_OFFERS_HEADING = 'Exclusive Local Offers';

export const EXCLUSIVE_OFFER_CATEGORIES: ExclusiveOfferCategory[] = [
  {
    id: 'events',
    name: 'Events',
    caption: 'Live concerts, stand-up shows and VIP passes',
    ctaLabel: 'Explore passes',
    offerBadge: 'UP TO 30% OFF',
    imageSrc: '/images/offers/events.jpg',
    imageAlt: 'Live concert stage with atmospheric golden and blue lighting and an energized audience',
    imagePosition: 'object-center',
    route: '/offers/events',
    routeImplemented: false,
    offerMetadata: { isExampleOffer: true, campaignTag: 'events-preview' },
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'hotel',
    name: 'Hotel',
    caption: 'Luxury resorts, stays and weekend escapes',
    ctaLabel: 'Book stays',
    offerBadge: 'FLAT 25% OFF',
    imageSrc: '/images/offers/hotel.jpg',
    imageAlt: 'Luxury boutique hotel courtyard and illuminated infinity pool at twilight',
    imagePosition: 'object-center',
    route: '/offers/hotel',
    routeImplemented: false,
    offerMetadata: { isExampleOffer: true, campaignTag: 'hotel-preview' },
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'restaurant',
    name: 'Restaurant',
    caption: 'Unlimited buffets, thalis and fine dining',
    ctaLabel: 'Grab table deals',
    offerBadge: 'SAVE ₹250+',
    imageSrc: '/images/hero/modern-restaurant.jpg',
    imageAlt: 'Contemporary upscale restaurant dining room with warm timber accents and table settings',
    imagePosition: 'object-center',
    route: '/offers/restaurant',
    routeImplemented: false,
    offerMetadata: { isExampleOffer: true, campaignTag: 'restaurant-preview' },
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'travel-holiday-packages',
    name: 'Travel & Holiday Packages',
    caption: 'Curated domestic and international tours',
    ctaLabel: 'View packages',
    offerBadge: 'COMBO DEALS',
    imageSrc: '/images/offers/travel.jpg',
    imageAlt: 'Scenic coastal bay and lush mountain landscape bathed in golden hour sunlight',
    imagePosition: 'object-center',
    route: '/offers/travel-holiday-packages',
    routeImplemented: false,
    offerMetadata: { isExampleOffer: true, campaignTag: 'travel-preview' },
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'education',
    name: 'Education',
    caption: 'Skill bootcamps, coaching and test preparation',
    ctaLabel: 'Browse institutes',
    offerBadge: 'FREE DEMO + OFFER',
    imageSrc: '/images/offers/education.jpg',
    imageAlt: 'Modern sunlit educational campus learning hub with timber shelving and study tables',
    imagePosition: 'object-center',
    route: '/offers/education',
    routeImplemented: false,
    offerMetadata: { isExampleOffer: true, campaignTag: 'education-preview' },
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    caption: 'Medicines, healthcare and wellness services',
    ctaLabel: 'Order & book',
    offerBadge: 'UP TO 20% OFF',
    imageSrc: '/images/hero/healthcare.jpg',
    imageAlt: 'Clean modern healthcare consultation clinic and diagnostic suite',
    imagePosition: 'object-center',
    route: '/offers/healthcare',
    routeImplemented: false,
    offerMetadata: { isExampleOffer: true, campaignTag: 'healthcare-preview' },
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'grocery-store',
    name: 'Grocery Store',
    caption: 'Fresh groceries and everyday essentials',
    ctaLabel: 'Shop groceries',
    offerBadge: 'DAILY SAVINGS',
    imageSrc: '/images/offers/grocery.jpg',
    imageAlt: 'Fresh organic grocery store produce aisle stocked with vibrant fruits and greens',
    imagePosition: 'object-center',
    route: '/offers/grocery-store',
    routeImplemented: false,
    offerMetadata: { isExampleOffer: true, campaignTag: 'grocery-preview' },
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'shopping',
    name: 'Shopping',
    caption: 'Discover stores and exclusive shopping offers',
    ctaLabel: 'Unlock coupons',
    offerBadge: 'FLAT 20% OFF',
    imageSrc: '/images/hero/boutique-retail.jpg',
    imageAlt: 'Curated modern retail boutique interior displaying apparel and lifestyle accessories',
    imagePosition: 'object-center',
    route: '/offers/shopping',
    routeImplemented: false,
    offerMetadata: { isExampleOffer: true, campaignTag: 'shopping-preview' },
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'electronics',
    name: 'Electronics',
    caption: 'Electronics, gadgets and technology deals',
    ctaLabel: 'Compare deals',
    offerBadge: 'UP TO 25% OFF',
    imageSrc: '/images/offers/electronics.jpg',
    imageAlt: 'Modern consumer electronics showroom displaying sleek laptops, headphones, and gadgets',
    imagePosition: 'object-center',
    route: '/offers/electronics',
    routeImplemented: false,
    offerMetadata: { isExampleOffer: true, campaignTag: 'electronics-preview' },
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    caption: 'Discover properties and property opportunities',
    ctaLabel: 'Direct owners',
    offerBadge: 'SPECIAL LISTINGS',
    imageSrc: '/images/hero/contemporary-interior.jpg',
    imageAlt: 'Modern architectural residential property illuminated at dusk with landscaped lawn',
    imagePosition: 'object-center',
    route: '/offers/real-estate',
    routeImplemented: false,
    offerMetadata: { isExampleOffer: true, campaignTag: 'real-estate-preview' },
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'beauty-salons',
    name: 'Beauty & Salons',
    caption: 'Beauty, grooming and personal care services',
    ctaLabel: 'Book salon',
    offerBadge: 'UP TO 30% OFF',
    imageSrc: '/images/hero/beauty.jpg',
    imageAlt: 'Upscale contemporary beauty and hair styling salon studio with large mirrors',
    imagePosition: 'object-center',
    route: '/offers/beauty-salons',
    routeImplemented: false,
    offerMetadata: { isExampleOffer: true, campaignTag: 'beauty-preview' },
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'financial-services',
    name: 'Financial Services',
    caption: 'Financial guidance and available services',
    ctaLabel: 'Check eligibility',
    offerBadge: 'MEMBER OFFERS',
    imageSrc: '/images/auth/commercial-district.jpg',
    imageAlt: 'Modern commercial financial district glass towers representing advisory services',
    imagePosition: 'object-center',
    route: '/offers/financial-services',
    routeImplemented: false,
    offerMetadata: { isExampleOffer: true, campaignTag: 'finance-preview' },
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'home-services',
    name: 'Home Services',
    caption: 'Trusted home maintenance and repair services',
    ctaLabel: 'Schedule visit',
    offerBadge: 'SAVE ₹200+',
    imageSrc: '/images/hero/home.jpg',
    imageAlt: 'Well-maintained contemporary home living room showcasing interior care and comfort',
    imagePosition: 'object-center',
    route: '/offers/home-services',
    routeImplemented: false,
    offerMetadata: { isExampleOffer: true, campaignTag: 'home-services-preview' },
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'automotive',
    name: 'Automotive',
    caption: 'Vehicle maintenance, servicing and repairs',
    ctaLabel: 'Find garages',
    offerBadge: 'SERVICE DEALS',
    imageSrc: '/images/hero/automotive.jpg',
    imageAlt: 'Performance automobile detailed to a matte finish for automotive care and servicing',
    imagePosition: 'object-[center_68%]',
    route: '/offers/automotive',
    routeImplemented: false,
    offerMetadata: { isExampleOffer: true, campaignTag: 'automotive-preview' },
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'cafes',
    name: 'Cafes',
    caption: 'Discover coffee shops, bakeries and local cafes',
    ctaLabel: 'Explore cafes',
    offerBadge: 'COMBO DEALS',
    imageSrc: '/images/hero/artisan-cafe.jpg',
    imageAlt: 'Warm artisanal neighborhood coffee shop with espresso bar and inviting seating',
    imagePosition: 'object-center',
    route: '/offers/cafes',
    routeImplemented: false,
    offerMetadata: { isExampleOffer: true, campaignTag: 'cafes-preview' },
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'arts-entertainment',
    name: 'Arts & Entertainment',
    caption: 'Discover performances, culture and experiences',
    ctaLabel: 'See experiences',
    offerBadge: 'EARLY BIRD',
    imageSrc: '/images/offers/arts-entertainment.jpg',
    imageAlt: 'Performing arts theatre and cultural gallery interior with dramatic warm stage spotlighting',
    imagePosition: 'object-center',
    route: '/offers/arts-entertainment',
    routeImplemented: false,
    offerMetadata: { isExampleOffer: true, campaignTag: 'arts-preview' },
    isDevelopmentPlaceholder: true,
  },
  {
    id: 'professional-services',
    name: 'Professional Services',
    caption: 'Connect with local professional service providers',
    ctaLabel: 'Connect now',
    offerBadge: 'CONSULT OFFERS',
    imageSrc: '/images/offers/professional-services.jpg',
    imageAlt: 'Contemporary glass-walled executive advisory office and professional consultation studio',
    imagePosition: 'object-center',
    route: '/offers/professional-services',
    routeImplemented: false,
    offerMetadata: { isExampleOffer: true, campaignTag: 'professional-preview' },
    isDevelopmentPlaceholder: true,
  },
];
