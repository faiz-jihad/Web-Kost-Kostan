import React from 'react';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { GOOGLE_MAPS_URL, waLink } from '../data/kostData';
import { Reveal } from './Reveal';
import { SplitTextReveal } from './SplitTextReveal';

export function AboutSection({ t, scrolly }) {
  const handleAnchor = (event, href) => {
    if (href && href.startsWith('#')) {
      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <>
      <section className="section-full about-us-section" id="tentang" aria-label={t.intro.ariaLabel}>
        <div className="container">
          {/* Editorial Split Header */}
          <div className="about-us-header">
            <div className="about-us-title-col">
              <Reveal as="span" variant="fade-up" className="about-us-eyebrow">
                {t.intro.eyebrow}
              </Reveal>
              <SplitTextReveal
                as="h2"
                className="about-us-heading"
                charDelay={18}
                segments={[
                  { text: `${t.intro.headingBefore} `, accent: false },
                  { text: t.intro.headingAccent, accent: true },
                ]}
              />
            </div>

            <Reveal variant="fade-up" delay={100} className="about-us-lead-col">
              <p className="featured-text about-us-lead">
                {t.intro.beforeLoc}
                <span className="accent">{t.intro.accentLoc}</span>
                {t.intro.between}
                <span className="accent">{t.intro.accentPrice}</span>
                {t.intro.after}
              </p>

              <div className="about-us-actions">
                <div className="btn-round outline">
                  <a
                    className="btn outline btn-sm"
                    href="#kamar"
                    onClick={(e) => handleAnchor(e, '#kamar')}
                  >
                    <span>{t.intro.primaryCta}</span>
                    <ArrowDownRight size={14} aria-hidden="true" />
                  </a>
                </div>
                <a
                  className="about-us-map-link"
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin size={14} aria-hidden="true" />
                  <span>{t.intro.secondaryCta}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Asymmetric Real-Photo Collage + Editorial Pillars */}
          <div className="about-us-showcase">
            <div className="about-us-media-wrap">
              <Reveal variant="clip-reveal" className="about-us-photo-main">
                <img
                  src={t.intro.mainPhoto}
                  alt={t.intro.mainPhotoAlt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="photo-chip">{t.intro.mainPhotoBadge}</span>
                <div className="about-us-photo-caption">{t.intro.mainPhotoCaption}</div>
              </Reveal>

              <Reveal variant="scale-reveal" delay={140} className="about-us-photo-inset">
                <img
                  src={t.intro.insetPhoto}
                  alt={t.intro.insetPhotoAlt}
                  loading="lazy"
                  decoding="async"
                />
                <div className="about-us-inset-meta">
                  <strong>{t.intro.insetPhotoLabel}</strong>
                  <span>{t.intro.insetPhotoCaption}</span>
                </div>
              </Reveal>
            </div>

            <Reveal variant="fade-up" delay={110} className="about-us-pillars-card">
              <h3 className="about-us-pillars-title">{t.intro.pillarsTitle}</h3>
              <div className="about-us-pillars-list">
                {t.intro.pillars.map((pillar) => (
                  <article key={pillar.no} className="about-us-pillar-item">
                    <span className="about-us-pillar-no" aria-hidden="true">
                      {pillar.no}
                    </span>
                    <div>
                      <h4>{pillar.title}</h4>
                      <p>{pillar.desc}</p>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Hairline Key Facts Metric Strip */}
          <Reveal as="dl" variant="fade-up" delay={140} className="about-us-metrics">
            {t.intro.metrics.map((m) => (
              <div key={m.label} className="about-us-metric-item">
                <dt className="about-us-metric-label">{m.label}</dt>
                <dd className="about-us-metric-value">{m.value}</dd>
                <dd className="about-us-metric-sub">{m.sub}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {scrolly}

      {t.alternating.map((item) => {
        const isAnchor = Boolean(item.ctaHref);
        const ctaUrl = isAnchor ? item.ctaHref : waLink(item.ctaMessage);

        return (
          <section
            key={item.id}
            className="section-full"
            aria-label={`${item.titleTop} ${item.titleAccent}`}
          >
            <div className="background-text" aria-hidden="true">
              {item.watermark}
            </div>

            <div className="container">
              <div className="image-with-column">
                <Reveal
                  variant="clip-reveal"
                  className={`image-col${item.flip ? ' right-col' : ''}`}
                >
                  <div className={`image-card${item.flip ? ' right' : ''}`}>
                    <img src={item.image} alt={item.imageAlt} loading="lazy" decoding="async" />
                    <span className="photo-chip">{item.badge}</span>
                  </div>
                </Reveal>

                <Reveal
                  variant="fade-up"
                  delay={80}
                  className={`content-col${item.flip ? ' flip' : ''}`}
                >
                  <div className="section-heading-wrapper">
                    {item.accentFirst ? (
                      <>
                        <SplitTextReveal
                          as="h2"
                          className="accent large"
                          text={item.titleTop}
                          charDelay={22}
                        />
                        <div className="heading-flex">
                          <span className="heading-line" aria-hidden="true" />
                          <SplitTextReveal
                            as="h2"
                            className="section-title"
                            text={item.titleAccent}
                            charDelay={22}
                            baseDelay={140}
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <SplitTextReveal
                          as="h2"
                          className="section-title"
                          text={item.titleTop}
                          charDelay={22}
                        />
                        <div className="heading-flex">
                          <span className="heading-line" aria-hidden="true" />
                          <SplitTextReveal
                            as="h2"
                            className="accent large"
                            text={item.titleAccent}
                            charDelay={22}
                            baseDelay={140}
                          />
                        </div>
                      </>
                    )}
                  </div>

                  <p className="section-paragraph">{item.description}</p>

                  <div className="btn-round outline">
                    <a
                      className="btn outline"
                      href={ctaUrl}
                      target={isAnchor ? undefined : '_blank'}
                      rel={isAnchor ? undefined : 'noreferrer'}
                      onClick={(e) => handleAnchor(e, item.ctaHref)}
                    >
                      <span>{item.ctaLabel}</span>
                      {isAnchor ? (
                        <ArrowDownRight size={15} aria-hidden="true" />
                      ) : (
                        <ArrowUpRight size={15} aria-hidden="true" />
                      )}
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
