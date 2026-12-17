import React, { useRef } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { IMAGES, waLink } from '../data/kostData';
import { useSubtleParallax } from '../hooks/useMotion';
import { SplitTextReveal } from './SplitTextReveal';

export function Hero({ t, heroReady = true }) {
  const parallaxRef = useRef(null);
  useSubtleParallax(parallaxRef, 18);

  const handleScrollToRooms = (event) => {
    const target = document.getElementById('kamar');
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="hero-section" aria-label={t.hero.ariaLabel}>
      <div className={`hero${heroReady ? ' is-ready' : ''}`}>
        <div className="hero-media">
          <div className="hero-parallax-layer" ref={parallaxRef}>
            <img
              src={IMAGES.heroExterior}
              alt={t.hero.imageAlt}
              width="1440"
              height="1080"
              loading="eager"
              fetchPriority="high"
            />
          </div>
          <div className="hero-scrim" aria-hidden="true" />
        </div>

        <div className="hero-container">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-line" aria-hidden="true" />
            <span>{t.hero.eyebrow}</span>
          </div>

          <SplitTextReveal
            as="h1"
            className="hero-heading"
            trigger="ready"
            ready={heroReady}
            charDelay={22}
            baseDelay={60}
            segments={[
              { text: `${t.hero.titleBefore} `, accent: false },
              { text: t.hero.titleAccent, accent: true },
              { text: ` ${t.hero.titleAfter}`, accent: false },
            ]}
          />

          <p className="hero-sub">{t.hero.subtitle}</p>

          <div className="hero-actions">
            <div className="btn-round">
              <a className="btn white" href="#kamar" onClick={handleScrollToRooms}>
                <span>{t.hero.primaryCta}</span>
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>
            </div>

            <a
              className="hero-wa-link"
              href={waLink(t.defaultWaMessage)}
              target="_blank"
              rel="noreferrer"
            >
              <span>{t.hero.secondaryCta}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-caption-bar" aria-hidden="true">
          <span>{t.hero.caption}</span>
        </div>
      </div>
    </section>
  );
}
