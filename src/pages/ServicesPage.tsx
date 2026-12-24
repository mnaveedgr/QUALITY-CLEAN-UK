import { ArrowRight, Check, Phone } from 'lucide-react';
import { AREAS_COVERED, BUSINESS_INFO, SERVICES, type PageRoute } from '../data/siteData';
import { SafeImage } from '../components/SafeImage';

interface ServicesPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-slate-50 border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-brand-700 mb-3">Our Cleaning Services</p>
          <h1
            className="font-display font-bold tracking-tight text-slate-950 max-w-3xl"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
          >
            Honest, thorough cleaning across Yorkshire &amp; the North East
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            From single oven restorations starting at £25 to full end of tenancy handovers and
            commercial portfolio contracts.
          </p>
        </div>
      </section>

      {/* Full Service Rows */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-16 sm:space-y-24">
        {SERVICES.map((service, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <div
              key={service.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch pb-16 sm:pb-20 border-b border-slate-200 last:border-b-0 last:pb-0"
            >
              <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                <div className="w-full h-72 sm:h-88 lg:h-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className={`lg:col-span-6 flex flex-col justify-center ${reversed ? 'lg:order-1' : ''}`}>
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                  <span>{service.index}. {service.shortTitle}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-brand-700 tabular-nums">
                    {service.priceLabel}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                  {service.title}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {service.summary}
                </p>

                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(service.id)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                  >
                    Full details &amp; pricing
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="text-sm font-semibold text-brand-700 hover:text-brand-800 cursor-pointer"
                  >
                    Request a quote
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Areas & Quick Guide Pricing */}
      <section className="bg-slate-50 border-t border-slate-200 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-bold text-slate-950">Guide Starting Prices</h2>
            <p className="mt-2 text-sm text-slate-600">
              No hidden extras. Contact us for a fast, exact quote tailored to your property.
            </p>
            <div className="mt-6 bg-white rounded-xl border border-slate-200 divide-y divide-slate-200 overflow-hidden">
              {[
                { label: 'Single Oven Clean', price: 'From £25' },
                { label: 'Hobs & Extractors Add-on', price: 'Small extra charge' },
                { label: 'Upholstery & Dining Chairs', price: 'From £15 / item' },
                { label: 'Deep Carpet Cleaning (with stain & deodoriser)', price: 'Tailored quote' },
                { label: 'End of Tenancy & Commercial Cleans', price: 'Tailored quote' },
              ].map((row) => (
                <div key={row.label} className="px-5 py-4 flex items-center justify-between gap-4 text-sm">
                  <span className="font-medium text-slate-800">{row.label}</span>
                  <span className="font-semibold text-brand-700 tabular-nums whitespace-nowrap">
                    {row.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-950">Areas We Cover</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Based in Harrogate (HG1 3EA), Quality Clean UK travels across Yorkshire and the
                North East for residential homes, letting agents, and commercial premises.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-slate-800">
                {AREAS_COVERED.map((area, i) => (
                  <span key={area}>
                    {area}
                    {i < AREAS_COVERED.length - 1 && (
                      <span className="ml-4 text-slate-300" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-lg transition-colors cursor-pointer"
              >
                Get a Free Quote
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-brand-600" aria-hidden="true" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
