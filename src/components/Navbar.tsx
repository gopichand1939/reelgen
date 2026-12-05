import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { BRAND_CONFIG } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Packages', to: '/packages' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-gradient-to-r from-[#F4F7EF]/95 via-[#FAF7F2]/95 to-[#FAF2DE]/95 backdrop-blur-md border-b border-[#DFD3C0]/70 shadow-[0_4px_24px_-12px_rgba(35,32,29,0.08)]'
          : 'bg-gradient-to-r from-[#F4F7EF]/88 via-[#FAF7F2]/88 to-[#FAF2DE]/88 backdrop-blur-sm border-b border-[#DFD3C0]/40'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        {/* Brand Identity */}
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-2.5 focus:outline-none sm:gap-3"
          aria-label={BRAND_CONFIG.name}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#B6935A]/50 bg-[#F5EFE6] font-serif text-sm font-semibold tracking-wider text-[#23201D] transition-colors group-hover:border-[#B6935A] group-hover:bg-[#EAE0D0] sm:h-10 sm:w-10 sm:text-base">
            {BRAND_CONFIG.monogram}
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-serif text-lg font-semibold tracking-wide text-[#23201D] sm:text-xl lg:text-2xl">
              {BRAND_CONFIG.name}
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.22em] text-[#6E5D4F] sm:block">
              {BRAND_CONFIG.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'text-[#23201D] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[#B6935A]'
                    : 'text-[#4A443E] hover:text-[#23201D]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={BRAND_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DFD3C0] text-[#4A443E] transition-colors hover:border-[#B6935A] hover:text-[#23201D]"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
          <Link
            to="/booking"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#23201D] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF7F2] transition-all hover:bg-[#3A342F] hover:shadow-sm"
          >
            Book Your Event
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFD3C0] text-[#23201D] transition-colors hover:bg-[#F5EFE6] lg:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-73px)] overflow-y-auto border-t border-[#DFD3C0]/60 bg-[#FAF7F2] px-5 py-6 sm:px-6 lg:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `border-b border-[#EAE0D0]/60 pb-2.5 text-base font-medium transition-colors ${
                    isActive ? 'text-[#9A7944]' : 'text-[#23201D]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-6 flex flex-col gap-3">
            <Link
              to="/booking"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#23201D] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF7F2]"
            >
              Book Your Event
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#DFD3C0] bg-[#F5EFE6] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#23201D]"
            >
              <InstagramIcon className="h-4 w-4 text-[#9A7944]" />
              {BRAND_CONFIG.instagramHandle}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
