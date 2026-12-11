/**
 * ============================================================================
 * BUSINESS DIRECTORY — HOMEPAGE DEMONSTRATION DATA
 * ============================================================================
 * Original local business and customer data.
 * All default reaction counts and photo likes start at 0.
 * ============================================================================
 */

export interface HeroSlideItem {
  id: string;
  heading: string;
  ctaText: string;
  ctaUrl: string;
  category: string;
  bizName: string;
  bizUrl: string;
  authorName: string;
  authorUrl: string;
  image: string;
  video: string;
}

export const HERO_SLIDES_DATA: HeroSlideItem[] = [
  {
    id: 'slide-1',
    heading: 'Discover Great Places. Enjoy Better Deals.',
    ctaText: 'Explore Local Deals',
    ctaUrl: '#recentActivity',
    category: 'Restaurants and Cafes',
    bizName: 'Royal Spice Heritage Bistro',
    bizUrl: '#recentActivity',
    authorName: 'Aditya R.',
    authorUrl: '#recentActivity',
    image: '/images/hero/dining.jpg',
    video: '/videos/hero/dining.mp4',
  },
  {
    id: 'slide-2',
    heading: 'Your Neighbourhood Has More to Offer.',
    ctaText: 'Explore Local Businesses',
    ctaUrl: '#recentActivity',
    category: 'Shopping and Retail',
    bizName: 'Mysore Heritage Weaves & Silks',
    bizUrl: '#recentActivity',
    authorName: 'Pooja N.',
    authorUrl: '#recentActivity',
    image: '/images/hero/boutique-retail.jpg',
    video: '/videos/hero/boutique-retail.mp4',
  },
  {
    id: 'slide-3',
    heading: 'Quality Services. Unbeatable Savings.',
    ctaText: 'Find Local Services',
    ctaUrl: '#recentActivity',
    category: 'Home and Auto Services',
    bizName: 'Apex Precision Auto Detailing',
    bizUrl: '#recentActivity',
    authorName: 'Siddharth K.',
    authorUrl: '#recentActivity',
    image: '/images/hero/automotive.jpg',
    video: '/videos/hero/automotive.mp4',
  },
];

export interface ActivityCardItem {
  id: string;
  type: 'photos' | 'review' | 'minimal';
  userName: string;
  userAvatar: string;
  avatarBg?: string;
  time: string;
  photoCount?: number;
  bizName: string;
  bizUrl?: string;
  rating: number;
  reviewCount?: number;
  price?: string;
  categories?: string;
  isDevelopmentPlaceholder?: boolean;
  galleryImages?: {
    url: string;
    alt: string;
    initialLikes: number;
  }[];
  heroImage?: string;
  reviewParagraphs?: string[];
  reactions?: {
    helpful: number;
    thanks: number;
    love: number;
    wow: number;
  };
}

