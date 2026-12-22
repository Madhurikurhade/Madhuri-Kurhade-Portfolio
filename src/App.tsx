import { useCallback, useEffect, useState } from 'react';
import { AmericanaCaseStudy } from './components/AmericanaCaseStudy';
import { BajajMarketsCaseStudy } from './components/BajajMarketsCaseStudy';
import { HomePage } from './components/HomePage';
import { LightboxModal } from './components/LightboxModal';
import { MigrationAutomationCaseStudy } from './components/MigrationAutomationCaseStudy';
import { Navbar, type PageRoute } from './components/Navbar';
import { TruvaCasetifyCaseStudy } from './components/TruvaCasetifyCaseStudy';
import { UnicefCaseStudy } from './components/UnicefCaseStudy';

const VALID_ROUTES = new Set<PageRoute>([
  'home',
  'bajaj-markets',
  'americana',
  'unicef',
  'truva-casetify',
  'migration-automation',
]);

function parseHashRoute(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase() as PageRoute;
  return VALID_ROUTES.has(raw) ? raw : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseHashRoute());
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseHashRoute());
      setLightbox(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((page: PageRoute, sectionId?: string) => {
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setCurrentPage(page);
    setLightbox(null);

    if (page === 'home' && sectionId && sectionId !== 'top') {
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: sectionId === 'top' ? 'smooth' : 'auto' });
    }
  }, []);

  const openLightbox = useCallback((src: string, alt: string) => {
    setLightbox({ src, alt });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  return (
    <div className="min-h-screen bg-[#f6f4f0] text-[#191100]">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
      {currentPage === 'bajaj-markets' && (
        <BajajMarketsCaseStudy onNavigate={handleNavigate} onOpenLightbox={openLightbox} />
      )}
      {currentPage === 'americana' && (
        <AmericanaCaseStudy onNavigate={handleNavigate} onOpenLightbox={openLightbox} />
      )}
      {currentPage === 'unicef' && (
        <UnicefCaseStudy onNavigate={handleNavigate} onOpenLightbox={openLightbox} />
      )}
      {currentPage === 'truva-casetify' && (
        <TruvaCasetifyCaseStudy onNavigate={handleNavigate} />
      )}
      {currentPage === 'migration-automation' && (
        <MigrationAutomationCaseStudy onNavigate={handleNavigate} />
      )}

      <LightboxModal
        src={lightbox?.src ?? null}
        alt={lightbox?.alt ?? ''}
        onClose={closeLightbox}
      />
    </div>
  );
}
