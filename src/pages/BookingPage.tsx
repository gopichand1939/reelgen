import { useSearchParams } from 'react-router-dom';
import { MessageCircle, CalendarCheck, Sparkles, Clock } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { SectionHeading } from '../components/SectionHeading';
import { BookingForm } from '../components/BookingForm';
import { BRAND_CONFIG } from '../data/siteData';

export function BookingPage() {
  const [searchParams] = useSearchParams();
  const initialEvent = searchParams.get('event') || '';
  const initialPackage = searchParams.get('package') || '';

  const directWhatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    BRAND_CONFIG.whatsappDefaultMessage
  )}`;

  return (
    <>
      <PageSEO
        title={`Book Your Event | ${BRAND_CONFIG.name}`}
        description="Reserve your wedding, celebration, or brand reel production dates. Submit an enquiry or connect directly via WhatsApp."
      />

      <section className="border-b border-[#DFD3C0]/70 bg-[#F5EFE6]/70 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Booking & Enquiry"
            title="Reserve Your Celebration Dates."
            description="Share your event details below to check availability and receive a curated package recommendation, or connect instantly via WhatsApp."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Booking Form */}
          <div className="rounded-3xl border border-[#DFD3C0] bg-[#F5EFE6]/60 p-6 sm:p-10 lg:col-span-8">
            <h2 className="font-serif text-2xl font-semibold text-[#23201D] sm:text-3xl">
              Event Enquiry Form
            </h2>
            <p className="mt-2 mb-8 text-sm text-[#4A443E]">
              Fields marked with * are required so we can prepare an accurate proposal.
            </p>
            <BookingForm
              initialEventType={initialEvent}
              initialPackage={initialPackage}
            />
          </div>

          {/* Sidebar Info */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-[#B6935A]/60 bg-[#FAF7F2] p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5EFE6] text-[#9A7944]">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-[#23201D]">
                Prefer WhatsApp?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A443E]">
                Chat directly with our booking concierge for quick date checks and custom
                multi-event quotes.
              </p>
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#23201D] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF7F2] transition-colors hover:bg-[#3A342F]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>

            <div className="rounded-2xl border border-[#DFD3C0] bg-[#F5EFE6]/70 p-7 space-y-5">
              <h3 className="font-serif text-xl font-semibold text-[#23201D]">
                What Happens Next
              </h3>
              <div className="flex items-start gap-3">
                <CalendarCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7944]" />
                <div>
                  <p className="text-sm font-medium text-[#23201D]">1. Date Confirmation</p>
                  <p className="text-xs leading-relaxed text-[#6E5D4F]">
                    We verify crew availability for your event dates and location.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7944]" />
                <div>
                  <p className="text-sm font-medium text-[#23201D]">2. Creative Discovery</p>
                  <p className="text-xs leading-relaxed text-[#6E5D4F]">
                    A brief call to align on your aesthetic, music taste, and deliverables.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7944]" />
                <div>
                  <p className="text-sm font-medium text-[#23201D]">3. Lock Your Dates</p>
                  <p className="text-xs leading-relaxed text-[#6E5D4F]">
                    Confirm your package to reserve your production team exclusively.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
