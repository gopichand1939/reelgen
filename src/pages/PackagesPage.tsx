import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowUpRight, Sparkles, SlidersHorizontal } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { SectionHeading } from '../components/SectionHeading';
import { BRAND_CONFIG, PACKAGES } from '../data/siteData';

export function PackagesPage() {
  const [selectedTier, setSelectedTier] = useState<string>('medium');

  return (
    <>
      <PageSEO
        title={`Marriage Packages | ${BRAND_CONFIG.name}`}
        description="Standard, Medium (Recommended), and Premium packages exclusively for Marriage & Wedding reel coverage, plus direct WhatsApp quotes for other shoots."
      />

      <section className="border-b border-[#DDD5F3]/70 bg-[#F5F2FF]/70 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Marriage &amp; Wedding Packages Only"
            title="Exclusive Tiers for Marriage Celebrations."
            description="Our Standard, Medium, and Premium packages are structured exclusively for Marriage &amp; Wedding coverage. For Car &amp; Bike Deliveries, Interiors, Restaurants, Birthdays, or Brand Reels, message us directly on WhatsApp."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-3">
          {PACKAGES.map((pkg) => {
            const isSelected = selectedTier === pkg.id;
            return (
              <div
                key={pkg.id}
                onClick={() => setSelectedTier(pkg.id)}
                className={`relative flex cursor-pointer flex-col justify-between rounded-2xl border p-8 transition-all duration-300 sm:p-9 ${
                  pkg.recommended
                    ? 'border-[#8B5CF6] bg-[#FAFAFC] shadow-[0_24px_60px_-24px_rgba(154,121,68,0.3)]'
                    : isSelected
                    ? 'border-[#6D28D9] bg-[#FAFAFC] shadow-md'
                    : 'border-[#DDD5F3] bg-[#FAFAFC] hover:border-[#8B5CF6]/70'
                }`}
              >
                {pkg.recommended && (
                  <span className="absolute -top-3.5 left-8 inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/60 bg-[#EBE5FA] px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#181520]">
                    <Sparkles className="h-3 w-3 text-[#6D28D9]" />
                    Recommended
                  </span>
                )}

                <div>
                  <h2 className="font-serif text-3xl font-semibold text-[#181520]">
                    {pkg.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B4658]">
                    {pkg.tagline}
                  </p>

                  <div className="my-7 border-y border-[#EBE5FA] py-5">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6E6880]">
                      Investment
                    </span>
                    <p className="mt-1 font-serif text-3xl font-semibold text-[#6D28D9]">
                      {pkg.pricePlaceholder}
                    </p>
                  </div>

                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6E6880]">
                    Package Inclusions
                  </h3>
                  <ul className="mt-4 space-y-3.5">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-[#181520]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/booking?event=${encodeURIComponent('Wedding & Marriage (Full or Sub-Events)')}&package=${encodeURIComponent(
                    pkg.recommended ? `${pkg.name} (Recommended)` : pkg.name
                  )}`}
                  onClick={(e) => e.stopPropagation()}
                  className={`mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-medium uppercase tracking-[0.15em] transition-colors ${
                    pkg.recommended
                      ? 'bg-[#181520] text-[#FAFAFC] hover:bg-[#2D2442]'
                      : 'border border-[#DDD5F3] bg-[#F5F2FF] text-[#181520] hover:border-[#8B5CF6] hover:bg-[#EBE5FA]'
                  }`}
                >
                  Enquire Now
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Other Categories & Customised Quote Section */}
        <div className="mt-16 rounded-3xl border border-[#DDD5F3] bg-[#F5F2FF] p-8 sm:p-12 lg:p-14">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DDD5F3] bg-[#FAFAFC] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6D28D9]">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Car Delivery · Interiors · Restaurants · Birthdays
              </div>
              <h2 className="mt-4 font-serif text-3xl font-semibold text-[#181520] sm:text-4xl">
                Booking Non-Marriage Reels or a Custom Wedding?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4B4658] sm:text-base">
                Standard, Medium, and Premium tiers are reserved for Marriage coverage. For Car
                &amp; Bike Deliveries, Interior Shoots, Restaurant Reels, Birthdays, or custom
                multi-day wedding plans, message us directly on WhatsApp ({BRAND_CONFIG.whatsappDisplay}).
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <a
                href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  BRAND_CONFIG.whatsappDefaultMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#181520] px-7 py-4 text-xs font-medium uppercase tracking-[0.15em] text-[#FAFAFC] transition-colors hover:bg-[#2D2442] lg:w-auto"
              >
                WhatsApp for Quote
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                to="/booking?package=Customised%20Package"
                className="text-xs font-medium text-[#6E6880] underline decoration-[#8B5CF6] underline-offset-4 hover:text-[#181520]"
              >
                Or submit the booking form
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
