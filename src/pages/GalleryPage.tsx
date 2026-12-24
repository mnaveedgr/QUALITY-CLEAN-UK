import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X, ArrowUpRight } from 'lucide-react';
import {
  BEFORE_AFTER_PAIRS,
  BUSINESS_INFO,
  GALLERY_PHOTOS,
  type PageRoute,
} from '../data/siteData';
import { SafeImage } from '../components/SafeImage';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';

interface GalleryPageProps {
  onNavigate: (page: PageRoute) => void;
}

type CategoryFilter = 'all' | 'ovens' | 'carpets' | 'van';

const FILTER_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'ovens', label: 'Ovens & Cookers' },
  { id: 'carpets', label: 'Carpets & Stairs' },
  { id: 'van', label: 'Our Van' },
];

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredPhotos =
    filter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === filter);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((curr) =>
      curr === null ? null : (curr - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((curr) => (curr === null ? null : (curr + 1) % filteredPhotos.length));
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = selectedIndex !== null ? filteredPhotos[selectedIndex] : null;

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-slate-50 border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-brand-700 mb-3">Our Work</p>
            <h1
              className="font-display font-bold tracking-tight text-slate-950"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
            >
              Real results from Yorkshire homes
            </h1>
            <p className="mt-4 text-base text-slate-600 max-w-2xl leading-relaxed">
              Every photo below is from real Quality Clean UK jobs across Harrogate, Yorkshire, and
              the North East—never stock studio mockups.
            </p>
          </div>
          <a
            href={BUSINESS_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800 whitespace-nowrap"
          >
            See latest posts on Facebook
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Interactive Before & After Highlight */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16 border-b border-slate-200">
        <h2 className="font-display text-2xl font-bold text-slate-950 mb-8">
          Before &amp; after comparisons
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {BEFORE_AFTER_PAIRS.map((pair) => (
            <div key={pair.id}>
              <BeforeAfterSlider
                beforeSrc={pair.beforeImage}
                afterSrc={pair.afterImage}
                beforeAlt={pair.beforeAlt}
                afterAlt={pair.afterAlt}
              />
              <h3 className="mt-4 font-display text-lg font-bold text-slate-950">{pair.title}</h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">{pair.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Filterable Full Gallery */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <h2 className="font-display text-2xl font-bold text-slate-950">Photo archive</h2>
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
            role="tablist"
            aria-label="Filter gallery photos"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(tab.id);
                    setSelectedIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="group text-left rounded-xl overflow-hidden border border-slate-200 bg-slate-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
                <SafeImage
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <p className="text-sm font-semibold text-slate-950">{photo.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">{photo.subtitle}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-lg transition-colors cursor-pointer"
          >
            Request a quote for your home
          </button>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/92 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close photo viewer"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous photo"
            className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={activePhoto.src}
              alt={activePhoto.alt}
              loading="eager"
              className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain bg-slate-900"
            />
            <div className="mt-4 text-center text-white">
              <p className="font-display text-base font-semibold">{activePhoto.title}</p>
              <p className="text-sm text-slate-300 mt-0.5">{activePhoto.subtitle}</p>
              <p className="text-xs text-slate-400 mt-2 tabular-nums">
                {selectedIndex + 1} / {filteredPhotos.length}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next photo"
            className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
}
