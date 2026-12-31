import { useEffect, useState } from 'react';
import { CookieNotice } from './components/layout/CookieNotice';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import {
  getPathFromRoute,
  getRouteFromPath,
  ROUTE_SEO,
  SITE_ORIGIN,
  type RouteId,
} from './data/navigation';
import { isServiceRoute } from './data/services';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage, type ContactPrefill } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PartnersPage } from './pages/PartnersPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ServicePage } from './pages/ServicePage';
import { TechnologyPage } from './pages/TechnologyPage';
import { TermsPage } from './pages/TermsPage';
import { WhatWeDoPage } from './pages/WhatWeDoPage';

const COOKIE_STORAGE_KEY = 'ecostawi_cookie_consent';

function readInitialRoute(): RouteId {
  if (typeof window === 'undefined') {
    return 'home';
  }
  return getRouteFromPath(window.location.pathname);
}

function readCookieBannerVisibility(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  try {
    return !window.localStorage.getItem(COOKIE_STORAGE_KEY);
  } catch {
    return true;
  }
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RouteId>(readInitialRoute);
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | undefined>(
    undefined,
  );
  const [cookieNoticeVisible, setCookieNoticeVisible] = useState<boolean>(
    readCookieBannerVisibility,
  );

  // Sync browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setContactPrefill(undefined);
      setCurrentRoute(getRouteFromPath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync page title, meta description, Open Graph, canonical URL, and robots meta
  useEffect(() => {
    const seo = ROUTE_SEO[currentRoute];
    const routePath = getPathFromRoute(currentRoute);
    const fullUrl = `${SITE_ORIGIN}${routePath}`;

    document.title = seo.title;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', seo.description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', seo.title);
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', seo.description);
    }

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', fullUrl);
    }

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) {
      twitterTitle.setAttribute('content', seo.title);
    }

    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) {
      twitterDesc.setAttribute('content', seo.description);
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (currentRoute === 'not-found') {
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.setAttribute('name', 'robots');
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.setAttribute('content', 'noindex, nofollow');
    } else if (robotsMeta) {
      robotsMeta.remove();
    }
  }, [currentRoute]);

  const handleNavigate = (route: RouteId, prefill?: ContactPrefill) => {
    setContactPrefill(route === 'contact' ? prefill : undefined);
    setCurrentRoute(route);

    const targetPath = getPathFromRoute(route);
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      window.history.pushState({ route }, '', targetPath);
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const handleCookieChoice = (choice: 'all' | 'essential') => {
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, choice);
    } catch {
      // Ignore storage failures in restricted browser modes
    }
    setCookieNoticeVisible(false);
  };

  const renderPage = () => {
    if (currentRoute === 'home') {
      return <HomePage onNavigate={handleNavigate} />;
    }
    if (currentRoute === 'about') {
      return <AboutPage onNavigate={handleNavigate} />;
    }
    if (currentRoute === 'what-we-do') {
      return <WhatWeDoPage onNavigate={handleNavigate} />;
    }
    if (isServiceRoute(currentRoute)) {
      return <ServicePage serviceId={currentRoute} onNavigate={handleNavigate} />;
    }
    if (currentRoute === 'technology') {
      return <TechnologyPage onNavigate={handleNavigate} />;
    }
    if (currentRoute === 'partners') {
      return <PartnersPage onNavigate={handleNavigate} />;
    }
    if (currentRoute === 'contact') {
      return <ContactPage prefill={contactPrefill} onNavigate={handleNavigate} />;
    }
    if (currentRoute === 'privacy') {
      return <PrivacyPage onNavigate={handleNavigate} />;
    }
    if (currentRoute === 'terms') {
      return <TermsPage onNavigate={handleNavigate} />;
    }
    return <NotFoundPage onNavigate={handleNavigate} />;
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-forest-900 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header currentRoute={currentRoute} onNavigate={handleNavigate} />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {renderPage()}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenCookieSettings={() => setCookieNoticeVisible(true)}
      />

      <CookieNotice
        visible={cookieNoticeVisible}
        onAcceptAll={() => handleCookieChoice('all')}
        onEssentialOnly={() => handleCookieChoice('essential')}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
