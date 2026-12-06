import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Sparkles,
  MessageCircle,
} from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceFolders } from '../components/ServiceFolders';
import {
  BRAND_CONFIG,
  HERO_CONTENT,
  PACKAGES,
} from '../data/siteData';

export function HomePage() {
  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    BRAND_CONFIG.whatsappDefaultMessage
  )}`;

  return (
    <>
      <PageSEO
        title={`${BRAND_CONFIG.name} | ${BRAND_CONFIG.tagline}`}
        description="Instant reels and cinematic memories shot on the latest iPhone — weddings, car & bike deliveries, interiors, restaurants, birthdays, and brands."
      />

      {/* 1. SIMPLE HERO */}
      <section className="relative flex min-h-[68svh] flex-col justify-between overflow-hidden bg-[#F5F2FF] sm:min-h-[72vh] sm:flex-row sm:items-center">
        <img
          src={HERO_CONTENT.heroImage}
          alt={HERO_CONTENT.heroImageAlt}
          className="absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-center"
        />
        <div className="pointer-events-none absolute -left-24 top-8 hidden h-96 w-96 rounded-full bg-[#8B5CF6]/25 blur-3xl sm:block" />
        <div className="pointer-events-none absolute left-32 bottom-6 hidden h-80 w-80 rounded-full bg-[#A855F7]/20 blur-3xl sm:block" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#EDE9FE]/92 via-[#7C3AED]/10 via-50% to-[#F5F2FF]/92 sm:bg-gradient-to-r sm:from-[#EDE9FE]/95 sm:via-[#F3E8FF]/70 sm:via-45% sm:to-[#7C3AED]/10" />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 pb-6 pt-6 sm:block sm:flex-none sm:px-8 sm:py-16">
          <div className="max-w-xl animate-fade-up">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/45 bg-[#FAFAFC]/90 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#6D28D9] sm:px-4 sm:py-1.5 sm:text-[11px]">
              <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              {HERO_CONTENT.eyebrow}
            </span>

            <h1 className="mt-3 font-serif text-3xl font-semibold leading-[1.08] tracking-tight text-[#181520] sm:mt-5 sm:text-5xl lg:text-6xl">
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-2.5 max-w-lg text-xs leading-relaxed text-[#4B4658] sm:mt-4 sm:text-base">
              {HERO_CONTENT.subheadline}
            </p>
          </div>

          <div className="mt-28 flex flex-wrap items-center gap-2 sm:mt-7 sm:gap-3">
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#181520] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#FAFAFC] transition-colors hover:bg-[#2D2442] sm:px-6 sm:py-3 sm:text-xs"
            >
              Our Work
              <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
            </Link>
            <Link
              to="/packages"
              className="inline-flex items-center justify-center rounded-full border border-[#181520]/25 bg-[#FAFAFC]/92 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#181520] transition-colors hover:border-[#8B5CF6] sm:px-6 sm:py-3 sm:text-xs"
            >
              Packages
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#6D28D9] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.12em] text-white shadow-sm transition-colors hover:bg-[#5B21B6] sm:px-6 sm:py-3 sm:text-xs"
            >
              <MessageCircle className="h-3 w-3 sm:h-4 sm:w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* 2. SERVICE FOLDERS */}
      <section className="border-y border-[#DDD5F3]/70 bg-gradient-to-br from-[#F3EEFF]/75 via-[#FAFAFC]/85 to-[#EDE9FE]/75 py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            align="left"
            eyebrow="What We Shoot"
            title="Tap a Folder to View Events."
            description="Click Wedding &amp; Marriage or any category to view events inside."
          />
          <div className="mt-7">
            <ServiceFolders />
          </div>
        </div>
      </section>

      {/* 3. MARRIAGE PACKAGES */}
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
        <SectionHeading
          eyebrow="Marriage Packages Only"
          title="Standard, Medium &amp; Premium."
          description="For Car &amp; Bike Deliveries, Interiors, Restaurants &amp; Birthdays, message us directly on WhatsApp."
        />

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative flex flex-col justify-between rounded-2xl border p-6 ${
                pkg.recommended
                  ? 'border-[#8B5CF6] bg-[#FAFAFC] shadow-[0_14px_34px_-18px_rgba(109,40,217,0.22)]'
                  : 'border-[#DDD5F3] bg-[#FAFAFC]'
              }`}
            >
              {pkg.recommended && (
                <span className="absolute -top-3 left-6 rounded-full border border-[#8B5CF6]/50 bg-[#EBE5FA] px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#181520]">
                  Recommended
                </span>
              )}

              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#181520]">{pkg.name}</h3>
                <p className="mt-1 font-serif text-xl font-semibold text-[#6D28D9]">
                  {pkg.pricePlaceholder}
                </p>
                <ul className="mt-4 space-y-2 border-t border-[#EBE5FA] pt-4">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs text-[#4B4658] sm:text-sm">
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
                className={`mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                  pkg.recommended
                    ? 'bg-[#6D28D9] text-white hover:bg-[#5B21B6]'
                    : 'border border-[#DDD5F3] bg-[#F5F2FF] text-[#181520] hover:border-[#8B5CF6]'
                }`}
              >
                Enquire Now
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
