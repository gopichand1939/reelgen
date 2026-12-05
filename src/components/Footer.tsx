import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { BRAND_CONFIG } from '../data/siteData';

export function Footer() {
  const whatsappHref = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    BRAND_CONFIG.whatsappDefaultMessage
  )}`;

  return (
    <footer className="border-t border-[#DFD3C0] bg-gradient-to-br from-[#EEF3E8] via-[#F5EFE6] to-[#F7EED7] text-[#23201D]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B6935A]/60 bg-[#FAF7F2] font-serif text-base font-semibold text-[#23201D]">
                {BRAND_CONFIG.monogram}
              </span>
              <span className="font-serif text-2xl font-semibold tracking-wide">
                {BRAND_CONFIG.name}
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#4A443E]">
              A creative reels production agency crafting cinematic wedding stories, milestone
              celebrations, and modern brand films.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#DFD3C0] bg-[#FAF7F2] px-4 py-2 text-xs font-medium text-[#23201D] transition-colors hover:border-[#B6935A]"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#9A7944]" />
                {BRAND_CONFIG.instagramHandle}
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#23201D]">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4A443E]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#9A7944]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#9A7944]">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="transition-colors hover:text-[#9A7944]">
                  Portfolio Gallery
                </Link>
              </li>
              <li>
                <Link to="/packages" className="transition-colors hover:text-[#9A7944]">
                  Pricing &amp; Packages
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#9A7944]">
                  About Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Specialisations */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#23201D]">Specialisations</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4A443E]">
              <li>
                <Link to="/services" className="transition-colors hover:text-[#9A7944]">
                  Wedding &amp; Pre-Wedding Reels
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#9A7944]">
                  Haldi, Mehendi &amp; Sangeet
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#9A7944]">
                  Milestone Birthdays &amp; Family
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#9A7944]">
                  Business &amp; Product Reels
                </Link>
              </li>
              <li>
                <Link to="/booking" className="transition-colors hover:text-[#9A7944]">
                  Custom Creative Direction
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#23201D]">Get in Touch</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#4A443E]">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7944]" />
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="transition-colors hover:text-[#23201D]"
                >
                  {BRAND_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7944]" />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#23201D]"
                >
                  WhatsApp Concierge
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7944]" />
                <span>{BRAND_CONFIG.location}</span>
              </li>
            </ul>
            <Link
              to="/booking"
              className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-[#23201D] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF7F2] transition-colors hover:bg-[#3A342F]"
            >
              Enquire for Dates
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#DFD3C0] pt-8 text-xs text-[#6E5D4F] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.
          </p>
          <p>Crafted for Weddings, Celebrations &amp; Modern Brands.</p>
        </div>
      </div>
    </footer>
  );
}
