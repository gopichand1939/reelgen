import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Play,
  Check,
  Sparkles,
  Quote,
  Maximize2,
} from 'lucide-react';
import { InstagramIcon } from '../components/InstagramIcon';
import { PageSEO } from '../components/PageSEO';
import { SectionHeading } from '../components/SectionHeading';
import { VideoPreviewModal } from '../components/VideoPreviewModal';
import { ServiceDetailModal } from '../components/ServiceDetailModal';
import { ServiceFolders } from '../components/ServiceFolders';
import { ImageLightboxModal, type LightboxImage } from '../components/ImageLightboxModal';
import {
  BRAND_CONFIG,
  HERO_CONTENT,
  PACKAGES,
  PORTFOLIO_ITEMS,
  TESTIMONIALS,
  WHY_CHOOSE_US,
} from '../data/siteData';
import type { PortfolioItem, ServiceItem } from '../types';

const EVENT_CATEGORIES_PREVIEW = [
  {
    name: 'Car & Bike Delivery',
    subtitle: 'Showroom unveils & same-day reels',
    image: '/images/car-delivery.jpg',
  },
  {
    name: 'Weddings',
    subtitle: 'Full ceremony folder & vows',
    image: '/images/hero-wedding.jpg',
  },
  {
    name: 'Interior Shoot',
    subtitle: 'Architectural & villa walkthroughs',
    image: '/images/interior-shoot.jpg',
  },
  {
    name: 'Restaurant',
    subtitle: 'Dish pours, ambience & brand reach',
    image: '/images/restaurant-reel.jpg',
  },
];

