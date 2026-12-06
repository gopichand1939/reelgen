import type {
  PackageItem,
  PortfolioCategory,
  PortfolioItem,
  ServiceFolder,
  ServiceItem,
  TestimonialItem,
} from '../types';

/**
 * Central Brand & Business Configuration
 * Edit these values in one place to update the entire website.
 */
export const BRAND_CONFIG = {
  name: 'REELZEN',
  monogram: 'RZ',
  logo: '/images/reelzen-logo.png',
  tagline: 'Instant Reels • Cinematic Memories',
  quote: "Reelzen doesn't capture video — we capture memories.",
  gearHighlight: 'Shot on the latest iPhone & cinema-grade stabilisation',
  instagramHandle: '@reel._zen',
  instagramUrl: 'https://www.instagram.com/reel._zen/',
  whatsappNumber: '918096211801',
  whatsappDisplay: '+91 80962 11801',
  phones: ['8096211801'],
  whatsappDefaultMessage:
    'Hello ReelZen! I would love to book a slot for instant cinematic reels.',
  email: 'hello@reelzenstudio.com',
  location: 'Visakhapatnam — Available Worldwide',
  hours: 'Mon – Sun · 9:00 AM – 9:00 PM IST',
};

export const HERO_CONTENT = {
  eyebrow: 'Instant Reels • Shot on Latest iPhone',
  headline: 'Every Moment Deserves Its Own Story.',
  subheadline:
    'From weddings and birthdays to car & bike deliveries, interiors, and restaurants — we craft instant cinematic reels worth remembering.',
  heroImage: '/images/hero-reelzen.jpg',
  heroImageAlt: 'Filmmaker capturing instant cinematic reels on the latest iPhone gimbal rig in golden hour light',
};

/**
 * Folder-style Service Categories:
 * Clicking any folder (such as Marriage / Wedding) expands its events as bullet points.
 */
