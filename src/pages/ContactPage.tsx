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
    'mt-1.5 w-full rounded-xl border border-[#DDD5F3] bg-[#FAFAFC] px-4 py-3 text-sm text-[#181520] placeholder-[#8D879E] transition-colors focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20';

  return (
    <>
      <PageSEO
        title={`Contact Us | ${BRAND_CONFIG.name}`}
        description="Get in touch with our creative reels studio via WhatsApp, Instagram, email, or our contact form."
      />

      <section className="border-b border-[#DDD5F3]/70 bg-[#F5F2FF]/70 py-16 lg:py-24">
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
            <div className="rounded-2xl border border-[#DDD5F3] bg-[#F5F2FF]/70 p-7">
              <h2 className="font-serif text-2xl font-semibold text-[#181520]">
                Direct Channels
              </h2>
              <p className="mt-2 text-sm text-[#4B4658]">
                Connect with our team through your preferred channel.
              </p>

              <div className="mt-6 space-y-5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-xl border border-[#DDD5F3] bg-[#FAFAFC] p-4 transition-colors hover:border-[#8B5CF6]"
                >
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#6D28D9]" />
                  <div>
                    <p className="text-sm font-semibold text-[#181520]">Call / WhatsApp Concierge</p>
                    <p className="text-xs text-[#6E6880]">{BRAND_CONFIG.whatsappDisplay}</p>
                  </div>
                </a>

                <a
                  href={BRAND_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-xl border border-[#DDD5F3] bg-[#FAFAFC] p-4 transition-colors hover:border-[#8B5CF6]"
                >
                  <InstagramIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#6D28D9]" />
                  <div>
                    <p className="text-sm font-semibold text-[#181520]">Instagram Profile</p>
                    <p className="text-xs text-[#6E6880]">{BRAND_CONFIG.instagramHandle}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="flex items-start gap-4 rounded-xl border border-[#DDD5F3] bg-[#FAFAFC] p-4 transition-colors hover:border-[#8B5CF6]"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#6D28D9]" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#181520]">Email Address</p>
                    <p className="truncate text-xs text-[#6E6880]">{BRAND_CONFIG.email} (Placeholder)</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-xl border border-[#DDD5F3] bg-[#FAFAFC] p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#6D28D9]" />
                  <div>
                    <p className="text-sm font-semibold text-[#181520]">Business Location</p>
                    <p className="text-xs text-[#6E6880]">{BRAND_CONFIG.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl border border-[#DDD5F3] bg-[#FAFAFC] p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#6D28D9]" />
                  <div>
                    <p className="text-sm font-semibold text-[#181520]">Studio Hours</p>
                    <p className="text-xs text-[#6E6880]">{BRAND_CONFIG.hours}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-[#DDD5F3] bg-[#F5F2FF]/60 p-6 sm:p-10 lg:col-span-7">
            <h2 className="font-serif text-2xl font-semibold text-[#181520] sm:text-3xl">
              Send Us a Message
            </h2>
            <p className="mt-2 text-sm text-[#4B4658]">
              Have a quick question before booking? Drop a note below.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#8B5CF6]/50 bg-[#FAFAFC] p-8 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#6D28D9]" />
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#181520]">
                  Message Ready, {name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6E6880]">
                  Since this static preview does not have a live mail server connected, you can
                  send your message directly to our WhatsApp concierge with one click.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#181520] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FAFAFC]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-full border border-[#DDD5F3] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#181520]"
                  >
                    Edit Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                {error && (
                  <div className="flex items-center gap-2 rounded-xl border border-[#9E4738]/30 bg-[#FAFAFC] px-4 py-3 text-xs text-[#9E4738]">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4B4658]">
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
                    <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4B4658]">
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
                  <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4B4658]">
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
                  <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4B4658]">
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
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#181520] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FAFAFC] transition-colors hover:bg-[#2D2442]"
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
