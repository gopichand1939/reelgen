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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181520]/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#DDD5F3] bg-[#FAFAFC] shadow-2xl md:grid-cols-12 md:overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video preview"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#DDD5F3] bg-[#FAFAFC]/90 text-[#181520] transition-colors hover:bg-[#EBE5FA]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Reel Preview Stage (9:16 video placeholder ready for MP4 or Instagram embed) */}
        <div className="relative flex items-center justify-center bg-[#EBE5FA]/60 p-6 md:col-span-6">
          <div className="relative aspect-[9/16] w-full max-w-[230px] overflow-hidden rounded-xl border border-[#DDD5F3] bg-[#F5F2FF] shadow-lg sm:max-w-[290px]">
            <img
              src={item.thumbnail}
              alt={item.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#181520]/25 p-5 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#FAFAFC]/80 bg-[#FAFAFC]/90 text-[#181520] shadow-md">
                <Play className="ml-0.5 h-5 w-5 fill-[#181520]" />
              </div>
              <span className="mt-4 rounded-full bg-[#FAFAFC]/95 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#181520]">
                Reel Preview Placeholder
              </span>
              <p className="mt-2 max-w-[220px] rounded-lg bg-[#181520]/65 px-3 py-1.5 text-[11px] leading-relaxed text-[#FAFAFC]">
                {item.videoPlaceholderNote}
              </p>
            </div>
          </div>
        </div>

        {/* Project Details */}
        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
          <div>
            <span className="inline-block rounded-full border border-[#DDD5F3] bg-[#F5F2FF] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#6D28D9]">
              {item.category}
            </span>
            <h2
              id="video-modal-title"
              className="mt-4 font-serif text-2xl font-semibold leading-snug text-[#181520] sm:text-3xl"
            >
              {item.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B4658]">
              {item.shortDescription}
            </p>

            <div className="mt-6 space-y-2.5 border-t border-[#EBE5FA] pt-5 text-xs text-[#6E6880]">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#6D28D9]" />
                <span>Location: {item.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#6D28D9]" />
                <span>Reel Duration: {item.duration}</span>
              </div>
              {item.credits && (
                <div className="flex items-center gap-2.5">
                  <Film className="h-4 w-4 text-[#6D28D9]" />
                  <span>{item.credits}</span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-[#EBE5FA] pt-6">
            <a
              href={item.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DDD5F3] bg-[#F5F2FF] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#181520] transition-colors hover:border-[#8B5CF6] hover:bg-[#EBE5FA]"
            >
              <InstagramIcon className="h-4 w-4 text-[#6D28D9]" />
              View on Instagram
            </a>
            <Link
              to={`/booking?event=${encodeURIComponent(item.category)}`}
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#181520] px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAFAFC] transition-colors hover:bg-[#2D2442]"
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
