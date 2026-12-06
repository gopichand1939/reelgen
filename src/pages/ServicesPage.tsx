import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceFolders } from '../components/ServiceFolders';
import { BRAND_CONFIG } from '../data/siteData';

export function ServicesPage() {
  return (
    <>
      <PageSEO
        title={`Our Services | ${BRAND_CONFIG.name}`}
        description="Explore ReelZen's folder-based reel production categories: Wedding & Marriage events, Car & Bike Delivery, Interior Shoot, Restaurant, Birthday, Events, and Cinematic Reels."
      />

      <section className="border-b border-[#DDD5F3]/70 bg-[#F5F2FF]/70 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Our Services"
            title="Organised Folders for Every Reel Category."
            description="Click any folder—such as Wedding & Marriage—to view all sub-events and deliverables inside as clean bullet points. Shot on the latest iPhone with instant turnaround."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <ServiceFolders />

        {/* Bottom CTA */}
        <div className="mt-20 rounded-3xl border border-[#DDD5F3] bg-gradient-to-br from-[#F3EEFF] via-[#F5F2FF] to-[#EDE9FE] p-10 text-center sm:p-14">
          <h3 className="font-serif text-3xl font-semibold text-[#181520]">
            Need a Custom Shoot or Multi-Event Retainer?
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#4B4658]">
            Combine car &amp; bike deliveries, restaurant launches, or full multi-day wedding
            ceremonies into one tailored production plan.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3.5">
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 rounded-full bg-[#181520] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FAFAFC] transition-colors hover:bg-[#2D2442]"
            >
              Book Your Slot
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 rounded-full border border-[#DDD5F3] bg-[#FAFAFC] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#181520] transition-colors hover:border-[#8B5CF6]"
            >
              View Packages
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
