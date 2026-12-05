import type {
  PackageItem,
  PortfolioCategory,
  PortfolioItem,
  ServiceItem,
  TestimonialItem,
} from '../types';

/**
 * Central Brand & Business Configuration
 * Edit these values in one place to update the entire website.
 */
export const BRAND_CONFIG = {
  // Editable brand name (update when final brand name is confirmed)
  name: 'ReelZen Studio',
  monogram: 'RZ',
  tagline: 'Cinematic Reels & Event Storytelling',
  instagramHandle: '@reel._zen',
  instagramUrl: 'https://www.instagram.com/reel._zen/',
  // Replace with your real WhatsApp number (country code + number, no '+' or spaces)
  whatsappNumber: '919876543210',
  whatsappDisplay: '+91 98765 43210 (Placeholder)',
  whatsappDefaultMessage:
    'Hello! I would love to enquire about booking cinematic reels coverage for an upcoming event.',
  // Replace with your real business email & studio address
  email: 'hello@reelzenstudio.com',
  location: 'Visakhapatnam — Available Worldwide',
  hours: 'Mon – Sat · 10:00 AM – 7:00 PM IST',
};

export const HERO_CONTENT = {
  eyebrow: 'Cinematic Short-Form & Event Production',
  headline: 'Every Moment Deserves Its Own Story.',
  subheadline:
    'We turn your celebrations, special moments and brand stories into cinematic reels worth remembering.',
  heroImage: '/images/hero-wedding.jpg',
  heroImageAlt: 'Sunlit luxury wedding celebration captured in warm ivory and champagne tones',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'wedding-cinematic-reels',
    title: 'Wedding Cinematic Reels',
    shortDescription:
      'Editorial, story-driven wedding reels that preserve the emotion, rituals, and grandeur of your big day.',
    fullDescription:
      'Crafted with cinema-grade colour grading, natural audio weaving, and intentional pacing so every glance, vow, and celebration feels like a timeless short film.',
    deliverables: [
      'Full-day or multi-day reel coverage',
      '24–48 hour sneak-peek edit option',
      'Custom sound design & licensed music sync',
      'Vertical 9:16 Instagram-ready masters',
    ],
    turnaround: '5–7 business days',
    category: 'Weddings',
    image: '/images/hero-wedding.jpg',
    featured: true,
  },
  {
    id: 'pre-wedding-reels',
    title: 'Pre-Wedding Reels',
    shortDescription:
      'Intimate, editorial short films set in breathtaking destinations, heritage palaces, or meaningful spaces.',
    fullDescription:
      'We direct relaxed, unscripted movement and natural chemistry, delivering romantic vertical reels tailored for save-the-dates and wedding countdowns.',
    deliverables: [
      'Creative direction & location moodboarding',
      '2–3 cinematic vertical reels',
      'Editorial film-inspired colour grade',
      'Clean & text-overlay versions',
    ],
    turnaround: '4–6 business days',
    category: 'Pre-Wedding',
    image: '/images/prewedding.jpg',
    featured: true,
  },
  {
    id: 'haldi-ceremony-reels',
    title: 'Haldi Ceremony Reels',
    shortDescription:
      'Sun-drenched, joyful coverage of marigold petals, laughter, and vibrant family rituals.',
    fullDescription:
      'High-energy yet refined storytelling that balances candid family moments with rhythmic transitions and warm golden-hour colour tones.',
    deliverables: [
      'Candid ritual & family reaction coverage',
      'Beat-synced celebratory reel',
      'Slow-motion petal & floral sequences',
      'Same-week social delivery',
    ],
    turnaround: '3–5 business days',
    category: 'Haldi',
    image: '/images/haldi.jpg',
    featured: true,
  },
  {
    id: 'mehendi-ceremony-reels',
    title: 'Mehendi Ceremony Reels',
    shortDescription:
      'Artistic detail shots, intimate conversations, and vibrant afternoon celebrations framed with elegance.',
    fullDescription:
      'From intricate henna artistry and heirloom jewellery to effortless dance sequences, we craft reels that feel warm, tactile, and magazine-worthy.',
    deliverables: [
      'Macro detail & outfit transitions',
      'Curated acoustic or folk-fusion edit',
      'Warm pastel & ivory colour palette',
      'Vertical & story-cut deliverables',
    ],
    turnaround: '3–5 business days',
    category: 'Mehendi',
    image: '/images/mehendi.jpg',
  },
  {
    id: 'sangeet-reception-reels',
    title: 'Sangeet & Reception Reels',
    shortDescription:
      'Dynamic choreography, champagne toasts, and warm evening ambience captured with crisp low-light clarity.',
    fullDescription:
      'We blend multi-angle movement, crowd energy, and stage performances into high-impact reels without losing the warmth and sophistication of the evening.',
    deliverables: [
      'Performance & couple entry highlights',
      'Stabilised low-light cinema capture',
      'Dynamic rhythmic transitions',
      'Audio-synced crowd & toast moments',
    ],
    turnaround: '4–6 business days',
    category: 'Receptions',
    image: '/images/sangeet.jpg',
    featured: true,
  },
  {
    id: 'engagement-reels',
    title: 'Engagement Reels',
    shortDescription:
      'Refined storytelling for ring exchanges, intimate proposals, and milestone announcement evenings.',
    fullDescription:
      'Designed to announce your next chapter with poise—combining editorial portraits, family embraces, and subtle motion storytelling.',
    deliverables: [
      'Ring exchange & portrait reel',
      'Announcement-ready 9:16 edit',
      'Balanced skin tones & warm grade',
      'Priority 48-hour delivery option',
    ],
    turnaround: '3–4 business days',
    category: 'Engagement',
    image: '/images/prewedding.jpg',
  },
  {
    id: 'birthday-celebration-reels',
    title: 'Birthday Celebration Reels',
    shortDescription:
      'Chic, memorable coverage for milestone birthdays, intimate dinners, and curated private soirées.',
    fullDescription:
      'Whether it is a 1st birthday, 30th garden dinner, or 50th celebration, we capture genuine joy and styling details in an elevated editorial format.',
    deliverables: [
      'Decor, guests & cake-cutting highlights',
      'Trend-aware yet timeless pacing',
      '1–2 curated Instagram reels',
      'Shareable high-bitrate exports',
    ],
    turnaround: '3–4 business days',
    category: 'Birthdays',
    image: '/images/celebration.jpg',
  },
  {
    id: 'family-function-reels',
    title: 'Family Function Reels',
    shortDescription:
      'Heartfelt short films for anniversaries, housewarmings, naming ceremonies, and multi-generational gatherings.',
    fullDescription:
      'Thoughtful, unobtrusive filming that honours family traditions and preserves candid moments across generations.',
    deliverables: [
      'Discreet, respectful event coverage',
      'Story-first family highlight reel',
      'Natural dialogue & music blending',
      'Easy family WhatsApp & Instagram formats',
    ],
    turnaround: '4–5 business days',
    category: 'Family',
    image: '/images/celebration.jpg',
  },
  {
    id: 'business-promotional-reels',
    title: 'Business Promotional Reels',
    shortDescription:
      'Elevated brand films and founder stories designed to position your business as an industry leader.',
    fullDescription:
      'From boutique hotels and bridal couture houses to architectural studios, we translate your brand ethos into high-retention visual storytelling.',
    deliverables: [
      'Concept scripting & shot list',
      'Brand-aligned colour & typography',
      'Hook-driven 15–45s vertical edits',
      'Commercial usage rights',
    ],
    turnaround: '5–7 business days',
    category: 'Business',
    image: '/images/brand-reel.jpg',
    featured: true,
  },
  {
    id: 'instagram-marketing-reels',
    title: 'Instagram Marketing Reels',
    shortDescription:
      'Scroll-stopping, algorithm-smart short-form series built to grow organic reach and qualified enquiries.',
    fullDescription:
      'Combining creative direction, pacing psychology, and aesthetic polish so your Instagram feed looks cohesive while driving measurable engagement.',
    deliverables: [
      'Batch production & content calendar fit',
      'Trend adaptation tailored to your niche',
      'Custom cover frames for grid harmony',
      'Multiple hook variations',
    ],
    turnaround: '3–5 business days',
    category: 'Business',
    image: '/images/studio-bts.jpg',
  },
  {
    id: 'product-promotional-videos',
    title: 'Product Promotional Videos',
    shortDescription:
      'Tactile, sunlit product reels showcasing craftsmanship, texture, and luxury appeal in motion.',
    fullDescription:
      'Ideal for jewellery, skincare, fashion, and lifestyle labels seeking crisp macro visuals and effortless motion transitions.',
    deliverables: [
      'Styled tabletop & lifestyle setups',
      'Smooth macro & match-cut transitions',
      '9:16 Reels + 4:5 Feed formats',
      'Clean product-focused colour grade',
    ],
    turnaround: '4–6 business days',
    category: 'Business',
    image: '/images/brand-reel.jpg',
  },
  {
    id: 'event-highlight-videos',
    title: 'Event Highlight Videos',
    shortDescription:
      'Comprehensive narrative recaps for galas, pop-ups, corporate retreats, and luxury brand launches.',
    fullDescription:
      'A cohesive visual summary that captures the atmosphere, guest experience, and keynote moments—ready for press, LinkedIn, and Instagram.',
    deliverables: [
      'Full event atmosphere & speaker coverage',
      '60–90s signature highlight edit',
      'Vertical & widescreen aspect ratios',
      'Fast post-event turnaround',
    ],
    turnaround: '4–6 business days',
    category: 'Events',
    image: '/images/sangeet.jpg',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Weddings',
  'Haldi',
  'Mehendi',
  'Engagement',
  'Receptions',
  'Birthdays',
  'Business Promotions',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'ananya-kabir-udaipur',
    title: 'Ananya & Kabir — Courtyard Vows',
    category: 'Weddings',
    shortDescription:
      'A sunlit heritage palace wedding woven with vows, floral arches, and quiet stolen glances.',
    location: 'Udaipur, Rajasthan',
    duration: '0:48',
    aspectRatio: 'portrait',
    thumbnail: '/images/hero-wedding.jpg',
    videoPlaceholderNote:
      'Video placeholder — replace with your hosted MP4 or Instagram Reel embed URL.',
    instagramUrl: 'https://www.instagram.com/reel._zen/',
    credits: 'Shot & Graded by ReelZen Studio',
  },
  {
    id: 'sunlit-marigold-haldi',
    title: 'Sunlit Marigolds — The Haldi Morning',
    category: 'Haldi',
    shortDescription:
      'Floating jasmine petals, brass vessels, and unscripted family laughter under golden morning light.',
    location: 'Jaipur, Rajasthan',
    duration: '0:34',
    aspectRatio: 'portrait',
    thumbnail: '/images/haldi.jpg',
    videoPlaceholderNote:
      'Video placeholder — replace with your hosted MP4 or Instagram Reel embed URL.',
    instagramUrl: 'https://www.instagram.com/reel._zen/',
    credits: 'Shot & Edited by ReelZen Studio',
  },
  {
    id: 'atelier-henna-afternoon',
    title: 'Heirloom Henna — Mehendi Soirée',
    category: 'Mehendi',
    shortDescription:
      'Intricate bridal mehendi, champagne bangles, and acoustic folk melodies in a garden pavilion.',
    location: 'Alibaug, Maharashtra',
    duration: '0:39',
    aspectRatio: 'portrait',
    thumbnail: '/images/mehendi.jpg',
    videoPlaceholderNote:
      'Video placeholder — replace with your hosted MP4 or Instagram Reel embed URL.',
    instagramUrl: 'https://www.instagram.com/reel._zen/',
    credits: 'Shot & Graded by ReelZen Studio',
  },
  {
    id: 'sandstone-terrace-engagement',
    title: 'Rhea & Dev — Sandstone Terrace',
    category: 'Engagement',
    shortDescription:
      'An intimate ring exchange and editorial sunset portrait series overlooking the Aravalli hills.',
    location: 'Jodhpur, Rajasthan',
    duration: '0:42',
    aspectRatio: 'portrait',
    thumbnail: '/images/prewedding.jpg',
    videoPlaceholderNote:
      'Video placeholder — replace with your hosted MP4 or Instagram Reel embed URL.',
    instagramUrl: 'https://www.instagram.com/reel._zen/',
    credits: 'Directed by ReelZen Studio',
  },
  {
    id: 'champagne-chandeliers-reception',
    title: 'Under Warm Chandeliers — Sangeet Night',
    category: 'Receptions',
    shortDescription:
      'First dance choreography, champagne towers, and effortless transitions bathed in warm amber light.',
    location: 'Mumbai, Maharashtra',
    duration: '0:52',
    aspectRatio: 'portrait',
    thumbnail: '/images/sangeet.jpg',
    videoPlaceholderNote:
      'Video placeholder — replace with your hosted MP4 or Instagram Reel embed URL.',
    instagramUrl: 'https://www.instagram.com/reel._zen/',
    credits: 'Multi-Cam Reel Production',
  },
  {
    id: 'linen-taper-birthday-soiree',
    title: 'Thirty in Ivory — Garden Milestone Dinner',
    category: 'Birthdays',
    shortDescription:
      'Long linen tables, handwritten menus, and candid toasts celebrating a milestone 30th birthday.',
    location: 'Goa',
    duration: '0:31',
    aspectRatio: 'portrait',
    thumbnail: '/images/celebration.jpg',
    videoPlaceholderNote:
      'Video placeholder — replace with your hosted MP4 or Instagram Reel embed URL.',
    instagramUrl: 'https://www.instagram.com/reel._zen/',
    credits: 'Lifestyle Event Reel',
  },
  {
    id: 'travertine-atelier-campaign',
    title: 'Maison Lumière — Product Launch Reel',
    category: 'Business Promotions',
    shortDescription:
      'Tactile skincare and fine jewellery textures filmed in natural shadow play for a seasonal campaign.',
    location: 'Studio Production',
    duration: '0:28',
    aspectRatio: 'portrait',
    thumbnail: '/images/brand-reel.jpg',
    videoPlaceholderNote:
      'Video placeholder — replace with your hosted MP4 or Instagram Reel embed URL.',
    instagramUrl: 'https://www.instagram.com/reel._zen/',
    credits: 'Commercial Creative Direction',
  },
  {
    id: 'behind-the-lens-heritage',
    title: 'Heritage Couture — Brand Film & BTS',
    category: 'Business Promotions',
    shortDescription:
      'A behind-the-scenes look at crafting luxury bridal campaigns with natural light and fluid motion.',
    location: 'New Delhi',
    duration: '0:45',
    aspectRatio: 'landscape',
    thumbnail: '/images/studio-bts.jpg',
    videoPlaceholderNote:
      'Video placeholder — replace with your hosted MP4 or Instagram Reel embed URL.',
    instagramUrl: 'https://www.instagram.com/reel._zen/',
    credits: 'Brand Story Production',
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'standard',
    name: 'Standard Package',
    tagline: 'For simple celebrations and essential reel coverage.',
    pricePlaceholder: 'Starting at ₹____',
    features: [
      'Event coverage',
      'Essential cinematic reels',
      'Professional editing',
      'Music synchronization',
      'Colour correction',
      'Social media-ready format',
    ],
  },
  {
    id: 'medium',
    name: 'Medium Package',
    tagline: 'For customers who want more creative coverage and storytelling.',
    pricePlaceholder: 'Starting at ₹____',
    recommended: true,
    features: [
      'Extended event coverage',
      'Multiple cinematic reels',
      'Creative transitions',
      'Professional colour grading',
      'Trend-based editing',
      'Multiple video formats',
      'Priority editing',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Package',
    tagline: 'For customers who want a complete premium creative experience.',
    pricePlaceholder: 'Starting at ₹____',
    features: [
      'Comprehensive event coverage',
      'Multiple cinematic reels',
      'Creative storytelling',
      'Advanced editing',
      'Premium colour grading',
      'Special highlight video',
      'Multiple social media formats',
      'Priority delivery',
      'Personalised creative direction',
    ],
  },
];

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Editorial Storytelling First',
    description:
      'We never rely on repetitive templates. Every celebration or brand campaign is directed with a distinct narrative arc.',
  },
  {
    number: '02',
    title: 'Cinema-Grade Colour & Sound',
    description:
      'Warm skin tones, balanced highlights, and bespoke audio mixing that make your reels look and sound like luxury cinema.',
  },
  {
    number: '03',
    title: 'Built for Modern Social Platforms',
    description:
      'Framing, pacing, and hook structure tailored specifically for Instagram Reels without sacrificing timeless elegance.',
  },
  {
    number: '04',
    title: 'Discreet, Reliable Presence',
    description:
      'We blend seamlessly into intimate family ceremonies and high-profile events while delivering punctually every time.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Every single reel felt like a short film from an international magazine. They captured quiet moments with our grandparents that we will treasure forever.',
    clientName: 'Meera & Siddharth',
    eventType: '3-Day Destination Wedding',
    location: 'Udaipur',
  },
  {
    id: 't2',
    quote:
      'Our Haldi and Sangeet reels were ready before we even unpacked from the wedding. The colour grading and music transitions were effortlessly classy.',
    clientName: 'Aarohi Kapoor',
    eventType: 'Haldi & Sangeet Coverage',
    location: 'Mumbai',
  },
  {
    id: 't3',
    quote:
      'Partnering with the studio for our bridal couture launch elevated our entire Instagram presence. Enquiries doubled within the first two weeks.',
    clientName: 'Nandini Verma, Atelier N',
    eventType: 'Brand & Product Reels',
    location: 'New Delhi',
  },
];

export const EVENT_TYPES = [
  'Wedding Cinematic Reels',
  'Pre-Wedding Reels',
  'Haldi Ceremony',
  'Mehendi Ceremony',
  'Sangeet & Reception',
  'Engagement',
  'Birthday Celebration',
  'Family Function',
  'Business / Brand Promotion',
  'Product Promotional Video',
  'Event Highlight Video',
  'Custom Multi-Event Coverage',
];
