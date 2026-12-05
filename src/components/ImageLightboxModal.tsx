import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface LightboxImage {
  src: string;
  title: string;
  caption?: string;
}

interface ImageLightboxModalProps {
  images: LightboxImage[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function ImageLightboxModal({
  images,
  currentIndex,
  onClose,
  onChangeIndex,
}: ImageLightboxModalProps) {
  useEffect(() => {
    if (currentIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % images.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + images.length) % images.length);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [currentIndex, images.length, onClose, onChangeIndex]);

  if (currentIndex === null || !images[currentIndex]) return null;

  const current = images[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#23201D]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery lightbox"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#DFD3C0]/40 bg-[#FAF7F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#23201D] shadow transition-colors hover:bg-[#EAE0D0]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative flex max-h-[75vh] items-center justify-center bg-[#EAE0D0]/40">
          <img
            src={current.src}
            alt={current.title}
            className="max-h-[75vh] w-auto object-contain"
          />
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex - 1 + images.length) % images.length)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#23201D] shadow transition-colors hover:bg-[#FAF7F2]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((currentIndex + 1) % images.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#23201D] shadow transition-colors hover:bg-[#FAF7F2]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#EAE0D0] bg-[#FAF7F2] px-6 py-4">
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#23201D]">{current.title}</h3>
            {current.caption && <p className="text-xs text-[#6E5D4F]">{current.caption}</p>}
          </div>
          <span className="text-xs font-medium text-[#6E5D4F]">
            {currentIndex + 1} / {images.length}
          </span>
        </div>
      </div>
    </div>
  );
}
