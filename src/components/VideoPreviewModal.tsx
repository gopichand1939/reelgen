import { useEffect } from 'react';
import { X, Play, MapPin, Clock, Film, ArrowUpRight } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { Link } from 'react-router-dom';
import type { PortfolioItem } from '../types';

interface VideoPreviewModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export function VideoPreviewModal({ item, onClose }: VideoPreviewModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#23201D]/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#DFD3C0] bg-[#FAF7F2] shadow-2xl md:grid-cols-12 md:overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video preview"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#DFD3C0] bg-[#FAF7F2]/90 text-[#23201D] transition-colors hover:bg-[#EAE0D0]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Reel Preview Stage (9:16 video placeholder ready for MP4 or Instagram embed) */}
        <div className="relative flex items-center justify-center bg-[#EAE0D0]/60 p-6 md:col-span-6">
          <div className="relative aspect-[9/16] w-full max-w-[230px] overflow-hidden rounded-xl border border-[#DFD3C0] bg-[#F5EFE6] shadow-lg sm:max-w-[290px]">
            <img
              src={item.thumbnail}
              alt={item.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#23201D]/25 p-5 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#FAF7F2]/80 bg-[#FAF7F2]/90 text-[#23201D] shadow-md">
                <Play className="ml-0.5 h-5 w-5 fill-[#23201D]" />
              </div>
              <span className="mt-4 rounded-full bg-[#FAF7F2]/95 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#23201D]">
                Reel Preview Placeholder
              </span>
              <p className="mt-2 max-w-[220px] rounded-lg bg-[#23201D]/65 px-3 py-1.5 text-[11px] leading-relaxed text-[#FAF7F2]">
                {item.videoPlaceholderNote}
              </p>
            </div>
          </div>
        </div>

        {/* Project Details */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
          <div>
            <span className="inline-block rounded-full border border-[#DFD3C0] bg-[#F5EFE6] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#9A7944]">
              {item.category}
            </span>
            <h2
              id="video-modal-title"
              className="mt-4 font-serif text-2xl font-semibold leading-snug text-[#23201D] sm:text-3xl"
            >
              {item.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A443E]">
              {item.shortDescription}
            </p>

            <div className="mt-6 space-y-2.5 border-t border-[#EAE0D0] pt-5 text-xs text-[#6E5D4F]">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#9A7944]" />
                <span>Location: {item.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#9A7944]" />
                <span>Reel Duration: {item.duration}</span>
              </div>
              {item.credits && (
                <div className="flex items-center gap-2.5">
                  <Film className="h-4 w-4 text-[#9A7944]" />
                  <span>{item.credits}</span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-[#EAE0D0] pt-6">
            <a
              href={item.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DFD3C0] bg-[#F5EFE6] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#23201D] transition-colors hover:border-[#B6935A] hover:bg-[#EAE0D0]"
            >
              <InstagramIcon className="h-4 w-4 text-[#9A7944]" />
              View on Instagram
            </a>
            <Link
              to={`/booking?event=${encodeURIComponent(item.category)}`}
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#23201D] px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF7F2] transition-colors hover:bg-[#3A342F]"
            >
              Book a Similar Reel
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
