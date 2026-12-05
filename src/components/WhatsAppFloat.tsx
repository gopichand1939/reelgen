import { MessageCircle } from 'lucide-react';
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
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-30 flex items-center gap-2.5 rounded-full border border-[#B6935A]/50 bg-[#23201D] px-4 py-3 text-[#FAF7F2] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3A342F] sm:bottom-7 sm:right-7"
    >
      <MessageCircle className="h-5 w-5 text-[#EAE0D0] transition-transform group-hover:scale-105" />
      <span className="hidden text-xs font-medium uppercase tracking-[0.12em] sm:inline">
        WhatsApp Enquiry
      </span>
    </a>
  );
}
