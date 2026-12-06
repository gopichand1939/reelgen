import { useState } from 'react';
import {
  Mail,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { InstagramIcon } from '../components/InstagramIcon';
import { PageSEO } from '../components/PageSEO';
import { SectionHeading } from '../components/SectionHeading';
import { BRAND_CONFIG } from '../data/siteData';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    name
      ? `Hello ${BRAND_CONFIG.name}, I am ${name}. ${message || 'I have a question regarding your services.'}`
      : BRAND_CONFIG.whatsappDefaultMessage
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message.trim()) {
      setError('Please provide your name, a valid email address, and your message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const inputBase =
    'mt-1.5 w-full rounded-xl border border-[#DFD3C0] bg-[#FAF7F2] px-4 py-3 text-sm text-[#23201D] placeholder-[#8E7F72] transition-colors focus:border-[#B6935A] focus:outline-none focus:ring-2 focus:ring-[#B6935A]/20';

  return (
    <>
      <PageSEO
        title={`Contact Us | ${BRAND_CONFIG.name}`}
        description="Get in touch with our creative reels studio via WhatsApp, Instagram, email, or our contact form."
      />

      <section className="border-b border-[#DFD3C0]/70 bg-[#F5EFE6]/70 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Contact Studio"
            title="We&apos;d Love to Hear From You."
            description="Reach out for availability, brand collaborations, custom event retainers, or general questions."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#DFD3C0] bg-[#F5EFE6]/70 p-7">
              <h2 className="font-serif text-2xl font-semibold text-[#23201D]">
                Direct Channels
              </h2>
              <p className="mt-2 text-sm text-[#4A443E]">
                Connect with our team through your preferred channel.
              </p>

              <div className="mt-6 space-y-5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-xl border border-[#DFD3C0] bg-[#FAF7F2] p-4 transition-colors hover:border-[#B6935A]"
                >
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#9A7944]" />
                  <div>
                    <p className="text-sm font-semibold text-[#23201D]">Call / WhatsApp Concierge</p>
                    <p className="text-xs text-[#6E5D4F]">{BRAND_CONFIG.whatsappDisplay}</p>
                  </div>
                </a>

                <a
                  href={BRAND_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-xl border border-[#DFD3C0] bg-[#FAF7F2] p-4 transition-colors hover:border-[#B6935A]"
                >
                  <InstagramIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#9A7944]" />
                  <div>
                    <p className="text-sm font-semibold text-[#23201D]">Instagram Profile</p>
                    <p className="text-xs text-[#6E5D4F]">{BRAND_CONFIG.instagramHandle}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="flex items-start gap-4 rounded-xl border border-[#DFD3C0] bg-[#FAF7F2] p-4 transition-colors hover:border-[#B6935A]"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#9A7944]" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#23201D]">Email Address</p>
                    <p className="truncate text-xs text-[#6E5D4F]">{BRAND_CONFIG.email} (Placeholder)</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-xl border border-[#DFD3C0] bg-[#FAF7F2] p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#9A7944]" />
                  <div>
                    <p className="text-sm font-semibold text-[#23201D]">Business Location</p>
                    <p className="text-xs text-[#6E5D4F]">{BRAND_CONFIG.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl border border-[#DFD3C0] bg-[#FAF7F2] p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#9A7944]" />
                  <div>
                    <p className="text-sm font-semibold text-[#23201D]">Studio Hours</p>
                    <p className="text-xs text-[#6E5D4F]">{BRAND_CONFIG.hours}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-[#DFD3C0] bg-[#F5EFE6]/60 p-6 sm:p-10 lg:col-span-7">
            <h2 className="font-serif text-2xl font-semibold text-[#23201D] sm:text-3xl">
              Send Us a Message
            </h2>
            <p className="mt-2 text-sm text-[#4A443E]">
              Have a quick question before booking? Drop a note below.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#B6935A]/50 bg-[#FAF7F2] p-8 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#9A7944]" />
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#23201D]">
                  Message Ready, {name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6E5D4F]">
                  Since this static preview does not have a live mail server connected, you can
                  send your message directly to our WhatsApp concierge with one click.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#23201D] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF7F2]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-full border border-[#DFD3C0] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#23201D]"
                  >
                    Edit Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                {error && (
                  <div className="flex items-center gap-2 rounded-xl border border-[#9E4738]/30 bg-[#FAF7F2] px-4 py-3 text-xs text-[#9E4738]">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4A443E]">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4A443E]">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputBase}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4A443E]">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="e.g., Destination wedding availability"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={inputBase}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4A443E]">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Write your message here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={inputBase}
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#23201D] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF7F2] transition-colors hover:bg-[#3A342F]"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
