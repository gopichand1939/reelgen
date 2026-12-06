import { useState, useEffect } from 'react';
import { CheckCircle2, MessageCircle, Send, AlertCircle } from 'lucide-react';
import { BRAND_CONFIG, EVENT_TYPES } from '../data/siteData';

interface BookingFormProps {
  initialEventType?: string;
  initialPackage?: string;
}

interface FormState {
  name: string;
  mobile: string;
  email: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  preferredPackage: string;
  requirements: string;
}

const PACKAGE_OPTIONS = [
  'Standard Marriage Package (Marriage Only)',
  'Medium Marriage Package (Recommended · Marriage Only)',
  'Premium Marriage Package (Marriage Only)',
  'Customised Package (Non-Marriage / Custom Shoot)',
];

export function BookingForm({ initialEventType = '', initialPackage = '' }: BookingFormProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    mobile: '',
    email: '',
    eventType: initialEventType || EVENT_TYPES[0],
    eventDate: '',
    eventLocation: '',
    preferredPackage: initialPackage || 'Medium Marriage Package (Recommended · Marriage Only)',
    requirements: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialEventType) {
      setForm((prev) => ({ ...prev, eventType: initialEventType }));
    }
  }, [initialEventType]);

  useEffect(() => {
    if (initialPackage) {
      setForm((prev) => ({ ...prev, preferredPackage: initialPackage }));
    }
  }, [initialPackage]);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) newErrors.name = 'Please enter your full name.';
    if (!form.mobile.trim() || !/^[+\d\s()-]{8,18}$/.test(form.mobile.trim())) {
      newErrors.mobile = 'Please enter a valid mobile number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!form.eventType.trim()) newErrors.eventType = 'Please select an event type.';
    if (!form.eventDate.trim()) newErrors.eventDate = 'Please select your event date.';
    if (!form.eventLocation.trim()) newErrors.eventLocation = 'Please enter the event city or venue.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const buildWhatsAppLink = () => {
    const message = [
      `Hello ${BRAND_CONFIG.name}, I'd like to book an event:`,
      `• Name: ${form.name || 'Not specified'}`,
      `• Mobile: ${form.mobile || 'Not specified'}`,
      `• Email: ${form.email || 'Not specified'}`,
      `• Event Type: ${form.eventType}`,
      `• Event Date: ${form.eventDate || 'TBD'}`,
      `• Location: ${form.eventLocation || 'TBD'}`,
      `• Preferred Package: ${form.preferredPackage}`,
      form.requirements ? `• Notes: ${form.requirements}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#B6935A]/50 bg-[#F5EFE6] p-8 text-center sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FAF7F2] text-[#9A7944] shadow-sm">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-serif text-3xl font-semibold text-[#23201D]">
          Enquiry Prepared for {form.name}
        </h3>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#4A443E]">
          Thank you for sharing your celebration details for{' '}
          <span className="font-medium text-[#23201D]">{form.eventType}</span> in{' '}
          <span className="font-medium text-[#23201D]">{form.eventLocation}</span>.
        </p>
        <div className="mx-auto mt-4 max-w-lg rounded-xl border border-[#DFD3C0] bg-[#FAF7F2] px-4 py-3 text-xs leading-relaxed text-[#6E5D4F]">
          Note: Automated email/CRM submission is not connected in this static preview. To
          deliver your enquiry directly to our creative team right now, please send it via
          WhatsApp below.
        </div>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#23201D] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAF7F2] transition-colors hover:bg-[#3A342F] sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" />
            Send Enquiry via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex w-full items-center justify-center rounded-full border border-[#DFD3C0] bg-[#FAF7F2] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#23201D] transition-colors hover:border-[#B6935A] sm:w-auto"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'mt-1.5 w-full rounded-xl border border-[#DFD3C0] bg-[#FAF7F2] px-4 py-3 text-sm text-[#23201D] placeholder-[#8E7F72] transition-colors focus:border-[#B6935A] focus:outline-none focus:ring-2 focus:ring-[#B6935A]/20';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-name" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4A443E]">
            Customer Name *
          </label>
          <input
            id="booking-name"
            type="text"
            placeholder="e.g., Ananya Sharma"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputBase}
          />
          {errors.name && (
            <p className="mt-1 flex items-center gap-1 text-xs text-[#9E4738]">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="booking-mobile" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4A443E]">
            Mobile Number *
          </label>
          <input
            id="booking-mobile"
            type="tel"
            placeholder="+91 98765 43210"
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            className={inputBase}
          />
          {errors.mobile && (
            <p className="mt-1 flex items-center gap-1 text-xs text-[#9E4738]">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.mobile}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-email" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4A443E]">
            Email Address *
          </label>
          <input
            id="booking-email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputBase}
          />
          {errors.email && (
            <p className="mt-1 flex items-center gap-1 text-xs text-[#9E4738]">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="booking-event-type" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4A443E]">
            Event Type *
          </label>
          <select
            id="booking-event-type"
            value={form.eventType}
            onChange={(e) => setForm({ ...form, eventType: e.target.value })}
            className={inputBase}
          >
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-date" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4A443E]">
            Event Date *
          </label>
          <input
            id="booking-date"
            type="date"
            value={form.eventDate}
            onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
            className={inputBase}
          />
          {errors.eventDate && (
            <p className="mt-1 flex items-center gap-1 text-xs text-[#9E4738]">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.eventDate}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="booking-location" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4A443E]">
            Event Location *
          </label>
          <input
            id="booking-location"
            type="text"
            placeholder="City / Venue (e.g., Udaipur)"
            value={form.eventLocation}
            onChange={(e) => setForm({ ...form, eventLocation: e.target.value })}
            className={inputBase}
          />
          {errors.eventLocation && (
            <p className="mt-1 flex items-center gap-1 text-xs text-[#9E4738]">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.eventLocation}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="booking-package" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4A443E]">
          Preferred Package
        </label>
        <select
          id="booking-package"
          value={form.preferredPackage}
          onChange={(e) => setForm({ ...form, preferredPackage: e.target.value })}
          className={inputBase}
        >
          {PACKAGE_OPTIONS.map((pkg) => (
            <option key={pkg} value={pkg}>
              {pkg}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="booking-notes" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4A443E]">
          Additional Requirements
        </label>
        <textarea
          id="booking-notes"
          rows={4}
          placeholder="Tell us about your functions, number of days, aesthetic preferences, or brand goals..."
          value={form.requirements}
          onChange={(e) => setForm({ ...form, requirements: e.target.value })}
          className={inputBase}
        />
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#23201D] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF7F2] transition-all hover:bg-[#3A342F]"
        >
          <Send className="h-3.5 w-3.5" />
          Submit Enquiry
        </button>
        <a
          href={buildWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DFD3C0] bg-[#FAF7F2] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#23201D] transition-colors hover:border-[#B6935A] hover:bg-[#EAE0D0]/50"
        >
          <MessageCircle className="h-4 w-4 text-[#9A7944]" />
          WhatsApp Direct
        </a>
      </div>
    </form>
  );
}
