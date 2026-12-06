import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { BRAND_CONFIG } from '../data/siteData';

export function Footer() {
  const whatsappHref = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    BRAND_CONFIG.whatsappDefaultMessage
  )}`;

  return (
    <footer className="border-t border-[#DDD5F3] bg-gradient-to-br from-[#F3EEFF] via-[#F5F2FF] to-[#EDE9FE] text-[#181520]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center">
              <img
                src={BRAND_CONFIG.logo}
                alt={`${BRAND_CONFIG.name} Logo`}
                className="h-14 w-auto object-contain sm:h-16"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#4B4658]">
              {BRAND_CONFIG.quote} Shot on the latest iPhone for weddings, car &amp; bike
              deliveries, interiors, restaurants, and modern brands.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#DDD5F3] bg-[#FAFAFC] px-4 py-2 text-xs font-medium text-[#181520] transition-colors hover:border-[#8B5CF6]"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#6D28D9]" />
                {BRAND_CONFIG.instagramHandle}
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#181520]">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B4658]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#6D28D9]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#6D28D9]">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="transition-colors hover:text-[#6D28D9]">
                  Portfolio Gallery
                </Link>
              </li>
              <li>
                <Link to="/packages" className="transition-colors hover:text-[#6D28D9]">
                  Pricing &amp; Packages
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#6D28D9]">
                  About Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Specialisations */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#181520]">Specialisations</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4B4658]">
              <li>
                <Link to="/services" className="transition-colors hover:text-[#6D28D9]">
                  Wedding &amp; Marriage Folder
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#6D28D9]">
                  Car &amp; Bike Delivery Reels
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#6D28D9]">
                  Interior &amp; Restaurant Shoots
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#6D28D9]">
                  Birthdays &amp; Event Highlights
                </Link>
              </li>
              <li>
                <Link to="/booking" className="transition-colors hover:text-[#6D28D9]">
                  Cinematic Brand Reels
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#181520]">Get in Touch</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#4B4658]">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9]" />
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="transition-colors hover:text-[#181520]"
                >
                  {BRAND_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9]" />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#181520]"
                >
                  {BRAND_CONFIG.phones.join(' | ')}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6D28D9]" />
                <span>{BRAND_CONFIG.location}</span>
              </li>
            </ul>
            <Link
              to="/booking"
              className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-[#181520] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAFAFC] transition-colors hover:bg-[#2D2442]"
            >
              Enquire for Dates
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#DDD5F3] pt-8 text-xs text-[#6E6880] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.
          </p>
          <p>Crafted for Weddings, Celebrations &amp; Modern Brands.</p>
        </div>
      </div>
    </footer>
  );
}