export const ACTIVITY_CARDS_DATA: ActivityCardItem[] = [
  // Card 1: Photo Upload (Tandoor & Wok Bistro)
  {
    id: 'card-1',
    type: 'photos',
    userName: 'Rohan S.',
    userAvatar: '',
    avatarBg: '#0b6e5f',
    time: 'Just now',
    photoCount: 7,
    bizName: 'Tandoor & Wok Bistro',
    rating: 4,
    reviewCount: 482,
    price: '₹₹',
    categories: 'North Indian, Tandoori, Asian Delights',
    isDevelopmentPlaceholder: true,
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80',
        alt: 'Ambiance of Tandoor & Wok Bistro',
        initialLikes: 0,
      },
      {
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
        alt: 'Culinary presentation at Tandoor & Wok Bistro',
        initialLikes: 0,
      },
    ],
    reactions: {
      helpful: 0,
      thanks: 0,
      love: 0,
      wow: 0,
    },
  },

  // Card 2: Review (GreenLeaf Organic Market)
  {
    id: 'card-2',
    type: 'review',
    userName: 'Priya M.',
    userAvatar: '',
    avatarBg: '#c2562b',
    time: 'Just now',
    bizName: 'GreenLeaf Organic Supermarket',
    rating: 4,
    isDevelopmentPlaceholder: true,
    heroImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
    reviewParagraphs: [
      'Product Selection & Quality: Exceptional curation of cold-pressed organic oils, farm-fresh hydroponic greens, and artisanal whole-grain sourdough loaves. Everything is clearly labeled with harvest dates.',
      'Cleanliness & Organization: The aisles are wide, spotless, and well-lit. The attendants are prompt and courteous, assisting quickly whenever you need specialty spices or pantry staples.',
      'Specialty Section: The fresh cold-brew station and organic wellness tea counter are standout additions. Fresh seasonal stone fruits and berries arrived in prime condition.',
      'Overall Experience: A dependable, quality-conscious neighborhood grocery store with fantastic weekend discounts. Highly recommended for mindful local shopping!',
    ],
    reactions: {
      helpful: 0,
      thanks: 0,
      love: 0,
      wow: 0,
    },
  },

  // Card 3: Photo Upload (FabIndus Handloom & Crafts)
  {
    id: 'card-3',
    type: 'photos',
    userName: 'Ananya D.',
    userAvatar: '',
    avatarBg: '#33508f',
    time: '2 minutes ago',
    photoCount: 4,
    bizName: 'FabIndus Handloom & Heritage Crafts',
    rating: 5,
    reviewCount: 310,
    price: '₹₹₹',
    categories: 'Handcrafted Apparel, Silk Sarees, Home Décor',
    isDevelopmentPlaceholder: true,
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80',
        alt: 'Handloom collection at FabIndus',
        initialLikes: 0,
      },
      {
        url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80',
        alt: 'Boutique decor display at FabIndus',
        initialLikes: 0,
      },
    ],
    reactions: {
      helpful: 0,
      thanks: 0,
      love: 0,
      wow: 0,
    },
  },

  // Card 4: Review (The Roastery Coffee House)
  {
    id: 'card-4',
    type: 'review',
    userName: 'Vikram S.',
    userAvatar: '',
    avatarBg: '#7a3f8f',
    time: '5 minutes ago',
    bizName: 'The Roastery Coffee House & Bakery',
    rating: 5,
    isDevelopmentPlaceholder: true,
    heroImage: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
    reviewParagraphs: [
      'Single-Origin Brews: Their pour-over coffee using Chikmagalur washed beans is easily among the smoothest in the city. Subtle floral notes with zero harsh acidity.',
      'Bakes & Breakfast: Warm almond croissants and sourdough toast served fresh from the morning oven. The shakshuka was well spiced and accompanied by toasted baguette.',
      'Ambiance: Beautiful green courtyard seating with fast Wi-Fi and ample natural shade. A serene refuge for deep reading or casual professional catchups.',
      'Verdict: 5 stars all the way. Efficient service, attentive baristas, and consistently top-tier coffee craftsmanship.',
    ],
    reactions: {
      helpful: 0,
      thanks: 0,
      love: 0,
      wow: 0,
    },
  },

  // Card 5: Photo Upload (Aura Botanical Wellness & Spa)
  {
    id: 'card-5',
    type: 'photos',
    userName: 'Sneha R.',
    userAvatar: '',
    avatarBg: '#2f6b3a',
    time: '8 minutes ago',
    photoCount: 6,
    bizName: 'Aura Botanical Wellness & Day Spa',
    rating: 5,
    reviewCount: 195,
    price: '₹₹₹',
    categories: 'Ayurvedic Therapies, Organic Skincare, Day Spa',
    isDevelopmentPlaceholder: true,
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80',
        alt: 'Treatment room at Aura Botanical',
        initialLikes: 0,
      },
      {
        url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80',
        alt: 'Relaxation lounge at Aura Botanical',
        initialLikes: 0,
      },
    ],
    reactions: {
      helpful: 0,
      thanks: 0,
      love: 0,
      wow: 0,
    },
  },

  // Card 6: Review (Apex Orthodontics & Dental Care)
  {
    id: 'card-6',
    type: 'review',
    userName: 'Dr. Arjun V.',
    userAvatar: '',
    avatarBg: '#a83a5b',
    time: '12 minutes ago',
    bizName: 'Apex Orthodontics & Dental Care',
    rating: 5,
    isDevelopmentPlaceholder: true,
    heroImage: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
    reviewParagraphs: [
      'Clinical Precision: Visited for routine scaling and a digital 3D aligner consultation. Dr. Rajesh provided an exceptionally thorough breakdown of treatment options.',
      'Hygiene & Technology: Pristine operatory rooms, sterilized instruments opened in front of the patient, and cutting-edge low-radiation digital imaging.',
      'Cost & Transparency: Honest pricing discussed upfront with zero hidden add-ons. The front desk team handled insurance documentation seamlessly.',
      'Recommendation: Outstanding clinical care in a comfortable, calm environment. Worth every rupee.',
    ],
    reactions: {
      helpful: 0,
      thanks: 0,
      love: 0,
      wow: 0,
    },
  },

  // Card 7: Photo Upload (Gearhead Performance Detailing)
  {
    id: 'card-7',
    type: 'photos',
    userName: 'Kabir T.',
    userAvatar: '',
    avatarBg: '#0b6e5f',
    time: '18 minutes ago',
    photoCount: 5,
    bizName: 'Gearhead Performance Studio',
    rating: 4,
    reviewCount: 164,
    price: '₹₹',
    categories: 'Ceramic Coating, Multi-Brand Auto Care, Detailing',
    isDevelopmentPlaceholder: true,
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80',
        alt: 'Ceramic detailing at Gearhead Performance',
        initialLikes: 0,
      },
      {
        url: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=600&q=80',
        alt: 'Workshop bay at Gearhead Performance',
        initialLikes: 0,
      },
    ],
    reactions: {
      helpful: 0,
      thanks: 0,
      love: 0,
      wow: 0,
    },
  },

  // Card 8: Review (Coastal Curry Leaf Coastal Diner)
  {
    id: 'card-8',
    type: 'review',
    userName: 'Meera N.',
    userAvatar: '',
    avatarBg: '#c2562b',
    time: '24 minutes ago',
    bizName: 'Coastal Curry Leaf Diner',
    rating: 4,
    isDevelopmentPlaceholder: true,
    heroImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    reviewParagraphs: [
      'Authentic Coastal Flavors: Visited on a Friday evening. The Kundapura ghee roast and tender coconut payasam were deeply flavorful and fragrant.',
      'Appams & Curries: Steaming soft-centered appams paired with an aromatic vegetable stew and Mangalore-style fish curry. Generous portion sizes and authentic spice profiles.',
      'Beverages: Sol kadhi was perfectly balanced, tangy, and refreshing after a rich dinner.',
      'Service: Despite a full dining hall, food arrived within 15 minutes. Courteous staff and clean dining tables throughout.',
    ],
    reactions: {
      helpful: 0,
      thanks: 0,
      love: 0,
      wow: 0,
    },
  },

  // Card 9: Photo Upload Minimal (Sunset Woodcraft & Interiors)
  {
    id: 'card-9',
    type: 'minimal',
    userName: 'Deepak K.',
    userAvatar: '',
    avatarBg: '#33508f',
    time: '30 minutes ago',
    photoCount: 8,
    bizName: 'Sunset Woodcraft & Interior Design',
    rating: 4,
    reviewCount: 98,
    price: '₹₹₹',
    categories: 'Custom Solid Wood Furniture, Modular Interiors',
    isDevelopmentPlaceholder: true,
    reactions: {
      helpful: 0,
      thanks: 0,
      love: 0,
      wow: 0,
    },
  },
];
