import { BRAND_CONFIG } from '../data/siteData';

export function WhatsAppFloat() {
  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    BRAND_CONFIG.whatsappDefaultMessage
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact directly on WhatsApp (+91 80962 11801)"
      title="Chat on WhatsApp: +91 80962 11801"
      className="group fixed bottom-5 right-5 z-30 flex items-center gap-2.5 rounded-full border border-[#25D366]/40 bg-[#1F2421] px-4 py-3 text-[#FAF7F2] shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#128C7E] sm:bottom-7 sm:right-7"
    >
      {/* Official WhatsApp Glyph */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5 shrink-0 text-[#25D366] transition-colors group-hover:text-white"
        aria-hidden="true"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.42 1.3-1.97 1.38-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.44.54-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.37 1.46.3.15.47.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.66-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.07.12.07.7-.17 1.38z" />
      </svg>
      <span className="text-[11px] font-medium uppercase tracking-[0.12em] sm:text-xs">
        WhatsApp
      </span>
    </a>
  );
}
