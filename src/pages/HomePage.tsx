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
import { ImageLightboxModal, type LightboxImage } from '../components/ImageLightboxModal';
import {
  BRAND_CONFIG,
  HERO_CONTENT,
  PACKAGES,
  PORTFOLIO_ITEMS,
  SERVICES,
  TESTIMONIALS,
  WHY_CHOOSE_US,
} from '../data/siteData';
import type { PortfolioItem, ServiceItem } from '../types';

const EVENT_CATEGORIES_PREVIEW = [
  {
    name: 'Weddings',
    subtitle: 'Vows, grandeur & timeless emotion',
    image: '/images/hero-wedding.jpg',
  },
  {
    name: 'Haldi',
    subtitle: 'Sunlit marigolds & candid joy',
    image: '/images/haldi.jpg',
  },
  {
    name: 'Mehendi',
    subtitle: 'Intricate artistry & afternoon grace',
    image: '/images/mehendi.jpg',
  },
  {
    name: 'Business Promotions',
    subtitle: 'Editorial brand & product films',
    image: '/images/brand-reel.jpg',
  },
];

export function HomePage() {
  const [selectedReel, setSelectedReel] = useState<PortfolioItem | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const featuredServices = SERVICES.filter((s) => s.featured).slice(0, 6);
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
      <section className="relative flex min-h-[82svh] flex-col justify-between overflow-hidden bg-[#F5EFE6] sm:min-h-[86vh] sm:flex-row sm:items-center">
        <img
          src={HERO_CONTENT.heroImage}
          alt={HERO_CONTENT.heroImageAlt}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Soft light-green, warm-yellow & ivory gradient blur wash */}
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#DCE9D5]/40 blur-3xl" />
        <div className="pointer-events-none absolute left-28 bottom-10 h-72 w-72 rounded-full bg-[#F7E9BD]/40 blur-3xl" />
        {/* Mobile: light top & bottom edge fades only so center couple stays crystal clear; Desktop: left-side fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F4F7EF]/90 via-transparent via-45% to-[#FAF7F2]/90 sm:bg-gradient-to-r sm:from-[#F4F7EF]/88 sm:via-[#FAF3DC]/45 sm:via-45% sm:to-transparent" />
        <div className="absolute inset-0 hidden bg-gradient-to-t from-[#FAF7F2]/35 via-transparent to-transparent sm:block" />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 pb-6 pt-6 sm:block sm:flex-none sm:px-8 sm:py-24 lg:py-32">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B6935A]/45 bg-[#FAF7F2]/88 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9A7944] backdrop-blur-sm sm:gap-2 sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.22em]">
              <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              {HERO_CONTENT.eyebrow}
            </span>

            <h1 className="mt-3 font-serif text-3xl font-semibold leading-[1.08] tracking-tight text-[#23201D] sm:mt-6 sm:text-5xl lg:text-6xl">
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-[#4A443E] sm:mt-6 sm:text-lg">
              {HERO_CONTENT.subheadline}
            </p>
          </div>

          {/* On mobile: pushed to the bottom with small compact buttons so the banner couple stays unobstructed */}
          <div className="mt-44 flex flex-wrap items-center gap-2 sm:mt-9 sm:gap-3.5">
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#23201D] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#FAF7F2] transition-all hover:bg-[#3A342F] hover:shadow-md sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.15em]"
            >
              Explore Our Work
              <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
            </Link>
            <Link
              to="/packages"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#23201D]/25 bg-[#FAF7F2]/92 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#23201D] backdrop-blur-sm transition-all hover:border-[#B6935A] hover:bg-[#FAF7F2] sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.15em]"
            >
              View Packages
            </Link>
            <Link
              to="/booking"
              className="inline-flex items-center justify-center gap-1 rounded-full border border-[#B6935A]/55 bg-[#EAE0D0]/92 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#23201D] backdrop-blur-sm transition-all hover:bg-[#DFD3C0] sm:gap-1.5 sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.15em]"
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
            <div className="overflow-hidden rounded-2xl border border-[#DFD3C0] bg-[#EAE0D0] shadow-[0_20px_50px_-24px_rgba(35,32,29,0.2)]">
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
              title="Where Cinema Meets Modern Social Storytelling."
              description={`${BRAND_CONFIG.name} is a dedicated short-form video and event reels production agency. Designed for couples, families, and forward-thinking brands, we craft vertical films that carry the poise of editorial cinema and the immediacy of modern social media.`}
            />
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#DFD3C0] pt-8 sm:gap-5">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#23201D] sm:text-3xl">9:16</p>
                <p className="mt-1 text-[11px] text-[#6E5D4F] sm:text-xs">Vertical Cinema Masters</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#23201D] sm:text-3xl">12+</p>
                <p className="mt-1 text-[11px] text-[#6E5D4F] sm:text-xs">Specialised Reel Formats</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-[#23201D] sm:text-3xl">48h</p>
                <p className="mt-1 text-[11px] text-[#6E5D4F] sm:text-xs">Priority Sneak-Peek Option</p>
              </div>
            </div>
            <div className="mt-8 flex items-center gap-5">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#23201D] underline decoration-[#B6935A] decoration-1 underline-offset-8 transition-colors hover:text-[#9A7944]"
              >
                Read Our Story
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E5D4F] transition-colors hover:text-[#23201D]"
              >
                <InstagramIcon className="h-4 w-4 text-[#9A7944]" />
                {BRAND_CONFIG.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR CREATIVE SERVICES */}
      <section className="border-y border-[#DFD3C0]/70 bg-gradient-to-br from-[#EEF3E8]/75 via-[#FAF7F2]/85 to-[#F9F0D8]/75 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Our Creative Services"
              title="Curated Reel Production for Every Milestone."
              description="From multi-day destination weddings to refined brand campaigns, each production is tailored to the mood and rhythm of your story."
            />
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#DFD3C0] bg-[#FAF7F2] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#23201D] transition-colors hover:border-[#B6935A]"
            >
              View All 12 Services
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#DFD3C0]/80 bg-[#FAF7F2] transition-all duration-300 hover:-translate-y-1 hover:border-[#B6935A]/60 hover:shadow-[0_18px_40px_-20px_rgba(35,32,29,0.16)]"
              >
                <div className="relative h-60 overflow-hidden bg-[#EAE0D0]">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#FAF7F2]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9A7944] backdrop-blur-sm">
                    {service.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#23201D]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A443E]">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#EAE0D0]">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#23201D] transition-colors hover:text-[#9A7944]"
                    >
                      View Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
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
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#DFD3C0] bg-[#F5EFE6] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE0D0]">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#23201D]/65 via-transparent to-transparent" />

                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${item.title} in lightbox`}
                  className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF7F2]/85 text-[#23201D] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedReel(item)}
                  aria-label={`Watch ${item.title}`}
                  className="absolute left-1/2 top-1/2 flex h-13 w-13 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FAF7F2]/80 bg-[#FAF7F2]/90 text-[#23201D] shadow-md transition-transform duration-300 group-hover:scale-110"
                >
                  <Play className="ml-0.5 h-5 w-5 fill-[#23201D]" />
                </button>

                <div className="absolute bottom-4 left-4 right-4 text-[#FAF7F2]">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#EAE0D0]">
                    {item.category} · {item.duration}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-semibold leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>
              <div className="flex items-center justify-between bg-[#FAF7F2] px-4 py-3.5">
                <span className="text-xs text-[#6E5D4F]">{item.location}</span>
                <button
                  type="button"
                  onClick={() => setSelectedReel(item)}
                  className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#9A7944] hover:text-[#23201D]"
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
            className="inline-flex items-center gap-2 rounded-full bg-[#23201D] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF7F2] transition-colors hover:bg-[#3A342F]"
          >
            Explore Full Portfolio
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 5. EVENT CATEGORIES */}
      <section className="border-y border-[#DFD3C0]/70 bg-gradient-to-tr from-[#F8F0D8]/70 via-[#FAF7F2]/80 to-[#ECF2E6]/75 py-20 lg:py-24">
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
                className="group relative overflow-hidden rounded-2xl border border-[#DFD3C0] bg-[#FAF7F2] p-3 transition-all hover:-translate-y-1 hover:border-[#B6935A]"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#EAE0D0]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="px-2 pb-2 pt-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl font-semibold text-[#23201D]">
                      {cat.name}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 text-[#9A7944] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-1 text-xs text-[#6E5D4F]">{cat.subtitle}</p>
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
              className="rounded-2xl border border-[#DFD3C0]/80 bg-[#F5EFE6]/60 p-7 transition-colors hover:border-[#B6935A]/70 hover:bg-[#F5EFE6]"
            >
              <span className="font-serif text-3xl font-semibold text-[#B6935A]">
                {pillar.number}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#23201D]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4A443E]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. PACKAGE PREVIEWS */}
      <section className="border-y border-[#DFD3C0]/70 bg-gradient-to-br from-[#ECF2E6]/70 via-[#FAF7F2]/85 to-[#F8EED3]/75 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Pricing & Packages"
            title="Transparent Tiers for Every Celebration."
            description="Choose a curated package or request a bespoke multi-day production quote tailored to your itinerary."
          />

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 ${
                  pkg.recommended
                    ? 'border-[#B6935A] bg-[#FAF7F2] shadow-[0_20px_50px_-24px_rgba(154,121,68,0.28)]'
                    : 'border-[#DFD3C0] bg-[#FAF7F2]'
                }`}
              >
                {pkg.recommended && (
                  <span className="absolute -top-3.5 left-8 rounded-full border border-[#B6935A]/60 bg-[#EAE0D0] px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#23201D]">
                    Recommended
                  </span>
                )}

                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#23201D]">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#6E5D4F]">{pkg.tagline}</p>

                  <div className="my-6 border-y border-[#EAE0D0] py-4">
                    <p className="font-serif text-2xl font-semibold text-[#9A7944]">
                      {pkg.pricePlaceholder}
                    </p>
                  </div>

                  <ul className="space-y-3">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[#4A443E]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7944]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/booking?package=${encodeURIComponent(
                    pkg.recommended ? `${pkg.name} (Recommended)` : pkg.name
                  )}`}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-medium uppercase tracking-[0.15em] transition-colors ${
                    pkg.recommended
                      ? 'bg-[#23201D] text-[#FAF7F2] hover:bg-[#3A342F]'
                      : 'border border-[#DFD3C0] bg-[#F5EFE6] text-[#23201D] hover:border-[#B6935A] hover:bg-[#EAE0D0]'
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
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#23201D] underline decoration-[#B6935A] underline-offset-8 hover:text-[#9A7944]"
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
              className="flex flex-col justify-between rounded-2xl border border-[#DFD3C0] bg-[#F5EFE6]/60 p-8"
            >
              <div>
                <Quote className="h-6 w-6 text-[#B6935A]" />
                <p className="mt-4 font-serif text-xl italic leading-relaxed text-[#23201D]">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-6 border-t border-[#DFD3C0] pt-4">
                <p className="text-sm font-semibold text-[#23201D]">{t.clientName}</p>
                <p className="text-xs text-[#6E5D4F]">
                  {t.eventType} · {t.location}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 9. FINAL BOOKING CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#DFD3C0] bg-gradient-to-br from-[#E7EFE1]/85 via-[#F7F1E2]/85 to-[#F5E8C8]/80 px-6 py-16 text-center sm:px-12 lg:py-20">
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9A7944]">
            Reserve Your Dates
          </span>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl font-semibold text-[#23201D] sm:text-5xl">
            Let&apos;s Craft Something Unforgettable Together.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#4A443E] sm:text-base">
            We accept a limited number of weddings and brand productions each month to ensure
            personalised creative direction for every client.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 rounded-full bg-[#23201D] px-8 py-4 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF7F2] transition-colors hover:bg-[#3A342F]"
            >
              Book Your Event
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#23201D]/20 bg-[#FAF7F2] px-8 py-4 text-xs font-medium uppercase tracking-[0.15em] text-[#23201D] transition-colors hover:border-[#B6935A]"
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
