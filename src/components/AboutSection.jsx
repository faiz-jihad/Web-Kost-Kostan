import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { waLink } from '../data/kostData';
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
      <section className="section-full" id="tentang" aria-label={t.intro.ariaLabel}>
        <div className="container">
          <SplitTextReveal
            as="p"
            className="featured-text"
            charDelay={7}
            segments={[
              { text: t.intro.beforeLoc, accent: false },
              { text: t.intro.accentLoc, accent: true },
              { text: t.intro.between, accent: false },
              { text: t.intro.accentPrice, accent: true },
              { text: t.intro.after, accent: false },
            ]}
          />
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
