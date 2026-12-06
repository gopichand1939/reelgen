import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Play, Maximize2, ArrowUpRight } from 'lucide-react';
import { InstagramIcon } from '../components/InstagramIcon';
import { PageSEO } from '../components/PageSEO';
import { SectionHeading } from '../components/SectionHeading';
import { VideoPreviewModal } from '../components/VideoPreviewModal';
import { ImageLightboxModal, type LightboxImage } from '../components/ImageLightboxModal';
import {
  BRAND_CONFIG,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
} from '../data/siteData';
import type { PortfolioCategory, PortfolioItem } from '../types';

export function PortfolioPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') as PortfolioCategory | null;
  const validInitial =
    initialCat && PORTFOLIO_CATEGORIES.includes(initialCat) ? initialCat : 'All';

  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>(validInitial);
  const [selectedReel, setSelectedReel] = useState<PortfolioItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (initialCat && PORTFOLIO_CATEGORIES.includes(initialCat)) {
      setActiveCategory(initialCat);
    }
  }, [initialCat]);

  const handleCategoryChange = (category: PortfolioCategory) => {
    setActiveCategory(category);
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const filteredItems =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const lightboxImages: LightboxImage[] = filteredItems.map((item) => ({
    src: item.thumbnail,
    title: item.title,
    caption: `${item.category} · ${item.location}`,
  }));

  return (
    <>
      <PageSEO
        title={`Portfolio | ${BRAND_CONFIG.name}`}
        description="Browse our editorial gallery of wedding reels, haldi, mehendi, engagement, reception, birthday, and business promotional productions."
      />

      <section className="border-b border-[#DDD5F3]/70 bg-[#F5F2FF]/70 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Our Portfolio"
            title="Curated Stories &amp; Cinematic Reels."
            description="Filter by celebration or campaign type. Each item includes a video preview modal ready for Instagram or hosted video embeds, plus a full-screen editorial lightbox."
          />

          {/* Category Filter Pills */}
          <div
            className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-10 sm:gap-2.5"
            role="tablist"
            aria-label="Portfolio categories"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`rounded-full px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.12em] transition-all sm:px-5 sm:py-2.5 sm:text-xs sm:tracking-[0.14em] ${
                    isActive
                      ? 'bg-[#181520] text-[#FAFAFC] shadow-sm'
                      : 'border border-[#DDD5F3] bg-[#FAFAFC] text-[#4B4658] hover:border-[#8B5CF6] hover:text-[#181520]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        {/* Editorial Masonry-Style Responsive Columns */}
        <div className="columns-1 gap-7 space-y-7 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              className="group break-inside-avoid overflow-hidden rounded-2xl border border-[#DDD5F3] bg-[#FAFAFC] transition-all duration-300 hover:border-[#8B5CF6] hover:shadow-[0_18px_40px_-20px_rgba(35,32,29,0.18)]"
            >
              <div
                className={`relative overflow-hidden bg-[#EBE5FA] ${
                  item.aspectRatio === 'landscape' ? 'aspect-[16/10]' : 'aspect-[3/4]'
                }`}
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181520]/45 via-transparent to-transparent opacity-80" />

                {/* Lightbox Zoom Button */}
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${item.title} image in lightbox`}
                  className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAFAFC]/90 text-[#181520] shadow transition-all hover:bg-[#FAFAFC]"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>

                {/* Play Overlay */}
                <button
                  type="button"
                  onClick={() => setSelectedReel(item)}
                  aria-label={`Watch ${item.title} reel`}
                  className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FAFAFC]/80 bg-[#FAFAFC]/90 text-[#181520] shadow-lg transition-transform duration-300 group-hover:scale-110"
                >
                  <Play className="ml-0.5 h-5 w-5 fill-[#181520]" />
                </button>

                <span className="absolute bottom-3.5 left-4 rounded-full bg-[#FAFAFC]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6D28D9] backdrop-blur-sm">
                  {item.category} · {item.duration}
                </span>
              </div>

              <div className="p-6">
                <h2 className="font-serif text-2xl font-semibold text-[#181520]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4B4658]">
                  {item.shortDescription}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-[#EBE5FA] pt-4">
                  <span className="text-xs text-[#6E6880]">{item.location}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedReel(item)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F2FF] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#181520] transition-colors hover:bg-[#EBE5FA]"
                  >
                    Watch Reel
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#6D28D9]" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Instagram Follow Banner */}
        <div className="mt-20 flex flex-col items-center justify-between gap-6 rounded-3xl border border-[#DDD5F3] bg-[#F5F2FF] p-8 sm:flex-row sm:p-12">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6D28D9]">
              Daily Releases
            </span>
            <h3 className="mt-2 font-serif text-3xl font-semibold text-[#181520]">
              See Our Latest Reels on Instagram
            </h3>
            <p className="mt-2 text-sm text-[#4B4658]">
              Follow {BRAND_CONFIG.instagramHandle} for fresh wedding teasers, behind-the-scenes
              frames, and seasonal brand films.
            </p>
          </div>
          <a
            href={BRAND_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#181520] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FAFAFC] transition-colors hover:bg-[#2D2442]"
          >
            <InstagramIcon className="h-4 w-4" />
            Visit {BRAND_CONFIG.instagramHandle}
          </a>
        </div>
      </section>

      <VideoPreviewModal item={selectedReel} onClose={() => setSelectedReel(null)} />
      <ImageLightboxModal
        images={lightboxImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