export function HomePage() {
  const [selectedReel, setSelectedReel] = useState<PortfolioItem | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const featuredReels = PORTFOLIO_ITEMS.slice(0, 4);

  const lightboxImages: LightboxImage[] = featuredReels.map((item) => ({
    src: item.thumbnail,
    title: item.title,
    caption: `${item.category} · ${item.location}`,
  }));

  return (
    <>
      <PageSEO
        title={`${BRAND_CONFIG.name} | Cinematic Wedding & Event Reels Agency`}
        description="We turn your celebrations, special moments and brand stories into cinematic reels worth remembering."
      />

      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[78svh] flex-col justify-between overflow-hidden bg-[#F5F2FF] sm:min-h-[86vh] sm:flex-row sm:items-center">
        <img
          src={HERO_CONTENT.heroImage}
          alt={HERO_CONTENT.heroImageAlt}
          className="absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-center"
        />
        {/* REELZEN Logo-Themed Violet & Lavender Gradient Wash */}
        <div className="pointer-events-none absolute -left-24 top-8 h-96 w-96 rounded-full bg-[#8B5CF6]/25 blur-3xl" />
        <div className="pointer-events-none absolute left-32 bottom-6 h-80 w-80 rounded-full bg-[#A855F7]/20 blur-3xl" />
        <div className="pointer-events-none absolute right-10 top-12 h-72 w-72 rounded-full bg-[#7C3AED]/15 blur-3xl" />
        {/* Mobile: lavender-violet top & bottom edge fades keeping center subject clear; Desktop: violet-lavender left-side gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#EDE9FE]/92 via-[#7C3AED]/10 via-50% to-[#F5F2FF]/92 sm:bg-gradient-to-r sm:from-[#EDE9FE]/95 sm:via-[#F3E8FF]/70 sm:via-45% sm:to-[#7C3AED]/10" />
        <div className="absolute inset-0 hidden bg-gradient-to-t from-[#F5F2FF]/45 via-transparent to-transparent sm:block" />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 pb-6 pt-6 sm:block sm:flex-none sm:px-8 sm:py-24 lg:py-32">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/45 bg-[#FAFAFC]/88 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#6D28D9] backdrop-blur-sm sm:gap-2 sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.22em]">
              <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              {HERO_CONTENT.eyebrow}
            </span>

            <h1 className="mt-3 font-serif text-3xl font-semibold leading-[1.08] tracking-tight text-[#181520] sm:mt-6 sm:text-5xl lg:text-6xl">
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-[#4B4658] sm:mt-6 sm:text-lg">
              {HERO_CONTENT.subheadline}
            </p>
          </div>

          {/* On mobile: pushed to the bottom with small compact buttons so the banner subject stays unobstructed */}
          <div className="mt-36 flex flex-wrap items-center gap-2 sm:mt-9 sm:gap-3.5">
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#181520] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#FAFAFC] transition-all hover:bg-[#2D2442] hover:shadow-md sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.15em]"
            >
              Explore Our Work
              <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
            </Link>
            <Link
              to="/packages"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#181520]/25 bg-[#FAFAFC]/92 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#181520] backdrop-blur-sm transition-all hover:border-[#8B5CF6] hover:bg-[#FAFAFC] sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.15em]"
            >
              View Packages
            </Link>
            <Link
              to="/booking"
              className="inline-flex items-center justify-center gap-1 rounded-full border border-[#6D28D9]/40 bg-[#6D28D9] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.12em] text-white shadow-sm transition-all hover:bg-[#5B21B6] sm:gap-1.5 sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.15em]"
            >
              Book Your Event
              <ArrowUpRight className="h-3 w-3 sm:h-4 sm:w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. BRAND INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#DDD5F3] bg-[#EBE5FA] shadow-[0_20px_50px_-24px_rgba(35,32,29,0.2)]">
              <img
                src="/images/studio-bts.jpg"
                alt="Cinematographer capturing a luxury wedding reel in natural light"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="The Creative Studio"
              title="Instant Reels. Cinematic Memories."
              description={`${BRAND_CONFIG.quote} We shoot with the latest iPhone and cinema-grade stabilisation—delivering instant, refined reels for weddings, car & bike deliveries, interiors, restaurants, birthdays, and brands.`}
            />
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#DDD5F3] pt-8 sm:gap-5">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#181520] sm:text-3xl">4K</p>
                <p className="mt-1 text-[11px] text-[#6E6880] sm:text-xs">Latest iPhone Cinema</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#181520] sm:text-3xl">7</p>
                <p className="mt-1 text-[11px] text-[#6E6880] sm:text-xs">Dedicated Reel Folders</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#181520] sm:text-3xl">24h</p>
                <p className="mt-1 text-[11px] text-[#6E6880] sm:text-xs">Instant Delivery Option</p>
              </div>
            </div>
            <div className="mt-8 flex items-center gap-5">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#181520] underline decoration-[#8B5CF6] decoration-1 underline-offset-8 transition-colors hover:text-[#6D28D9]"
              >
                Read Our Story
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E6880] transition-colors hover:text-[#181520]"
              >
                <InstagramIcon className="h-4 w-4 text-[#6D28D9]" />
                {BRAND_CONFIG.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR CREATIVE SERVICES (Folder-based Categories) */}
      <section className="border-y border-[#DDD5F3]/70 bg-gradient-to-br from-[#F3EEFF]/75 via-[#FAFAFC]/85 to-[#EDE9FE]/75 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Our Creative Folders"
              title="Tap Any Folder to Explore Events."
              description="From Wedding ceremonies (inside the Wedding & Marriage folder) to Car & Bike Deliveries, Interior Shoots, Restaurants, and Birthdays—every category is organised cleanly."
            />
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#DDD5F3] bg-[#FAFAFC] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#181520] transition-colors hover:border-[#8B5CF6]"
            >
              View Services Page
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-12">
            <ServiceFolders />
          </div>
        </div>
      </section>

      {/* 4. FEATURED WEDDING & EVENT REELS */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Featured Productions"
          title="Stories Framed in Motion."
          description="Explore a selection of our signature wedding, ceremony, and editorial reels. Click any reel to preview or inspect the gallery."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredReels.map((item, idx) => (
            <article
              key={item.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#DDD5F3] bg-[#F5F2FF] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#EBE5FA]">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181520]/65 via-transparent to-transparent" />

                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${item.title} in lightbox`}
                  className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#FAFAFC]/85 text-[#181520] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedReel(item)}
                  aria-label={`Watch ${item.title}`}
                  className="absolute left-1/2 top-1/2 flex h-13 w-13 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FAFAFC]/80 bg-[#FAFAFC]/90 text-[#181520] shadow-md transition-transform duration-300 group-hover:scale-110"
                >
                  <Play className="ml-0.5 h-5 w-5 fill-[#181520]" />
                </button>

                <div className="absolute bottom-4 left-4 right-4 text-[#FAFAFC]">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#EBE5FA]">
                    {item.category} · {item.duration}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-semibold leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>
              <div className="flex items-center justify-between bg-[#FAFAFC] px-4 py-3.5">
                <span className="text-xs text-[#6E6880]">{item.location}</span>
                <button
                  type="button"
                  onClick={() => setSelectedReel(item)}
                  className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#6D28D9] hover:text-[#181520]"
                >
                  Watch Reel
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 rounded-full bg-[#181520] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FAFAFC] transition-colors hover:bg-[#2D2442]"
          >
            Explore Full Portfolio
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 5. EVENT CATEGORIES */}
      <section className="border-y border-[#DDD5F3]/70 bg-gradient-to-tr from-[#EDE9FE]/70 via-[#FAFAFC]/80 to-[#F3EEFF]/75 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Event Categories"
            title="Tailored Aesthetics for Every Occasion."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EVENT_CATEGORIES_PREVIEW.map((cat) => (
              <Link
                key={cat.name}
                to={`/portfolio?category=${encodeURIComponent(cat.name)}`}
                className="group relative overflow-hidden rounded-2xl border border-[#DDD5F3] bg-[#FAFAFC] p-3 transition-all hover:-translate-y-1 hover:border-[#8B5CF6]"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#EBE5FA]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="px-2 pb-2 pt-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl font-semibold text-[#181520]">
                      {cat.name}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 text-[#6D28D9] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-1 text-xs text-[#6E6880]">{cat.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Crafted Like a Studio, Felt Like a Memory."
          description="We combine creative direction, refined post-production, and social-first pacing so your moments stand apart."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((pillar) => (
            <div
              key={pillar.number}
              className="rounded-2xl border border-[#DDD5F3]/80 bg-[#F5F2FF]/60 p-7 transition-colors hover:border-[#8B5CF6]/70 hover:bg-[#F5F2FF]"
            >
              <span className="font-serif text-3xl font-semibold text-[#8B5CF6]">
                {pillar.number}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#181520]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B4658]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. MARRIAGE PACKAGES PREVIEW */}
      <section className="border-y border-[#DDD5F3]/70 bg-gradient-to-br from-[#F3EEFF]/70 via-[#FAFAFC]/85 to-[#EDE9FE]/75 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Marriage &amp; Wedding Packages Only"
            title="Curated Tiers for Marriage Celebrations."
            description="Standard, Medium, and Premium packages apply exclusively to Marriage &amp; Wedding coverage. For Car &amp; Bike Deliveries, Interiors, Restaurants, Birthdays, and Brand Reels, contact us directly on WhatsApp."
          />

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 ${
                  pkg.recommended
                    ? 'border-[#8B5CF6] bg-[#FAFAFC] shadow-[0_20px_50px_-24px_rgba(154,121,68,0.28)]'
                    : 'border-[#DDD5F3] bg-[#FAFAFC]'
                }`}
              >
                {pkg.recommended && (
                  <span className="absolute -top-3.5 left-8 rounded-full border border-[#8B5CF6]/60 bg-[#EBE5FA] px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#181520]">
                    Recommended
                  </span>
                )}

                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#181520]">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#6E6880]">{pkg.tagline}</p>

                  <div className="my-6 border-y border-[#EBE5FA] py-4">
                    <p className="font-serif text-2xl font-semibold text-[#6D28D9]">
                      {pkg.pricePlaceholder}
                    </p>
                  </div>

                  <ul className="space-y-3">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[#4B4658]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/booking?event=${encodeURIComponent('Wedding & Marriage (Full or Sub-Events)')}&package=${encodeURIComponent(
                    pkg.recommended ? `${pkg.name} (Recommended)` : pkg.name
                  )}`}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-medium uppercase tracking-[0.15em] transition-colors ${
                    pkg.recommended
                      ? 'bg-[#181520] text-[#FAFAFC] hover:bg-[#2D2442]'
                      : 'border border-[#DDD5F3] bg-[#F5F2FF] text-[#181520] hover:border-[#8B5CF6] hover:bg-[#EBE5FA]'
                  }`}
                >
                  Enquire Now
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#181520] underline decoration-[#8B5CF6] underline-offset-8 hover:text-[#6D28D9]"
            >
              Compare Packages &amp; Custom Options
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. CUSTOMER TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          eyebrow="Client Words"
          title="Trusted by Couples &amp; Creative Brands."
        />

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.id}
              className="flex flex-col justify-between rounded-2xl border border-[#DDD5F3] bg-[#F5F2FF]/60 p-8"
            >
              <div>
                <Quote className="h-6 w-6 text-[#8B5CF6]" />
                <p className="mt-4 font-serif text-xl italic leading-relaxed text-[#181520]">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-6 border-t border-[#DDD5F3] pt-4">
                <p className="text-sm font-semibold text-[#181520]">{t.clientName}</p>
                <p className="text-xs text-[#6E6880]">
                  {t.eventType} · {t.location}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 9. FINAL BOOKING CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#DDD5F3] bg-gradient-to-br from-[#F3EEFF]/85 via-[#FAFAFC]/85 to-[#E9D5FF]/80 px-6 py-16 text-center sm:px-12 lg:py-20">
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6D28D9]">
            Reserve Your Dates
          </span>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl font-semibold text-[#181520] sm:text-5xl">
            Let&apos;s Craft Something Unforgettable Together.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#4B4658] sm:text-base">
            We accept a limited number of weddings and brand productions each month to ensure
            personalised creative direction for every client.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 rounded-full bg-[#181520] px-8 py-4 text-xs font-medium uppercase tracking-[0.15em] text-[#FAFAFC] transition-colors hover:bg-[#2D2442]"
            >
              Book Your Event
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#181520]/20 bg-[#FAFAFC] px-8 py-4 text-xs font-medium uppercase tracking-[0.15em] text-[#181520] transition-colors hover:border-[#8B5CF6]"
            >
              Contact Studio
            </Link>
          </div>
        </div>
      </section>

      {/* Modals */}
      <VideoPreviewModal item={selectedReel} onClose={() => setSelectedReel(null)} />
      <ServiceDetailModal service={selectedService} onClose={() => setSelectedService(null)} />
      <ImageLightboxModal
        images={lightboxImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
