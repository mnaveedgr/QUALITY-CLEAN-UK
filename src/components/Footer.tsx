import { ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO, IMAGES, SERVICES, type PageRoute } from '../data/siteData';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label="Quality Clean UK home"
              className="inline-flex items-center bg-white rounded-xl px-3.5 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
            >
              <img
                src={IMAGES.logo}
                alt="Quality Clean UK — Deep Clean Specialist"
                className="h-12 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </a>
            <p className="text-sm leading-relaxed text-slate-400 max-w-xs">
              Independent Harrogate-based deep clean specialists established in{' '}
              {BUSINESS_INFO.established}. Serving domestic homes, commercial premises, and
              property portfolios across {BUSINESS_INFO.region}.
            </p>
            <a
              href={BUSINESS_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 hover:text-sky-300 transition-colors"
            >
              Follow us on Facebook
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Services column */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#${service.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(service.id);
                    }}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {service.shortTitle}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  All Cleaning Services
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links column */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('gallery');
                  }}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Our Work &amp; Gallery
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('reviews');
                  }}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Customer Reviews
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Request a Free Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-white font-semibold tabular-nums hover:text-sky-400 transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="leading-relaxed">{BUSINESS_INFO.address}</li>
              <li className="text-slate-400">{BUSINESS_INFO.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>Harrogate · Yorkshire · North East England</p>
        </div>
      </div>
    </footer>
  );
}
