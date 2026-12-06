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
      <div className="rounded-2xl border border-[#8B5CF6]/50 bg-[#F5F2FF] p-8 text-center sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FAFAFC] text-[#6D28D9] shadow-sm">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-serif text-3xl font-semibold text-[#181520]">
          Enquiry Prepared for {form.name}
        </h3>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#4B4658]">
          Thank you for sharing your celebration details for{' '}
          <span className="font-medium text-[#181520]">{form.eventType}</span> in{' '}
          <span className="font-medium text-[#181520]">{form.eventLocation}</span>.
        </p>
        <div className="mx-auto mt-4 max-w-lg rounded-xl border border-[#DDD5F3] bg-[#FAFAFC] px-4 py-3 text-xs leading-relaxed text-[#6E6880]">
          Note: Automated email/CRM submission is not connected in this static preview. To
          deliver your enquiry directly to our creative team right now, please send it via
          WhatsApp below.
        </div>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#181520] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#FAFAFC] transition-colors hover:bg-[#2D2442] sm:w-auto"
          >
            <MessageCircle className="h-4 w-4" />
            Send Enquiry via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex w-full items-center justify-center rounded-full border border-[#DDD5F3] bg-[#FAFAFC] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#181520] transition-colors hover:border-[#8B5CF6] sm:w-auto"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'mt-1.5 w-full rounded-xl border border-[#DDD5F3] bg-[#FAFAFC] px-4 py-3 text-sm text-[#181520] placeholder-[#8D879E] transition-colors focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/20';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-name" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4B4658]">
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
          <label htmlFor="booking-mobile" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4B4658]">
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
          <label htmlFor="booking-email" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4B4658]">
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
          <label htmlFor="booking-event-type" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4B4658]">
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
          <label htmlFor="booking-date" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4B4658]">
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
          <label htmlFor="booking-location" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4B4658]">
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
        <label htmlFor="booking-package" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4B4658]">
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
        <label htmlFor="booking-notes" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4B4658]">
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
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#181520] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FAFAFC] transition-all hover:bg-[#2D2442]"
        >
          <Send className="h-3.5 w-3.5" />
          Submit Enquiry
        </button>
        <a
          href={buildWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DDD5F3] bg-[#FAFAFC] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#181520] transition-colors hover:border-[#8B5CF6] hover:bg-[#EBE5FA]/50"
        >
          <MessageCircle className="h-4 w-4 text-[#6D28D9]" />
          WhatsApp Direct
        </a>
      </div>
    </form>
  );
}
