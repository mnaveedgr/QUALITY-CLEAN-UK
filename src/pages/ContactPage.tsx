import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { AREAS_COVERED, BUSINESS_INFO } from '../data/siteData';

const SERVICE_OPTIONS = [
  'Single Oven Clean (from £25)',
  'Double Oven / Range Cooker Clean',
  'Hob & Extractor Add-on',
  'Deep Carpet Cleaning',
  'Upholstery / Leather Cleaning (from £15/item)',
  'End of Tenancy Clean',
  'Commercial / Property Portfolio Clean',
  'Antibacterial Deep Clean',
];

interface FormState {
  name: string;
  phone: string;
  email: string;
  postcode: string;
  service: string;
  preferredDate: string;
  keyHolding: boolean;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  phone: '',
  email: '',
  postcode: '',
  service: SERVICE_OPTIONS[0],
  preferredDate: '',
  keyHolding: false,
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const cleanPhone = form.phone.replace(/\s+/g, '');
    if (!cleanPhone || !/^\+?\d{10,13}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid UK phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.postcode.trim()) {
      nextErrors.postcode = 'Please enter your town or postcode.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted({ ...form });
  };

  const buildMailtoHref = (data: FormState) => {
    const subject = encodeURIComponent(`Quote Request: ${data.service} — ${data.name}`);
    const body = encodeURIComponent(
      [
        `Name: ${data.name}`,
        `Phone: ${data.phone}`,
        `Email: ${data.email}`,
        `Area / Postcode: ${data.postcode}`,
        `Service Requested: ${data.service}`,
        data.preferredDate ? `Preferred Date: ${data.preferredDate}` : '',
        `Key drop-off / collection needed: ${data.keyHolding ? 'Yes' : 'No'}`,
        '',
        'Details:',
        data.message || 'No additional notes provided.',
      ]
        .filter((line) => line !== undefined)
        .join('\n')
    );
    return `mailto:${BUSINESS_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-slate-50 border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-brand-700 mb-3">Contact &amp; Free Quote</p>
          <h1
            className="font-display font-bold tracking-tight text-slate-950 max-w-3xl"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
          >
            Get a fast, no-obligation quote
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            Call Adam directly for urgent or emergency bookings, or tell us about your oven,
            carpets, sofas, or property handover below.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Form Column */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="font-display text-xl font-bold text-slate-950">
                      Quote request prepared for {submitted.name}
                    </h2>
                    <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                      Thank you for getting in touch. To send your enquiry straight to Adam&apos;s
                      inbox, click the button below—or call directly on{' '}
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-semibold text-slate-950 underline tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>
                </div>

                <dl className="mt-6 pt-6 border-t border-emerald-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-slate-600">Service</dt>
                    <dd className="font-semibold text-slate-950 mt-0.5">{submitted.service}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-600">Area / Postcode</dt>
                    <dd className="font-semibold text-slate-950 mt-0.5">{submitted.postcode}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-600">Phone</dt>
                    <dd className="font-semibold text-slate-950 mt-0.5 tabular-nums">
                      {submitted.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-600">Key-holding requested</dt>
                    <dd className="font-semibold text-slate-950 mt-0.5">
                      {submitted.keyHolding ? 'Yes' : 'No'}
                    </dd>
                  </div>
                </dl>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref(submitted)}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-lg transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Send via Email App
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setForm(INITIAL_FORM);
                    }}
                    className="px-5 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                  >
                    Submit another request
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, name: e.target.value }));
                        setErrors((err) => ({ ...err, name: undefined }));
                      }}
                      placeholder="e.g. Sarah Thompson"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, phone: e.target.value }));
                        setErrors((err) => ({ ...err, phone: undefined }));
                      }}
                      placeholder="e.g. 07703 468183"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, email: e.target.value }));
                        setErrors((err) => ({ ...err, email: undefined }));
                      }}
                      placeholder="you@example.co.uk"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-postcode"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Town or Postcode <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-postcode"
                      type="text"
                      required
                      value={form.postcode}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, postcode: e.target.value }));
                        setErrors((err) => ({ ...err, postcode: undefined }));
                      }}
                      placeholder="e.g. Harrogate, HG1"
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600"
                    />
                    {errors.postcode && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.postcode}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Service Needed
                    </label>
                    <select
                      id="contact-service"
                      value={form.service}
                      onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-date"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Preferred Date (optional)
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      value={form.preferredDate}
                      onChange={(e) => setForm((f) => ({ ...f, preferredDate: e.target.value }))}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-900 mb-1.5"
                  >
                    Tell us about your job (optional)
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Number of rooms, oven type, stubborn stains, parking access, or end of tenancy deadlines..."
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-brand-600"
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.keyHolding}
                    onChange={(e) => setForm((f) => ({ ...f, keyHolding: e.target.checked }))}
                    className="mt-1 w-4 h-4 accent-brand-600 rounded"
                  />
                  <span className="text-sm text-slate-700">
                    I would like to arrange secure key drop-off or collection (no need to be home
                    during the clean).
                  </span>
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 active:bg-brand-800 rounded-lg transition-colors cursor-pointer"
                >
                  Prepare Quote Request
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact Details Sidebar */}
          <aside className="lg:col-span-5">
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-950">
                  Direct Contact Details
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Prefer to speak directly? Give Adam a call for fast availability and emergency
                  cleans.
                </p>
              </div>

              <div className="space-y-5 pt-2">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Phone</p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="text-base font-bold text-slate-950 hover:text-brand-700 tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Email</p>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="text-sm font-semibold text-slate-950 hover:text-brand-700 break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Base Address</p>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Opening Hours</p>
                    <p className="text-sm text-slate-800">{BUSINESS_INFO.hours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200">
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-4 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:border-brand-400 rounded-lg transition-colors"
                >
                  Message us on Facebook
                  <ArrowUpRight className="w-4 h-4 text-brand-600" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <p className="text-xs font-semibold text-slate-700 mb-2">Service areas</p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {AREAS_COVERED.join(' · ')}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
