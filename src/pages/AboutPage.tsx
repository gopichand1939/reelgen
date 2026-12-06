import { Link } from 'react-router-dom';
import { ArrowUpRight, Film, Eye, Sliders, Award } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { SectionHeading } from '../components/SectionHeading';
import { BRAND_CONFIG } from '../data/siteData';

const STUDIO_PILLARS = [
  {
    icon: Eye,
    title: 'Our Creative Vision',
    description:
      'To elevate short-form event and brand videos from fleeting social clips into heirloom visual stories—bright, warm, emotionally resonant, and timelessly composed.',
  },
  {
    icon: Film,
    title: 'Approach to Storytelling',
    description:
      'We observe before we direct. By capturing unscripted glances, ambient laughter, and architectural details, we build narratives that feel deeply personal rather than staged.',
  },
  {
    icon: Sliders,
    title: 'Professional Editing Standards',
    description:
      'Every reel undergoes frame-accurate rhythm editing, custom audio design, skin-tone-true colour grading, and crisp 9:16 mastering optimised for Instagram playback.',
  },
  {
    icon: Award,
    title: 'Commitment to Quality',
    description:
      'We limit monthly bookings so our creative directors remain hands-on from pre-event moodboarding through final export—ensuring consistency across every frame.',
  },
];

export function AboutPage() {
  return (
    <>
      <PageSEO
        title={`About Us | ${BRAND_CONFIG.name}`}
        description="Turning Real Moments Into Lasting Memories. Discover the creative vision, storytelling philosophy, and editorial editing standards behind our studio."
      />

      {/* Editorial Header */}
      <section className="border-b border-[#DDD5F3]/70 bg-[#F5F2FF]/70 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="About The Studio"
            title="Turning Real Moments Into Lasting Memories."
            description={`${BRAND_CONFIG.name} is an international-standard reels production and event storytelling agency dedicated to weddings, milestone celebrations, and modern brands.`}
          />
        </div>
      </section>

      {/* Brand Introduction Editorial Split */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6D28D9]">
              Who We Are
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#181520] sm:text-4xl">
              An Agency Built for the Art of Short-Form Cinema.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#4B4658] sm:text-base">
              Modern celebrations deserve more than rushed smartphone clips or generic montage
              templates. We founded {BRAND_CONFIG.name} to bridge the gap between high-fashion
              editorial filmmaking and the fast-moving world of Instagram Reels.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#4B4658] sm:text-base">
              Whether we are filming a three-day destination wedding in Udaipur, an intimate
              garden birthday, or a luxury product launch, our team approaches every project with
              restraint, warmth, and an unwavering eye for composition.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-[#181520] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FAFAFC] transition-colors hover:bg-[#2D2442]"
              >
                Explore Our Work
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 rounded-full border border-[#DDD5F3] bg-[#F5F2FF] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#181520] transition-colors hover:border-[#8B5CF6]"
              >
                Book a Consultation
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-4 lg:col-span-6">
            <div className="col-span-7 overflow-hidden rounded-2xl border border-[#DDD5F3] bg-[#EBE5FA]">
              <img
                src="/images/prewedding.jpg"
                alt="Editorial couple portrait in warm sunlight"
                loading="lazy"
                className="aspect-[3/4] h-full w-full object-cover"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-4">
              <div className="overflow-hidden rounded-2xl border border-[#DDD5F3] bg-[#EBE5FA]">
                <img
                  src="/images/mehendi.jpg"
                  alt="Intricate mehendi detail in natural light"
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center rounded-2xl border border-[#DDD5F3] bg-[#F5F2FF] p-5">
                <p className="font-serif text-xl italic leading-snug text-[#181520]">
                  &ldquo;Light, emotion, and rhythm—nothing forced, everything felt.&rdquo;
                </p>
                <span className="mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6D28D9]">
                  Studio Ethos
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="border-y border-[#DDD5F3]/70 bg-[#F5F2FF]/70 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Our Craft"
            title="Standards That Define Every Frame."
          />

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {STUDIO_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#DDD5F3] bg-[#FAFAFC] p-8 transition-colors hover:border-[#8B5CF6]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DDD5F3] bg-[#F5F2FF] text-[#6D28D9]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[#181520]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B4658]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Behind the Scenes Feature */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="overflow-hidden rounded-3xl border border-[#DDD5F3] bg-[#F5F2FF]">
          <div className="grid items-center lg:grid-cols-12">
            <div className="lg:col-span-7">
              <img
                src="/images/studio-bts.jpg"
                alt="Behind the scenes with our cinema rig"
                loading="lazy"
                className="aspect-[16/10] h-full w-full object-cover"
              />
            </div>
            <div className="p-8 sm:p-12 lg:col-span-5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6D28D9]">
                Ready When You Are
              </span>
              <h3 className="mt-3 font-serif text-3xl font-semibold text-[#181520]">
                Let&apos;s Tell Your Story Next.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4B4658]">
                Share your celebration dates or brand brief with our team. We&apos;ll respond
                with availability and a tailored creative plan.
              </p>
              <Link
                to="/booking"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#181520] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FAFAFC] transition-colors hover:bg-[#2D2442]"
              >
                Book Your Event
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
