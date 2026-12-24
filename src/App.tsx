import { useState, useEffect, useCallback } from 'react';
import { SERVICES, type PageRoute } from './data/siteData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { GalleryPage } from './pages/GalleryPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'services',
  'oven-cleaning',
  'carpet-cleaning',
  'upholstery-cleaning',
  'end-of-tenancy',
  'gallery',
  'reviews',
  'contact',
];

function getRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').trim() as PageRoute;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getRouteFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((page: PageRoute) => {
    if (window.location.hash !== `#${page}`) {
      window.location.hash = `#${page}`;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setCurrentPage(page);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'services':
        return <ServicesPage onNavigate={navigate} />;
      case 'oven-cleaning':
      case 'carpet-cleaning':
      case 'upholstery-cleaning':
      case 'end-of-tenancy': {
        const matched = SERVICES.find((s) => s.id === currentPage);
        return matched ? (
          <ServiceDetailPage service={matched} onNavigate={navigate} />
        ) : (
          <ServicesPage onNavigate={navigate} />
        );
      }
      case 'gallery':
        return <GalleryPage onNavigate={navigate} />;
      case 'reviews':
        return <ReviewsPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar currentPage={currentPage} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
