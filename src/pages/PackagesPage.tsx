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

      <section className="border-b border-[#DFD3C0]/70 bg-[#F5EFE6]/70 py-16 lg:py-24">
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
                    ? 'border-[#B6935A] bg-[#FAF7F2] shadow-[0_24px_60px_-24px_rgba(154,121,68,0.3)]'
                    : isSelected
                    ? 'border-[#9A7944] bg-[#FAF7F2] shadow-md'
                    : 'border-[#DFD3C0] bg-[#FAF7F2] hover:border-[#B6935A]/70'
                }`}
              >
                {pkg.recommended && (
                  <span className="absolute -top-3.5 left-8 inline-flex items-center gap-1.5 rounded-full border border-[#B6935A]/60 bg-[#EAE0D0] px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#23201D]">
                    <Sparkles className="h-3 w-3 text-[#9A7944]" />
                    Recommended
                  </span>
                )}

                <div>
                  <h2 className="font-serif text-3xl font-semibold text-[#23201D]">
                    {pkg.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A443E]">
                    {pkg.tagline}
                  </p>

                  <div className="my-7 border-y border-[#EAE0D0] py-5">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6E5D4F]">
                      Investment
                    </span>
                    <p className="mt-1 font-serif text-3xl font-semibold text-[#9A7944]">
                      {pkg.pricePlaceholder}
                    </p>
                  </div>

                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6E5D4F]">
                    Package Inclusions
                  </h3>
                  <ul className="mt-4 space-y-3.5">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-[#23201D]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7944]" />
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
                      ? 'bg-[#23201D] text-[#FAF7F2] hover:bg-[#3A342F]'
                      : 'border border-[#DFD3C0] bg-[#F5EFE6] text-[#23201D] hover:border-[#B6935A] hover:bg-[#EAE0D0]'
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
        <div className="mt-16 rounded-3xl border border-[#DFD3C0] bg-[#F5EFE6] p-8 sm:p-12 lg:p-14">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DFD3C0] bg-[#FAF7F2] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A7944]">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Car Delivery · Interiors · Restaurants · Birthdays
              </div>
              <h2 className="mt-4 font-serif text-3xl font-semibold text-[#23201D] sm:text-4xl">
                Booking Non-Marriage Reels or a Custom Wedding?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4A443E] sm:text-base">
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#23201D] px-7 py-4 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF7F2] transition-colors hover:bg-[#3A342F] lg:w-auto"
              >
                WhatsApp for Quote
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                to="/booking?package=Customised%20Package"
                className="text-xs font-medium text-[#6E5D4F] underline decoration-[#B6935A] underline-offset-4 hover:text-[#23201D]"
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