export const SERVICE_FOLDERS: ServiceFolder[] = [
  {
    id: 'wedding-marriage',
    title: 'Wedding & Marriage',
    badge: '6 Events Inside',
    shortDescription:
      'Tap to open the Marriage folder and explore all ceremony reels from Haldi to Reception.',
    image: '/images/hero-wedding.jpg',
    turnaround: 'Instant / 24–48h delivery',
    events: [
      'Wedding Cinematic Reels',
      'Pre-Wedding Reels',
      'Haldi Ceremony Reels',
      'Mehendi Ceremony Reels',
      'Sangeet & Reception Reels',
      'Engagement Reels',
    ],
  },
  {
    id: 'car-bike-delivery',
    title: 'Car & Bike Delivery',
    badge: '4 Highlights',
    shortDescription:
      'Showroom unveils, key handovers, exhaust notes, and rolling shots delivered same-day.',
    image: '/images/car-delivery.jpg',
    turnaround: 'Same-day instant reel',
    events: [
      'Showroom Silk Cover Reveal',
      'Key Handover & Family Reactions',
      'Exhaust Sound & Rolling Motion Cuts',
      'Instant Instagram-Ready Delivery',
    ],
  },
  {
    id: 'interior-shoot',
    title: 'Interior Shoot',
    badge: '4 Highlights',
    shortDescription:
      'Architectural walkthroughs for luxury homes, villas, offices, and interior designers.',
    image: '/images/interior-shoot.jpg',
    turnaround: '2–4 business days',
    events: [
      'Smooth Room-to-Room Walkthroughs',
      'Lighting, Texture & Decor Details',
      'Before & After Transformation Reels',
      'Architect & Designer Brand Cuts',
    ],
  },
  {
    id: 'restaurant-hospitality',
    title: 'Restaurant & Cafe',
    badge: '4 Highlights',
    shortDescription:
      'Appetising pour shots, chef plating, ambience reels, and launch night coverage.',
    image: '/images/restaurant-reel.jpg',
    turnaround: '24–72 hours',
    events: [
      'Signature Dish & Beverage Close-Ups',
      'Ambience & Table Experience Reels',
      'Chef Story & Kitchen Behind-the-Scenes',
      'Grand Opening & Food Blogger Edits',
    ],
  },
  {
    id: 'birthday-celebrations',
    title: 'Birthday Celebrations',
    badge: '4 Highlights',
    shortDescription:
      'Milestone birthdays, surprise parties, decor details, and candid cake-cutting joy.',
    image: '/images/birthday-party.jpg',
    turnaround: '24–48 hours',
    events: [
      'Milestone & Theme Party Coverage',
      'Decor, Entry & Cake-Cutting Highlights',
      'Candid Friends & Family Moments',
      'Trend-Synced Instant Birthday Reels',
    ],
  },
  {
    id: 'events-corporate',
    title: 'Events & Functions',
    badge: '4 Highlights',
    shortDescription:
      'Family gatherings, housewarmings, corporate launches, and live stage events.',
    image: '/images/sangeet.jpg',
    turnaround: '24–48 hours',
    events: [
      'Housewarmings & Family Functions',
      'Corporate Events & Pop-Up Launches',
      'Stage Performances & Crowd Energy',
      'Full Event Highlight Summaries',
    ],
  },
  {
    id: 'cinematic-reels',
    title: 'Cinematic & Brand Reels',
    badge: '4 Highlights',
    shortDescription:
      'High-retention Instagram marketing, product showcases, and personal brand reels.',
    image: '/images/brand-reel.jpg',
    turnaround: '2–5 business days',
    events: [
      'Shot on Latest iPhone Pro Cinema',
      'Instagram Marketing & Growth Reels',
      'Product & Jewellery Macro Videos',
      'Custom Scripting & Colour Grading',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'wedding-cinematic-reels',
    title: 'Wedding & Marriage Folder',
    shortDescription:
      'Complete marriage coverage grouped cleanly: Pre-Wedding, Haldi, Mehendi, Engagement, Sangeet & Reception.',
    fullDescription:
      'Instead of overwhelming you with separate bookings, our Wedding & Marriage folder brings all ceremony reels together with instant 24–48h sneak-peeks.',
    deliverables: [
      'Wedding Cinematic Reels',
      'Pre-Wedding & Engagement Reels',
      'Haldi & Mehendi Ceremony Reels',
      'Sangeet & Reception Reels',
    ],
    turnaround: '24–48 hours',
    category: 'Weddings',
    image: '/images/hero-wedding.jpg',
    featured: true,
  },
  {
    id: 'car-bike-delivery-reels',
    title: 'Car & Bike Delivery Reels',
    shortDescription:
      'Turn your dream vehicle delivery into an unforgettable showroom reveal reel delivered the same day.',
    fullDescription:
      'We capture the cover pull, key handover, family smiles, crisp exhaust audio, and smooth rolling shots on the latest iPhone.',
    deliverables: [
      'Showroom unveil & reaction shots',
      'Crisp engine & exhaust audio sync',
      'Smooth gimbal rolling transitions',
      'Same-day Instagram-ready export',
    ],
    turnaround: 'Same day',
    category: 'Automobiles',
    image: '/images/car-delivery.jpg',
    featured: true,
  },
  {
    id: 'interior-shoot-reels',
    title: 'Interior Shoot Reels',
    shortDescription:
      'Editorial walkthroughs for residential homes, villas, studios, and commercial spaces.',
    fullDescription:
      'Designed for architects, interior designers, and homeowners to showcase spatial flow, natural light, and bespoke finishes.',
    deliverables: [
      'Stabilised room-by-room walkthrough',
      'Macro decor & texture highlights',
      'Balanced natural colour grading',
      '9:16 Reels + 4:5 Feed formats',
    ],
    turnaround: '2–4 business days',
    category: 'Interiors',
    image: '/images/interior-shoot.jpg',
    featured: true,
  },
  {
    id: 'restaurant-reels',
    title: 'Restaurant & Cafe Reels',
    shortDescription:
      'Mouth-watering food transitions, drink pours, and warm dining ambience built for Instagram reach.',
    fullDescription:
      'We help cafes, fine-dining spaces, and cloud kitchens stand out with crisp close-ups, lighting control, and trend-ready pacing.',
    deliverables: [
      'Dish plating & beverage pour shots',
      'Dining ambience & vibe storytelling',
      'Hook-driven vertical edits',
      'Cover frames for grid aesthetic',
    ],
    turnaround: '24–72 hours',
    category: 'Hospitality',
    image: '/images/restaurant-reel.jpg',
    featured: true,
  },
  {
    id: 'birthday-celebration-reels',
    title: 'Birthday Celebration Reels',
    shortDescription:
      'Chic, memorable coverage for milestone birthdays, surprise parties, and intimate dinners.',
    fullDescription:
      'From 1st birthdays to 30th and 50th soirées, we capture genuine joy, decor styling, and candid toasts.',
    deliverables: [
      'Decor, guests & cake-cutting highlights',
      'Trend-aware yet timeless pacing',
      '1–2 curated Instagram reels',
      'Fast post-party delivery',
    ],
    turnaround: '24–48 hours',
    category: 'Birthdays',
    image: '/images/birthday-party.jpg',
    featured: true,
  },
  {
    id: 'event-highlight-videos',
    title: 'Events & Corporate Highlights',
    shortDescription:
      'Dynamic narrative recaps for family functions, launches, pop-ups, and corporate gatherings.',
    fullDescription:
      'A cohesive visual summary capturing atmosphere, guest energy, and keynote moments—ready for Instagram and LinkedIn.',
    deliverables: [
      'Full event atmosphere coverage',
      '60–90s signature highlight edit',
      'Vertical & widescreen aspect ratios',
      'Priority turnaround',
    ],
    turnaround: '2–4 business days',
    category: 'Events',
    image: '/images/sangeet.jpg',
    featured: true,
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Weddings',
  'Car & Bike Delivery',
  'Interior Shoot',
  'Restaurant',
  'Birthdays',
  'Events',
  'Cinematic Reels',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'luxury-car-delivery-vizag',
    title: 'Dream Drive — Showroom Delivery Reveal',
    category: 'Car & Bike Delivery',
    shortDescription:
      'Silk cover reveal, key handover, family smiles, and crisp rolling shots delivered within hours.',
    location: 'Visakhapatnam',
    duration: '0:28',
    aspectRatio: 'portrait',
    thumbnail: '/images/car-delivery.jpg',
    videoPlaceholderNote:
      'Video placeholder — replace with your hosted MP4 or Instagram Reel embed URL.',
    instagramUrl: 'https://www.instagram.com/reel._zen/',
    credits: 'Shot on Latest iPhone · ReelZen',
  },
  {
    id: 'ananya-kabir-udaipur',
    title: 'Wedding Folder — Ceremony & Vows',
    category: 'Weddings',
    shortDescription:
      'Sunlit vows, Haldi petals, Mehendi details, and Sangeet nights woven into timeless wedding reels.',
    location: 'Visakhapatnam & Destination',
    duration: '0:48',
    aspectRatio: 'portrait',
    thumbnail: '/images/hero-wedding.jpg',
    videoPlaceholderNote:
      'Video placeholder — replace with your hosted MP4 or Instagram Reel embed URL.',
    instagramUrl: 'https://www.instagram.com/reel._zen/',
    credits: 'Shot & Graded by ReelZen',
  },
  {
    id: 'coastal-villa-interior',
    title: 'Warm Travertine — Villa Interior Walkthrough',
    category: 'Interior Shoot',
    shortDescription:
      'Fluid room-to-room transitions highlighting sunlit limestone, custom woodwork, and soft linen.',
    location: 'Visakhapatnam',
    duration: '0:36',
    aspectRatio: 'portrait',
    thumbnail: '/images/interior-shoot.jpg',
    videoPlaceholderNote:
      'Video placeholder — replace with your hosted MP4 or Instagram Reel embed URL.',
    instagramUrl: 'https://www.instagram.com/reel._zen/',
    credits: 'Interior Cinema · ReelZen',
  },
  {
    id: 'artisan-bistro-restaurant',
    title: 'Table & Pour — Restaurant Launch Reel',
    category: 'Restaurant',
    shortDescription:
      'Artisan plating, espresso pours, and warm evening ambience crafted for high organic reach.',
    location: 'Visakhapatnam',
    duration: '0:26',
    aspectRatio: 'portrait',
    thumbnail: '/images/restaurant-reel.jpg',
    videoPlaceholderNote:
      'Video placeholder — replace with your hosted MP4 or Instagram Reel embed URL.',
    instagramUrl: 'https://www.instagram.com/reel._zen/',
    credits: 'Hospitality Reel · ReelZen',
  },
  {
    id: 'linen-taper-birthday-soiree',
    title: 'Thirty in Ivory — Birthday Soirée',
    category: 'Birthdays',
    shortDescription:
      'Candlelit tables, surprise entrances, and candid toasts celebrating a milestone birthday.',
    location: 'Visakhapatnam',
    duration: '0:31',
    aspectRatio: 'portrait',
    thumbnail: '/images/birthday-party.jpg',
    videoPlaceholderNote:
      'Video placeholder — replace with your hosted MP4 or Instagram Reel embed URL.',
    instagramUrl: 'https://www.instagram.com/reel._zen/',
    credits: 'Instant Birthday Reel',
  },
  {
    id: 'champagne-chandeliers-event',
    title: 'Gala Evening — Event Highlight Film',
    category: 'Events',
    shortDescription:
      'Stage energy, guest interactions, and warm amber lighting captured with seamless pacing.',
    location: 'Visakhapatnam',
    duration: '0:52',
    aspectRatio: 'portrait',
    thumbnail: '/images/sangeet.jpg',
    videoPlaceholderNote:
      'Video placeholder — replace with your hosted MP4 or Instagram Reel embed URL.',
    instagramUrl: 'https://www.instagram.com/reel._zen/',
    credits: 'Event Highlight Production',
  },
  {
    id: 'sunlit-marigold-haldi',
    title: 'Golden Hour — Haldi & Celebrations',
    category: 'Weddings',
    shortDescription:
      'Marigold petals and joyful candid moments captured in bright, natural light.',
    location: 'Visakhapatnam',
    duration: '0:34',
    aspectRatio: 'portrait',
    thumbnail: '/images/haldi.jpg',
    videoPlaceholderNote:
      'Video placeholder — replace with your hosted MP4 or Instagram Reel embed URL.',
    instagramUrl: 'https://www.instagram.com/reel._zen/',
    credits: 'Shot & Edited by ReelZen',
  },
  {
    id: 'brand-cinematic-reel',
    title: 'Brand Story — Cinematic Product Reel',
    category: 'Cinematic Reels',
    shortDescription:
      'Tactile macro textures and smooth match-cuts shot on the latest iPhone Pro setup.',
    location: 'Studio Production',
    duration: '0:28',
    aspectRatio: 'landscape',
    thumbnail: '/images/prewedding.jpg',
    videoPlaceholderNote:
      'Video placeholder — replace with your hosted MP4 or Instagram Reel embed URL.',
    instagramUrl: 'https://www.instagram.com/reel._zen/',
    credits: 'Cinematic Reel Production',
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'standard',
    name: 'Standard Marriage Package',
    tagline: 'For simple marriage ceremonies and essential wedding reel coverage.',
    pricePlaceholder: 'Starting at ₹7,999',
    features: [
      'Marriage ceremony coverage',
      'Essential cinematic wedding reels',
      'Professional editing',
      'Music synchronization',
      'Colour correction',
      'Social media-ready format',
    ],
  },
  {
    id: 'medium',
    name: 'Medium Marriage Package',
    tagline: 'For couples wanting richer marriage coverage and creative storytelling.',
    pricePlaceholder: 'Starting at ₹14,999',
    recommended: true,
    features: [
      'Extended marriage event coverage',
      'Multiple cinematic wedding reels',
      'Creative transitions',
      'Professional colour grading',
      'Trend-based editing',
      'Multiple video formats',
      'Priority instant editing',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Marriage Package',
    tagline: 'For couples wanting a complete luxury marriage production experience.',
    pricePlaceholder: 'Starting at ₹24,999',
    features: [
      'Comprehensive multi-event marriage coverage',
      'Multiple cinematic wedding reels',
      'Creative storytelling',
      'Advanced editing',
      'Premium colour grading',
      'Special marriage highlight video',
      'Multiple social media formats',
      'Priority delivery',
      'Personalised creative direction',
    ],
  },
];

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Shot on the Latest iPhone',
    description:
      'Agile, unobtrusive cinema-grade iPhone capture that delivers crisp 4K HDR reels with instant turnaround.',
  },
  {
    number: '02',
    title: 'Beyond Just Weddings',
    description:
      'From car & bike deliveries and interior walkthroughs to restaurants, birthdays, and brand launches.',
  },
  {
    number: '03',
    title: 'Instant Reels, Zero Compromise',
    description:
      'Fast same-day or 24–48 hour delivery with intentional pacing, music sync, and warm editorial colour.',
  },
  {
    number: '04',
    title: 'Memories Over Mere Video',
    description:
      'Reelzen doesn’t capture video — we capture memories crafted for modern social storytelling.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'They covered our new car delivery in Vizag and sent the reel the very same evening. The transitions and exhaust audio gave us goosebumps.',
    clientName: 'Karthik Reddy',
    eventType: 'Car Delivery Reel',
    location: 'Visakhapatnam',
  },
  {
    id: 't2',
    quote:
      'Every single wedding reel—from Haldi to Reception—felt like a short film. Our guests could not stop sharing them on Instagram.',
    clientName: 'Meera & Siddharth',
    eventType: 'Wedding Folder Coverage',
    location: 'Visakhapatnam',
  },
  {
    id: 't3',
    quote:
      'ReelZen shot our restaurant launch and interior walkthroughs. Our Instagram engagement and weekend table bookings jumped immediately.',
    clientName: 'Nandini Verma, Bistro N',
    eventType: 'Restaurant & Interior Reels',
    location: 'Visakhapatnam',
  },
];

export const EVENT_TYPES = [
  'Wedding & Marriage (Full or Sub-Events)',
  'Car & Bike Delivery',
  'Interior Shoot',
  'Restaurant & Cafe Reel',
  'Birthday Celebration',
  'Event & Function Highlight',
  'Cinematic / Brand Promotional Reel',
  'Custom Shoot / Retainer',
];
