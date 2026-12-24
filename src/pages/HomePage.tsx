import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Phone, Star } from 'lucide-react';
import {
  AREAS_COVERED,
  BEFORE_AFTER_PAIRS,
  BUSINESS_INFO,
  IMAGES,
  REVIEWS,
  SERVICES,
  type PageRoute,
} from '../data/siteData';
import { SafeImage } from '../components/SafeImage';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activePairId, setActivePairId] = useState<string>(BEFORE_AFTER_PAIRS[0].id);
  const activePair =
    BEFORE_AFTER_PAIRS.find((p) => p.id === activePairId) ?? BEFORE_AFTER_PAIRS[0];

  const ovenService = SERVICES[0];
  const carpetService = SERVICES[1];
  const tenancyService = SERVICES[2];
  const upholsteryService = SERVICES[3];

  return (
    <div>
      {/* Hero Section: balanced 2-column split */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-brand-700 mb-4">
                Harrogate · Yorkshire · North East England
              </p>
              <h1
                className="font-display font-bold tracking-tight text-slate-950 leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)' }}
              >
                Yorkshire’s trusted deep clean specialists since 2014.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Independent, affordable oven, carpet, upholstery, and end of tenancy cleaning for
                homes, landlords, and commercial premises. Run locally by Adam with 5-star results.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 active:bg-brand-800 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                >
                  Get a Free Quote
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-brand-600" aria-hidden="true" />
                  Call {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative w-full h-72 sm:h-96 lg:h-full lg:min-h-[420px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                <SafeImage
                  src={IMAGES.heroVanDales}
                  alt="Quality Clean UK signwritten van parked overlooking the Yorkshire countryside"
                  loading="eager"
                  className="w-full h-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent p-5 sm:p-6">
                  <p className="text-xs sm:text-sm font-medium text-white">
                    Fully equipped mobile unit covering Harrogate, Leeds, York &amp; the North East
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-column Key Facts strip directly below Hero */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tabular-nums">
                Est. 2014
              </p>
              <p className="mt-1 text-sm text-slate-600">Trusted independent local business</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tabular-nums">
                5 / 5 Stars
              </p>
              <p className="mt-1 text-sm text-slate-600">Consistently rated by Yorkshire clients</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tabular-nums">
                From £25
              </p>
              <p className="mt-1 text-sm text-slate-600">Single oven deep clean restoration</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tabular-nums">
                7 Days
              </p>
              <p className="mt-1 text-sm text-slate-600">Open daily, 8:30 AM – 6:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Bento Services Grid */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-medium text-brand-700 mb-2">Cleaning Services</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                Thorough deep cleans for every room
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800 whitespace-nowrap cursor-pointer self-start sm:self-auto"
            >
              View all services &amp; prices
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Marquee Card 1: Oven Cleaning (2 cols) */}
            <article className="lg:col-span-2 group rounded-2xl overflow-hidden border border-slate-200 bg-white flex flex-col">
              <div className="aspect-[16/9] sm:aspect-[16/8] w-full overflow-hidden bg-slate-100">
                <SafeImage
                  src={ovenService.image}
                  alt={ovenService.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span>{ovenService.index}. Oven &amp; Appliance Care</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-brand-700 tabular-nums">
                      {ovenService.priceLabel}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950">
                    {ovenService.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                    {ovenService.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(ovenService.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-brand-700 transition-colors w-fit cursor-pointer"
                >
                  Explore oven cleaning
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Card 2: Upholstery & Leather (1 col) */}
            <article className="group rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
                <SafeImage
                  src={upholsteryService.image}
                  alt={upholsteryService.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span>{upholsteryService.index}. Fabric &amp; Leather</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-brand-700 tabular-nums">
                      {upholsteryService.priceLabel}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-950">
                    {upholsteryService.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {upholsteryService.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(upholsteryService.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-brand-700 transition-colors w-fit cursor-pointer"
                >
                  Explore upholstery care
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Card 3: Carpet Cleaning (1 col) */}
            <article className="group rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
                <SafeImage
                  src={carpetService.image}
                  alt={carpetService.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span>{carpetService.index}. Extraction &amp; Deodorising</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-950">
                    {carpetService.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {carpetService.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(carpetService.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-brand-700 transition-colors w-fit cursor-pointer"
                >
                  Explore carpet cleaning
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Marquee Card 4: End of Tenancy & Commercial (2 cols) */}
            <article className="lg:col-span-2 group rounded-2xl overflow-hidden border border-slate-200 bg-white flex flex-col">
              <div className="aspect-[16/9] sm:aspect-[16/8] w-full overflow-hidden bg-slate-100">
                <SafeImage
                  src={tenancyService.image}
                  alt={tenancyService.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span>{tenancyService.index}. Landlords, Tenants &amp; Offices</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-brand-700">Key-holding available</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950">
                    {tenancyService.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                    {tenancyService.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(tenancyService.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-brand-700 transition-colors w-fit cursor-pointer"
                >
                  Explore tenancy &amp; commercial cleans
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Real Before & After Transformation Proof Section */}
      <section className="bg-slate-50 border-y border-slate-200 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-brand-700 mb-2">Real Local Results</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                See the difference on real Yorkshire jobs
              </h2>

              {/* Functional segmented switcher */}
              <div
                className="mt-6 inline-flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg"
                role="tablist"
                aria-label="Choose before and after comparison"
              >
                {BEFORE_AFTER_PAIRS.map((pair) => {
                  const selected = pair.id === activePair.id;
                  return (
                    <button
                      key={pair.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActivePairId(pair.id)}
                      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'bg-white text-slate-950 shadow-sm'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {pair.label}
                    </button>
                  );
                })}
              </div>

              <h3 className="mt-6 font-display text-xl font-bold text-slate-950">
                {activePair.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                {activePair.description}
              </p>

              <blockquote className="mt-6 pt-6 border-t border-slate-200">
                <p className="text-sm sm:text-base text-slate-800 italic leading-relaxed">
                  &ldquo;{activePair.quote}&rdquo;
                </p>
                <footer className="mt-2 text-xs font-semibold text-slate-600">
                  {activePair.quoteAuthor} · Verified local customer
                </footer>
              </blockquote>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800 cursor-pointer"
                >
                  Browse full photo gallery
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BeforeAfterSlider
                key={activePair.id}
                beforeSrc={activePair.beforeImage}
                afterSrc={activePair.afterImage}
                beforeAlt={activePair.beforeAlt}
                afterAlt={activePair.afterAlt}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Quality Clean UK */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6">
              <div className="w-full h-72 sm:h-96 lg:h-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                <SafeImage
                  src={IMAGES.vanStoneHouseWide}
                  alt="Quality Clean UK Ford Transit van parked outside a traditional Yorkshire stone home"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-brand-700 mb-2">Why Quality Clean UK</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                Friendly local service built around your schedule
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Since 2014, Adam has built Quality Clean UK on honest pricing, reliable arrival
                times, and consistently high standards across single homes, commercial buildings,
                and landlord portfolios.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  {
                    title: 'No need to wait in all day',
                    detail:
                      'Trusted key-holding service with secure drop-off and collection so work can be completed while you are out.',
                  },
                  {
                    title: 'Fully insured & CRB checked',
                    detail:
                      'Complete peace of mind for families, homeowners, landlords, and letting agents.',
                  },
                  {
                    title: 'Straightforward, affordable pricing',
                    detail:
                      'Oven cleans from £25 and upholstery from £15 per item, with clear quotes before we start.',
                  },
                  {
                    title: 'Flexible domestic & commercial packages',
                    detail:
                      'One-off deep cleans, end of tenancy handovers, or tailored long-term property portfolio plans.',
                  },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <Check
                      className="w-5 h-5 text-brand-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm sm:text-base font-semibold text-slate-950">
                        {item.title}
                      </p>
                      <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Preview */}
      <section className="bg-slate-50 border-t border-slate-200 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-medium text-brand-700 mb-2">Customer Reviews</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
                Rated 5 out of 5 across Yorkshire
              </h2>
            </div>
            <div className="flex items-center gap-6">
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-brand-700 whitespace-nowrap"
              >
                Facebook Page
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('reviews')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800 whitespace-nowrap cursor-pointer"
              >
                Read all reviews
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.slice(0, 3).map((review) => (
              <figure
                key={review.name}
                className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-amber-500 mb-4"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="pt-4 border-t border-slate-100">
                  <p className="text-sm font-semibold text-slate-950">{review.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {review.service} · {review.location}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Areas Covered + Direct CTA Band */}
      <section className="bg-white border-t border-slate-200 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="rounded-2xl bg-slate-950 text-white p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-sky-400 mb-3">
                Serving {AREAS_COVERED.slice(0, 6).join(' · ')} &amp; surrounding areas
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Ready for a spotless home or handover clean?
              </h2>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                Call Adam directly for a fast quote or emergency booking, or send your details
                online and we will reply promptly.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-950 bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Request a Free Quote
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-sky-400" aria-hidden="true" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
