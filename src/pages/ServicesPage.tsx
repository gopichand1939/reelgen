import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceDetailModal } from '../components/ServiceDetailModal';
import { BRAND_CONFIG, SERVICES } from '../data/siteData';
import type { ServiceItem } from '../types';

export function ServicesPage() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <>
      <PageSEO
        title={`Our Services | ${BRAND_CONFIG.name}`}
        description="Explore all 12 cinematic reel production services — from wedding, haldi, mehendi, and sangeet reels to business and product promotional videos."
      />

      <section className="border-b border-[#DFD3C0]/70 bg-[#F5EFE6]/70 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Our Services"
            title="Cinematic Short-Form Production for Life &amp; Brand."
            description="Every celebration and brand story deserves intentional framing, refined colour grading, and effortless pacing. Browse our twelve signature offerings below."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#DFD3C0] bg-[#FAF7F2] transition-all duration-300 hover:-translate-y-1 hover:border-[#B6935A] hover:shadow-[0_18px_40px_-20px_rgba(35,32,29,0.16)]"
            >
              <div className="relative h-64 overflow-hidden bg-[#EAE0D0]">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#FAF7F2]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9A7944] backdrop-blur-sm">
                  {String(index + 1).padStart(2, '0')} · {service.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#23201D]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A443E]">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#EAE0D0] pt-4">
                  <span className="text-xs text-[#6E5D4F]">{service.turnaround}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD3C0] bg-[#F5EFE6] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#23201D] transition-colors hover:border-[#B6935A] hover:bg-[#EAE0D0]"
                  >
                    View Details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 rounded-3xl border border-[#DFD3C0] bg-[#F5EFE6] p-10 text-center sm:p-14">
          <h3 className="font-serif text-3xl font-semibold text-[#23201D]">
            Planning a Multi-Day Celebration or Brand Campaign?
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#4A443E]">
            Combine multiple ceremony reels or request a custom retainer for ongoing Instagram
            marketing production.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3.5">
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 rounded-full bg-[#23201D] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF7F2] transition-colors hover:bg-[#3A342F]"
            >
              Request Custom Proposal
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 rounded-full border border-[#DFD3C0] bg-[#FAF7F2] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#23201D] transition-colors hover:border-[#B6935A]"
            >
              View Packages
            </Link>
          </div>
        </div>
      </section>

      <ServiceDetailModal service={selectedService} onClose={() => setSelectedService(null)} />
    </>
  );
}
