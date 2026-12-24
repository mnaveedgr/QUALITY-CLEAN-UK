import { ArrowLeft, ArrowRight, Check, Phone } from 'lucide-react';
import {
  BEFORE_AFTER_PAIRS,
  BUSINESS_INFO,
  IMAGES,
  SERVICES,
  type PageRoute,
  type ServiceItem,
} from '../data/siteData';
import { SafeImage } from '../components/SafeImage';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onNavigate: (page: PageRoute) => void;
}

export function ServiceDetailPage({ service, onNavigate }: ServiceDetailPageProps) {
  const otherServices = SERVICES.filter((s) => s.id !== service.id);
  const matchingBeforeAfter =
    service.id === 'oven-cleaning'
      ? BEFORE_AFTER_PAIRS.find((p) => p.id === 'oven')
      : service.id === 'carpet-cleaning'
        ? BEFORE_AFTER_PAIRS.find((p) => p.id === 'carpet')
        : undefined;

  return (
    <div className="bg-white">
      {/* Header / Breadcrumb + Hero Split */}
      <section className="bg-slate-50 border-b border-slate-200 py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-950 mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All cleaning services
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-brand-700 mb-3 tabular-nums">
                {service.index}. {service.shortTitle} · {service.priceLabel}
              </p>
              <h1
                className="font-display font-bold tracking-tight text-slate-950 leading-[1.1]"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3.2rem)' }}
              >
                {service.title}
              </h1>
              <div className="mt-5 space-y-4 text-base text-slate-600 leading-relaxed">
                {service.description.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-lg transition-colors cursor-pointer"
                >
                  Book or Request Quote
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

            <div className="lg:col-span-6">
              <div className="w-full h-72 sm:h-96 lg:h-full rounded-2xl overflow-hidden bg-slate-200 border border-slate-200">
                <SafeImage
                  src={service.image}
                  alt={service.imageAlt}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process & Pricing */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
              How we clean
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Every job is carried out personally with care and attention to detail.
            </p>
            <ol className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {service.processSteps.map((step, idx) => (
                <li key={step.title} className="py-5 flex gap-5">
                  <span className="font-display text-sm font-bold text-brand-700 tabular-nums mt-0.5">
                    0{idx + 1}.
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-slate-950">{step.title}</h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-slate-950">
                Guide Pricing
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Honest, upfront local pricing with no obligation.
              </p>
              <div className="mt-6 divide-y divide-slate-200">
                {service.pricingTable.map((row) => (
                  <div
                    key={row.item}
                    className="py-3.5 flex items-center justify-between gap-4 text-sm"
                  >
                    <span className="text-slate-800">{row.item}</span>
                    <span className="font-semibold text-slate-950 tabular-nums whitespace-nowrap">
                      {row.price}
                    </span>
                  </div>
                ))}
              </div>
              <ul className="mt-6 pt-6 border-t border-slate-200 space-y-2.5">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="mt-6 w-full py-3 px-4 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-lg transition-colors cursor-pointer"
              >
                Get Your Exact Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Real Photo Proof on Service Pages */}
      {matchingBeforeAfter ? (
        <section className="bg-slate-50 border-t border-slate-200 py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-brand-700 mb-2">Before &amp; After</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
                {matchingBeforeAfter.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {matchingBeforeAfter.description}
              </p>
              <blockquote className="mt-6 pt-5 border-t border-slate-200">
                <p className="text-sm text-slate-800 italic leading-relaxed">
                  &ldquo;{matchingBeforeAfter.quote}&rdquo;
                </p>
                <footer className="mt-2 text-xs font-semibold text-slate-600">
                  {matchingBeforeAfter.quoteAuthor}
                </footer>
              </blockquote>
            </div>
            <div className="lg:col-span-7">
              <BeforeAfterSlider
                beforeSrc={matchingBeforeAfter.beforeImage}
                afterSrc={matchingBeforeAfter.afterImage}
                beforeAlt={matchingBeforeAfter.beforeAlt}
                afterAlt={matchingBeforeAfter.afterAlt}
              />
            </div>
          </div>
        </section>
      ) : null}

      {/* Extra Photos for Oven or Carpet Pages */}
      {service.id === 'oven-cleaning' && (
        <section className="bg-white border-t border-slate-200 py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <h2 className="font-display text-2xl font-bold text-slate-950 mb-8">
              More oven restoration results
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <figure className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <SafeImage
                  src={IMAGES.rangeCookerClean}
                  alt="Clean Bush range cooker and gas burners"
                  className="w-full aspect-[4/3] object-cover"
                />
                <figcaption className="p-4 text-sm font-medium text-slate-800">
                  Range cooker &amp; gas hob deep clean
                </figcaption>
              </figure>
              <figure className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <SafeImage
                  src={IMAGES.singleOvenAfter}
                  alt="Spotless single fan oven after deep cleaning"
                  className="w-full aspect-[4/3] object-cover"
                />
                <figcaption className="p-4 text-sm font-medium text-slate-800">
                  Single fan oven &amp; inner door glass
                </figcaption>
              </figure>
              <figure className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <SafeImage
                  src={IMAGES.doubleOvenAfter}
                  alt="Gleaming double oven racks and cavity after cleaning"
                  className="w-full aspect-[4/3] object-cover"
                />
                <figcaption className="p-4 text-sm font-medium text-slate-800">
                  Double oven racks &amp; cavity polish
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
      )}

      {service.id === 'carpet-cleaning' && (
        <section className="bg-white border-t border-slate-200 py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <h2 className="font-display text-2xl font-bold text-slate-950 mb-8">
              Recent carpet &amp; stair results
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <figure className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <SafeImage
                  src={IMAGES.stairsClean}
                  alt="Freshly deep cleaned carpeted staircase"
                  className="w-full aspect-[4/3] object-cover"
                />
                <figcaption className="p-4 text-sm font-medium text-slate-800">
                  Carpeted staircase restoration
                </figcaption>
              </figure>
              <figure className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <SafeImage
                  src={IMAGES.loungeCarpetFireplace}
                  alt="Deep cleaned living room carpet by fireplace"
                  className="w-full aspect-[4/3] object-cover"
                />
                <figcaption className="p-4 text-sm font-medium text-slate-800">
                  Lounge carpet deodorised &amp; groomed
                </figcaption>
              </figure>
              <figure className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <SafeImage
                  src={IMAGES.loungeCarpetSofas}
                  alt="Living room carpet deep clean contrast between sofas"
                  className="w-full aspect-[4/3] object-cover"
                />
                <figcaption className="p-4 text-sm font-medium text-slate-800">
                  Visible mid-clean traffic lane lift
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
      )}

      {/* Other Services Navigation */}
      <section className="bg-slate-50 border-t border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="font-display text-xl font-bold text-slate-950 mb-6">
            Explore other services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {otherServices.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="text-left bg-white rounded-xl border border-slate-200 hover:border-brand-300 p-5 transition-colors cursor-pointer group"
              >
                <p className="text-xs text-slate-500 tabular-nums mb-1">
                  {item.index} · {item.priceLabel}
                </p>
                <p className="font-display text-base font-bold text-slate-950 group-hover:text-brand-700 transition-colors">
                  {item.shortTitle}
                </p>
                <p className="mt-1.5 text-sm text-slate-600 line-clamp-2">{item.summary}</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
