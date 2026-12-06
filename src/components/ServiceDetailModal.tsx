import { useEffect } from 'react';
import { X, Check, Clock, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ServiceItem } from '../types';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export function ServiceDetailModal({ service, onClose }: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181520]/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#DDD5F3] bg-[#FAFAFC] shadow-2xl md:grid-cols-12 md:overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close service details"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#DDD5F3] bg-[#FAFAFC]/90 text-[#181520] transition-colors hover:bg-[#EBE5FA]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="h-64 overflow-hidden bg-[#EBE5FA] md:col-span-5 md:h-auto">
          <img
            src={service.image}
            alt={service.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
          <div>
            <span className="inline-block rounded-full border border-[#DDD5F3] bg-[#F5F2FF] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#6D28D9]">
              {service.category}
            </span>
            <h2
              id="service-modal-title"
              className="mt-3 font-serif text-2xl font-semibold text-[#181520] sm:text-3xl"
            >
              {service.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B4658]">
              {service.fullDescription}
            </p>

            <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#6E6880]">
              What&apos;s Included
            </h3>
            <ul className="mt-3 space-y-2">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#181520]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-center gap-2 text-xs text-[#6E6880]">
              <Clock className="h-4 w-4 text-[#6D28D9]" />
              <span>Typical Turnaround: {service.turnaround}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-[#EBE5FA] pt-5">
            <Link
              to={`/booking?event=${encodeURIComponent(service.title)}`}
              onClick={onClose}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#181520] px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAFAFC] transition-colors hover:bg-[#2D2442]"
            >
              Enquire for This Service
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/packages"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-full border border-[#DDD5F3] bg-[#F5F2FF] px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#181520] transition-colors hover:border-[#8B5CF6]"
            >
              View Packages
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
