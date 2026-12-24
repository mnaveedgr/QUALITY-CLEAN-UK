import { ArrowRight, ArrowUpRight, Phone, Star } from 'lucide-react';
import { BUSINESS_INFO, IMAGES, REVIEWS, type PageRoute } from '../data/siteData';
import { SafeImage } from '../components/SafeImage';

interface ReviewsPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function ReviewsPage({ onNavigate }: ReviewsPageProps) {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-slate-50 border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p className="text-sm font-medium text-brand-700 mb-3">Reviews &amp; About Us</p>
          <h1
            className="font-display font-bold tracking-tight text-slate-950 max-w-3xl"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
          >
            Built on word-of-mouth trust across Harrogate &amp; Yorkshire
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            Read what local homeowners, landlords, and repeat clients say about Adam and Quality
            Clean UK.
          </p>
        </div>
      </section>

      {/* About Story */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 border-b border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5">
            <div className="w-full h-72 sm:h-96 lg:h-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
              <SafeImage
                src={IMAGES.vanStoneHouseSquare}
                alt="Quality Clean UK van displaying service list and phone number 07703 468183"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-brand-700 mb-2">Established 2014</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
              A local independent cleaning business that cares about the finish
            </h2>
            <div className="mt-5 space-y-4 text-base text-slate-600 leading-relaxed">
              <p>
                Based at {BUSINESS_INFO.address}, Quality Clean UK was founded in 2014 to give
                households and businesses across Yorkshire and the North East a straightforward,
                reliable alternative to expensive national franchises.
              </p>
              <p>
                When you book Quality Clean UK, you deal directly with {BUSINESS_INFO.owner}—from
                your first quote to the final inspection. Whether it is a single oven needing a
                showroom restoration, deep-cleaned living room carpets, leather and fabric sofa
                care, or a multi-property landlord contract, every job receives the same thorough
                attention.
              </p>
              <p>
                We are fully insured, CRB checked, and happily arrange secure key drop-offs or
                collections so you do not have to rearrange your day.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-semibold">
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-brand-700 hover:text-brand-800"
              >
                Visit Quality Clean UK on Facebook
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <span className="text-slate-300" aria-hidden="true">
                |
              </span>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-slate-900 hover:text-brand-700 tabular-nums"
              >
                <Phone className="w-4 h-4 text-brand-600" aria-hidden="true" />
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* All Reviews */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950">
              Verified customer testimonials
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Consistently rated 5 out of 5 stars across domestic, carpet, sofa, and oven cleans.
            </p>
          </div>
          <a
            href={BUSINESS_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-brand-700 whitespace-nowrap"
          >
            Read more on Facebook
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <figure
              key={review.name}
              className="bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-amber-500 mb-4"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="text-sm sm:text-base text-slate-800 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="pt-4 border-t border-slate-200">
                <p className="text-sm font-semibold text-slate-950">{review.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {review.service} · {review.location}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 pt-10 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-xl font-bold text-slate-950">
              Ready to book your clean with Adam?
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Open Monday to Sunday, 8:30 AM – 6:00 PM across Yorkshire and the North East.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            Get a Free Quote
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
