import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { BUSINESS_INFO, IMAGES, type PageRoute } from '../data/siteData';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Services', route: 'services' },
  { label: 'Our Work', route: 'gallery' },
  { label: 'Reviews', route: 'reviews' },
  { label: 'Contact', route: 'contact' },
];

const SERVICE_SUBROUTES: PageRoute[] = [
  'services',
  'oven-cleaning',
  'carpet-cleaning',
  'upholstery-cleaning',
  'end-of-tenancy',
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-6 sm:gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          aria-label="Quality Clean UK home"
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600 rounded-md"
        >
          <img
            src={IMAGES.logo}
            alt="Quality Clean UK — Deep Clean Specialist"
            className="h-10 sm:h-12 w-auto max-w-[180px] sm:max-w-none object-contain mix-blend-multiply"
            referrerPolicy="no-referrer"
          />
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.route === 'services'
                ? SERVICE_SUBROUTES.includes(currentPage)
                : currentPage === item.route;

            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 py-1 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600 ${
                  isActive
                    ? 'text-slate-900 border-brand-600'
                    : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-brand-600 hover:bg-brand-700 active:bg-brand-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            Get a Free Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-5 pt-2 pb-6">
          <nav className="flex flex-col divide-y divide-slate-100" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.route === 'services'
                  ? SERVICE_SUBROUTES.includes(currentPage)
                  : currentPage === item.route;

              return (
                <a
                  key={item.route}
                  href={`#${item.route}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.route);
                  }}
                  className={`py-3.5 text-base font-medium ${
                    isActive ? 'text-brand-600' : 'text-slate-700'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="w-full py-3 px-4 text-sm font-medium text-white bg-brand-600 hover:bg-brand-700 rounded-lg transition-colors cursor-pointer"
            >
              Get a Free Quote
            </button>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="w-full py-3 px-4 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center justify-center gap-2 tabular-nums transition-colors"
            >
              <Phone className="w-4 h-4 text-brand-600" aria-hidden="true" />
              Call {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
