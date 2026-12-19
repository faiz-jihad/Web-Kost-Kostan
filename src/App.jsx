import React, { useCallback, useEffect, useRef, useState } from 'react';
import { COPY } from './data/translations';
import { useLuxurySmoothScroll, useScrollProgress } from './hooks/useMotion';
import { Navbar } from './components/Navbar';
import { WelcomeLoader } from './components/WelcomeLoader';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ScrollySection } from './components/ScrollySection';
import { AmenitiesSection } from './components/AmenitiesSection';
import { RoomsSection } from './components/RoomsSection';
import { FaqSection } from './components/FaqSection';
import { RoomDetailPage } from './components/RoomDetailPage';
import { BookingPolicyPage } from './components/BookingPolicyPage';
import { ClosingSection } from './components/ClosingSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const STORAGE_KEY = 'kost_h_royani_lang';

function parseRouteFromLocation() {
  if (typeof window === 'undefined') return { page: 'home', roomSlug: null };

  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const pathRoom = pathname.match(/^\/kamar\/(standar|deluxe)$/i);
  if (pathRoom) {
    return { page: 'room', roomSlug: pathRoom[1].toLowerCase() };
  }
  if (/^\/kebijakan-booking$/i.test(pathname)) {
    return { page: 'policy', roomSlug: null };
  }

  // Backward compatibility for legacy hash URLs (#/kamar/..., #/kebijakan-booking)
  const hash = window.location.hash;
  const hashRoom = hash.match(/^#\/kamar\/(standar|deluxe)\/?$/i);
  if (hashRoom) {
    return { page: 'room', roomSlug: hashRoom[1].toLowerCase() };
  }
  if (/^#\/kebijakan-booking\/?$/i.test(hash)) {
    return { page: 'policy', roomSlug: null };
  }

  return { page: 'home', roomSlug: null };
}

export function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'en' ? 'en' : 'id';
    } catch {
      return 'id';
    }
  });

  const [route, setRoute] = useState(() => parseRouteFromLocation());
  const [heroReady, setHeroReady] = useState(false);
  const progressBarRef = useRef(null);
  const t = COPY[lang] || COPY.id;

  const handleLoaderExit = useCallback(() => {
    setHeroReady(true);
  }, []);

  useLuxurySmoothScroll();
  useScrollProgress(progressBarRef);

  useEffect(() => {
    // Normalize legacy hash routes to clean canonical path URLs
    const hash = window.location.hash;
    if (/^#\/(kamar\/(standar|deluxe)|kebijakan-booking)\/?$/i.test(hash)) {
      const cleanPath = hash.replace(/^#/, '').replace(/\/+$/, '').toLowerCase();
      window.history.replaceState(null, '', cleanPath);
      setRoute(parseRouteFromLocation());
    }

    const onPopOrHash = () => {
      setRoute(parseRouteFromLocation());
    };
    window.addEventListener('popstate', onPopOrHash);
    window.addEventListener('hashchange', onPopOrHash);
    return () => {
      window.removeEventListener('popstate', onPopOrHash);
      window.removeEventListener('hashchange', onPopOrHash);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;

    let meta = t.seo.home;
    let routePath = '/';
    if (route.page === 'room' && route.roomSlug) {
      meta = route.roomSlug === 'deluxe' ? t.seo.deluxe : t.seo.standar;
      routePath = `/kamar/${route.roomSlug}`;
    } else if (route.page === 'policy') {
      meta = t.seo.policy;
      routePath = '/kebijakan-booking';
    }

    document.title = meta.title;
    const canonicalUrl = `${window.location.origin}${routePath}`;

    const updateMeta = (selector, attr, value) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    updateMeta('meta[name="description"]', 'content', meta.description);
    updateMeta('meta[property="og:locale"]', 'content', lang === 'en' ? 'en_US' : 'id_ID');
    updateMeta('meta[property="og:title"]', 'content', meta.title);
    updateMeta('meta[property="og:description"]', 'content', meta.description);
    updateMeta('meta[property="og:url"]', 'content', canonicalUrl);
    updateMeta('meta[name="twitter:title"]', 'content', meta.title);
    updateMeta('meta[name="twitter:description"]', 'content', meta.description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, route, t]);

  const handleSelectRoom = useCallback((slug) => {
    const targetPath = `/kamar/${slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    setRoute({ page: 'room', roomSlug: slug });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenPolicy = useCallback(() => {
    const targetPath = '/kebijakan-booking';
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    setRoute({ page: 'policy', roomSlug: null });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleNavigateHome = useCallback((sectionHash = '') => {
    setRoute({ page: 'home', roomSlug: null });
    if (sectionHash && sectionHash.startsWith('#') && !sectionHash.startsWith('#/')) {
      window.history.pushState(null, '', `/${sectionHash}`);
      window.requestAnimationFrame(() => {
        const target = document.querySelector(sectionHash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    } else {
      window.history.pushState(null, '', '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const isDetailPage = route.page !== 'home';

  return (
    <div className="site-shell">
      <WelcomeLoader t={t} onStartExit={handleLoaderExit} />

      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" ref={progressBarRef} />
      </div>

      <a className="skip-link" href="#reveal-section">
        {t.skipLink}
      </a>

      <Navbar
        lang={lang}
        onChangeLang={setLang}
        t={t}
        isDetailPage={isDetailPage}
        onNavigateHome={handleNavigateHome}
      />

      {route.page === 'room' ? (
        <RoomDetailPage
          key={route.roomSlug}
          roomSlug={route.roomSlug}
          t={t}
          onNavigateHome={handleNavigateHome}
          onSelectRoom={handleSelectRoom}
          onOpenPolicy={handleOpenPolicy}
        />
      ) : route.page === 'policy' ? (
        <BookingPolicyPage t={t} onNavigateHome={handleNavigateHome} />
      ) : (
        <>
          <Hero t={t} heroReady={heroReady} />
          <main id="reveal-section" className="main" tabIndex={-1}>
            <div className="grid" aria-hidden="true">
              <div className="grid-line" />
              <div className="grid-line" />
              <div className="grid-line" />
              <div className="grid-line" />
              <div className="grid-line" />
            </div>

            <AboutSection t={t} scrolly={<ScrollySection lang={lang} t={t} />} />
            <AmenitiesSection t={t} />
            <RoomsSection
              t={t}
              onSelectRoom={handleSelectRoom}
              onOpenPolicy={handleOpenPolicy}
            />
            <FaqSection t={t} />
          </main>
          <ClosingSection lang={lang} t={t} />
        </>
      )}

      <Footer
        lang={lang}
        onChangeLang={setLang}
        t={t}
        isDetailPage={isDetailPage}
        onNavigateHome={handleNavigateHome}
        onSelectRoom={handleSelectRoom}
        onOpenPolicy={handleOpenPolicy}
      />
      <FloatingWhatsApp t={t} />
    </div>
  );
}

export default App;
