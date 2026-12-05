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

      <section className="border-b border-[#DFD3C0]/70 bg-[#F5EFE6]/70 py-16 lg:py-24">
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
                      ? 'bg-[#23201D] text-[#FAF7F2] shadow-sm'
                      : 'border border-[#DFD3C0] bg-[#FAF7F2] text-[#4A443E] hover:border-[#B6935A] hover:text-[#23201D]'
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
              className="group break-inside-avoid overflow-hidden rounded-2xl border border-[#DFD3C0] bg-[#FAF7F2] transition-all duration-300 hover:border-[#B6935A] hover:shadow-[0_18px_40px_-20px_rgba(35,32,29,0.18)]"
            >
              <div
                className={`relative overflow-hidden bg-[#EAE0D0] ${
                  item.aspectRatio === 'landscape' ? 'aspect-[16/10]' : 'aspect-[3/4]'
                }`}
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#23201D]/45 via-transparent to-transparent opacity-80" />

                {/* Lightbox Zoom Button */}
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${item.title} image in lightbox`}
                  className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#23201D] shadow transition-all hover:bg-[#FAF7F2]"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>

                {/* Play Overlay */}
                <button
                  type="button"
                  onClick={() => setSelectedReel(item)}
                  aria-label={`Watch ${item.title} reel`}
                  className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FAF7F2]/80 bg-[#FAF7F2]/90 text-[#23201D] shadow-lg transition-transform duration-300 group-hover:scale-110"
                >
                  <Play className="ml-0.5 h-5 w-5 fill-[#23201D]" />
                </button>

                <span className="absolute bottom-3.5 left-4 rounded-full bg-[#FAF7F2]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9A7944] backdrop-blur-sm">
                  {item.category} · {item.duration}
                </span>
              </div>

              <div className="p-6">
                <h2 className="font-serif text-2xl font-semibold text-[#23201D]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4A443E]">
                  {item.shortDescription}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-[#EAE0D0] pt-4">
                  <span className="text-xs text-[#6E5D4F]">{item.location}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedReel(item)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F5EFE6] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#23201D] transition-colors hover:bg-[#EAE0D0]"
                  >
                    Watch Reel
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#9A7944]" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Instagram Follow Banner */}
        <div className="mt-20 flex flex-col items-center justify-between gap-6 rounded-3xl border border-[#DFD3C0] bg-[#F5EFE6] p-8 sm:flex-row sm:p-12">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A7944]">
              Daily Releases
            </span>
            <h3 className="mt-2 font-serif text-3xl font-semibold text-[#23201D]">
              See Our Latest Reels on Instagram
            </h3>
            <p className="mt-2 text-sm text-[#4A443E]">
              Follow {BRAND_CONFIG.instagramHandle} for fresh wedding teasers, behind-the-scenes
              frames, and seasonal brand films.
            </p>
          </div>
          <a
            href={BRAND_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#23201D] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF7F2] transition-colors hover:bg-[#3A342F]"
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
