import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FACEBOOK_URL, GOOGLE_MAPS_URL, waLink } from '../data/kostData';
import { BrandMark } from './BrandMark';
import { FlagEN, FlagID } from './FlagIcon';

export function Footer({
  lang,
  onChangeLang,
  t,
  isDetailPage = false,
  onNavigateHome,
  onSelectRoom,
  onOpenPolicy,
}) {
  const handleScroll = (event, href) => {
    event.preventDefault();
    if (isDetailPage) {
      onNavigateHome(href);
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-col">
            <a
              className="brand"
              href="#hero"
              onClick={(e) => handleScroll(e, '#hero')}
              aria-label={t.nav.backToTop}
            >
              <span className="brand-logo-wrap">
                <BrandMark size={40} tone="auto" />
              </span>
              <span>
                KOST H ROYANI
                <small>{t.footer.brandSub}</small>
              </span>
            </a>
          </div>

          <div className="footer-col">
            <div className="footer-header">{t.footer.navHeader}</div>
            {t.footer.navLinks.map((link) => (
              <a
                key={link.href}
                className="footer-link"
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="footer-col">
            <div className="footer-header">{t.footer.ratesHeader}</div>
            <a
              className="footer-link"
              href="#/kamar/standar"
              onClick={(e) => {
                e.preventDefault();
                onSelectRoom('standar');
              }}
            >
              {t.footer.rate1Label}
            </a>
            <a
              className="footer-link"
              href="#/kamar/deluxe"
              onClick={(e) => {
                e.preventDefault();
                onSelectRoom('deluxe');
              }}
            >
              {t.footer.rate2Label}
            </a>
            <p className="footer-text-item">{t.footer.ratesNote}</p>
          </div>

          <div className="footer-col">
            <div className="footer-header">{t.footer.contactHeader}</div>
            <a
              className="footer-link"
              href={waLink(t.defaultWaMessage)}
              target="_blank"
              rel="noreferrer"
            >
              +62 878-9260-8549 (WhatsApp)
            </a>
            <a className="footer-link" href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer">
              {t.footer.addressLabel}
            </a>
          </div>

          <div className="footer-col">
            <div className="footer-header">{t.footer.infoHeader}</div>
            <a
              className="footer-link"
              href={waLink(t.defaultWaMessage)}
              target="_blank"
              rel="noreferrer"
            >
              {t.footer.checkAvailability}{' '}
              <ArrowUpRight size={13} style={{ display: 'inline' }} aria-hidden="true" />
            </a>
            <a className="footer-link" href={FACEBOOK_URL} target="_blank" rel="noreferrer">
              {t.footer.facebookLabel}{' '}
              <ArrowUpRight size={13} style={{ display: 'inline' }} aria-hidden="true" />
            </a>
            <a
              className="footer-link"
              href="#/kebijakan-booking"
              onClick={(e) => {
                e.preventDefault();
                onOpenPolicy();
              }}
            >
              {t.footer.policyLabel}
            </a>
            <p className="footer-text-item">{t.footer.infoNote}</p>
          </div>
        </div>

        <div className="copyright-grid">
          <div>{t.footer.copyright}</div>
          <div className="footer-lang" role="group" aria-label={t.nav.langLabel}>
            <button
              type="button"
              className={`footer-lang-btn${lang === 'id' ? ' is-active' : ''}`}
              aria-pressed={lang === 'id'}
              aria-label="Bahasa Indonesia"
              title="Bahasa Indonesia"
              onClick={() => onChangeLang('id')}
            >
              <FlagID size={20} />
            </button>
            <button
              type="button"
              className={`footer-lang-btn${lang === 'en' ? ' is-active' : ''}`}
              aria-pressed={lang === 'en'}
              aria-label="English"
              title="English"
              onClick={() => onChangeLang('en')}
            >
              <FlagEN size={20} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
