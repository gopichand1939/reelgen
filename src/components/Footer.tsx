import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { BRAND_CONFIG } from '../data/siteData';

export function Footer() {
  const whatsappHref = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    BRAND_CONFIG.whatsappDefaultMessage
  )}`;

  return (
    <footer className="border-t border-[#DDD5F3] bg-gradient-to-br from-[#F3EEFF] via-[#F5F2FF] to-[#EDE9FE] text-[#181520]">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-center">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center">
              <img
                src={BRAND_CONFIG.logo}
                alt={`${BRAND_CONFIG.name} Logo`}
                className="h-12 w-auto object-contain sm:h-14"
              />
            </Link>
            <p className="mt-2.5 text-xs leading-relaxed text-[#4B4658]">
              {BRAND_CONFIG.quote}
            </p>
          </div>

          {/* Simple Navigation */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#4B4658] md:justify-center">
            <Link to="/" className="transition-colors hover:text-[#6D28D9]">
              Home
            </Link>
            <Link to="/portfolio" className="transition-colors hover:text-[#6D28D9]">
              Portfolio
            </Link>
            <Link to="/packages" className="transition-colors hover:text-[#6D28D9]">
              Packages
            </Link>
            <Link to="/booking" className="transition-colors hover:text-[#6D28D9]">
              Book Slot
            </Link>
            <Link to="/contact" className="transition-colors hover:text-[#6D28D9]">
              Contact
            </Link>
          </div>

          {/* Direct Contact */}
          <div className="flex flex-col gap-2 text-xs text-[#4B4658] md:items-end">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#181520] hover:text-[#6D28D9]"
              >
                <MessageCircle className="h-4 w-4 text-[#6D28D9]" />
                {BRAND_CONFIG.phones[0]}
              </a>
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#181520] hover:text-[#6D28D9]"
              >
                <InstagramIcon className="h-4 w-4 text-[#6D28D9]" />
                {BRAND_CONFIG.instagramHandle}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-[#6E6880]">
              <span className="inline-flex items-center gap-1">
                <Mail className="h-3.5 w-3.5 text-[#6D28D9]" />
                {BRAND_CONFIG.email}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#6D28D9]" />
                {BRAND_CONFIG.location}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#DDD5F3] pt-5 text-[11px] text-[#6E6880] sm:flex-row">
          <p>© {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.</p>
          <p>Shot on Latest iPhone · Instant Reels</p>
        </div>
      </div>
    </footer>
  );
}
