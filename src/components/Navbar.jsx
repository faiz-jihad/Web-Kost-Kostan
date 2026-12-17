import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { waLink } from '../data/kostData';
import { useScrolled } from '../hooks/useMotion';
import { BrandMark } from './BrandMark';
import { FlagEN, FlagID } from './FlagIcon';

export function Navbar({ lang, onChangeLang, t, isDetailPage = false, onNavigateHome }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const isScrolled = useScrolled(48);
  const solidNav = isScrolled || isDetailPage;

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeMenu();
    };
    const onResize = () => {
      if (window.innerWidth > 767) closeMenu();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    if (isDetailPage || typeof IntersectionObserver === 'undefined') {
      setActiveSection(isDetailPage ? 'kamar' : '');
      return;
    }

    const sections = t.nav.items.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [t.nav.items, isDetailPage]);

  const handleNavClick = (event, href) => {
    closeMenu();
    event.preventDefault();
    if (isDetailPage) {
      onNavigateHome(href);
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', href);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className={`navbar${solidNav ? ' is-scrolled' : ''}`}>
        <div className="nav-container">
          <a
            className="brand"
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            aria-label={t.nav.backToTop}
          >
            <span className="brand-logo-wrap">
              <BrandMark size={38} tone={solidNav ? 'brand' : 'auto'} />
            </span>
            <span>
              KOST H ROYANI
              <small>{t.nav.brandSub}</small>
            </span>
          </a>

          <nav
            id="primary-navigation"
            aria-label="Navigasi utama"
            className={`nav-menu${menuOpen ? ' open' : ''}`}
          >
            {t.nav.items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`nav-link${activeSection === item.id ? ' is-active' : ''}`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                <span>{item.label}</span>
              </a>
            ))}

            <div className="lang-switch" role="group" aria-label={t.nav.langLabel}>
              <button
                type="button"
                className={`lang-btn flag-btn${lang === 'id' ? ' is-active' : ''}`}
                aria-pressed={lang === 'id'}
                aria-label="Bahasa Indonesia"
                title="Bahasa Indonesia"
                onClick={() => onChangeLang('id')}
              >
                <FlagID size={22} />
              </button>
              <button
                type="button"
                className={`lang-btn flag-btn${lang === 'en' ? ' is-active' : ''}`}
                aria-pressed={lang === 'en'}
                aria-label="English"
                title="English"
                onClick={() => onChangeLang('en')}
              >
                <FlagEN size={22} />
              </button>
            </div>

            <div className="nav-btn-round">
              <a
                className="nav-btn"
                href={waLink(t.defaultWaMessage)}
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
              >
                <span>{t.nav.cta}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </nav>

          <div className="mobile-nav-controls">
            <div className="lang-switch mobile-compact" role="group" aria-label={t.nav.langLabel}>
              <button
                type="button"
                className={`lang-btn flag-btn${lang === 'id' ? ' is-active' : ''}`}
                aria-pressed={lang === 'id'}
                aria-label="Bahasa Indonesia"
                title="Bahasa Indonesia"
                onClick={() => onChangeLang('id')}
              >
                <FlagID size={20} />
              </button>
              <button
                type="button"
                className={`lang-btn flag-btn${lang === 'en' ? ' is-active' : ''}`}
                aria-pressed={lang === 'en'}
                aria-label="English"
                title="English"
                onClick={() => onChangeLang('en')}
              >
                <FlagEN size={20} />
              </button>
            </div>

            <button
              type="button"
              className="menu-button"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-drawer-backdrop${menuOpen ? ' open' : ''}`}
        aria-hidden="true"
        onClick={closeMenu}
      />
    </>
  );
}
