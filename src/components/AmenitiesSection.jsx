import React from 'react';
import { BedDouble, Droplets, ShieldCheck, Trash2, Wifi } from 'lucide-react';
import { Reveal } from './Reveal';
import { SplitTextReveal } from './SplitTextReveal';

const ICON_MAP = {
  wifi: Wifi,
  water: Droplets,
  bedding: BedDouble,
  security: ShieldCheck,
  waste: Trash2,
};

export function AmenitiesSection({ t }) {
  return (
    <section
      className="section-full overflow-none"
      id="fasilitas"
      aria-label={t.amenities.ariaLabel}
    >
      <div className="section-bg" aria-hidden="true" />
      <div className="background-text alt" aria-hidden="true">
        {t.amenities.watermark}
      </div>
      <div className="grid alt" aria-hidden="true">
        <div className="grid-line" />
        <div className="grid-line" />
        <div className="grid-line" />
        <div className="grid-line" />
        <div className="grid-line" />
      </div>

      <div className="container alt">
        <SplitTextReveal
          as="h2"
          className="section-title solutions"
          charDelay={10}
          segments={[
            { text: t.amenities.headingBefore, accent: false },
            { text: t.amenities.headingAccent1, accent: true },
            { text: t.amenities.headingMiddle, accent: false },
            { text: t.amenities.headingAccent2, accent: true },
            { text: t.amenities.headingAfter, accent: false },
          ]}
        />

        <div className="mosaic">
          {t.amenities.items.map((item, idx) => {
            const Icon = ICON_MAP[item.key] || ShieldCheck;
            return (
              <Reveal
                key={item.key}
                variant="fade-up"
                delay={idx * 85}
                className={`mosaic-card${item.wide ? ' wide' : ''}`}
              >
                <span className="mosaic-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <SplitTextReveal
                  as="div"
                  className="mosaic-text"
                  text={item.title}
                  charDelay={16}
                  baseDelay={idx * 60}
                />
                <p className="mosaic-desc">{item.description}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
