import React, { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Facebook,
  HeartPulse,
  Landmark,
  MapPin,
  Navigation,
  RotateCcw,
  ShoppingBag,
  Store,
  TrainFront,
} from 'lucide-react';
import {
  FACEBOOK_URL,
  getGoogleMapsDirectionsUrl,
  getGoogleMapsEmbedUrl,
  GOOGLE_MAPS_URL,
  KOST_COORDS,
  waLink,
} from '../data/kostData';
import { BrandMark } from './BrandMark';
import { Reveal } from './Reveal';
import { SplitTextReveal } from './SplitTextReveal';

const PLACE_ICON_MAP = {
  station: TrainFront,
  market: Store,
  retail: ShoppingBag,
  health: HeartPulse,
  center: Landmark,
};

export function ClosingSection({ lang, t }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activePlaceKey, setActivePlaceKey] = useState(null);
  const mapCardRef = useRef(null);

  const places = t.closing.nearbyPlaces;
  const activePlace = places.find((p) => p.key === activePlaceKey) || null;
  const filteredPlaces =
    selectedCategory === 'all'
      ? places
      : places.filter((p) => p.category === selectedCategory);

  const mapCoords = activePlace ? activePlace.coords : KOST_COORDS;
  const mapZoom = activePlace ? 17 : 18;
  const mapExternalUrl = activePlace
    ? getGoogleMapsDirectionsUrl(activePlace.coords)
    : GOOGLE_MAPS_URL;

  const handleSelectPlace = (placeKey) => {
    const nextKey = activePlaceKey === placeKey ? null : placeKey;
    setActivePlaceKey(nextKey);
    if (nextKey && window.innerWidth < 992 && mapCardRef.current) {
      mapCardRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section className="section-full bg" id="lokasi" aria-label={t.closing.ariaLabel}>
      <div className="container alt footer-logo">
        <div className="cta-split-grid">
          <div className="cta-copy-col">
            <div className="section-heading-wrapper">
              <SplitTextReveal
                as="h2"
                className="section-title"
                text={t.closing.titleTop}
                charDelay={22}
              />
              <div className="heading-flex">
                <span className="heading-line" aria-hidden="true" />
                <SplitTextReveal
                  as="h2"
                  className="accent large"
                  text={t.closing.titleAccent}
                  charDelay={22}
                  baseDelay={140}
                />
              </div>
            </div>

            <Reveal as="p" delay={100} className="section-paragraph" style={{ maxWidth: '34rem' }}>
              {t.closing.descriptionBefore}
              <strong>{t.closing.locationStrong}</strong>
              {t.closing.descriptionAfter}
            </Reveal>

            <Reveal delay={180} className="cta-btn-group">
              <div className="btn-round">
                <a
                  className="btn"
                  href={waLink(t.defaultWaMessage)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{t.closing.waCta}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>

              <div className="btn-round outline-grey">
                <a
                  className="btn outline-grey"
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin size={15} aria-hidden="true" />
                  <span>{t.closing.mapsCta}</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={230}>
              <a
                className="cta-social-link"
                href={FACEBOOK_URL}
                target="_blank"
                rel="noreferrer"
              >
                <Facebook size={15} aria-hidden="true" />
                <span>{t.closing.fbLabel}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </Reveal>
          </div>

          <div ref={mapCardRef}>
            <Reveal variant="scale-reveal" delay={140} className="cta-map-wrapper">
              <div className="cta-map-toolbar">
                <div className="cta-map-status">
                  <MapPin size={14} aria-hidden="true" />
                  <span>
                    {t.closing.nearbyShowingPrefix}{' '}
                    <strong>{activePlace ? activePlace.name : t.closing.nearbyKostLabel}</strong>
                  </span>
                </div>
                <div className="cta-map-actions">
                  {activePlace && (
                    <button
                      type="button"
                      className="cta-map-reset"
                      onClick={() => setActivePlaceKey(null)}
                      title={t.closing.nearbyResetMap}
                    >
                      <RotateCcw size={12} aria-hidden="true" />
                      <span>{t.closing.nearbyResetMap}</span>
                    </button>
                  )}
                  <a
                    href={mapExternalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="cta-map-ext"
                  >
                    <Navigation size={12} aria-hidden="true" />
                    <span>{activePlace ? t.closing.nearbyRouteLabel : 'Maps'}</span>
                  </a>
                </div>
              </div>

              <div className="cta-map-card">
                <iframe
                  key={`${lang}-${mapCoords.lat}-${mapCoords.lng}`}
                  title={t.closing.mapTitle}
                  src={getGoogleMapsEmbedUrl(lang, mapCoords, mapZoom)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </div>

        {/* Interactive Nearby Places & Distances */}
        <div className="nearby-section">
          <div className="nearby-header-row">
            <div>
              <SplitTextReveal
                as="h3"
                className="nearby-heading"
                text={t.closing.nearbyTitle}
                charDelay={14}
              />
              <p className="nearby-sub">{t.closing.nearbySubtitle}</p>
            </div>

            <div className="nearby-filters" role="tablist" aria-label={t.closing.nearbyTitle}>
              {t.closing.nearbyCategories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`nearby-filter-pill${isActive ? ' is-active' : ''}`}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="nearby-grid">
            {filteredPlaces.map((place, index) => {
              const Icon = PLACE_ICON_MAP[place.key] || MapPin;
              const isSelected = activePlaceKey === place.key;
              return (
                <Reveal
                  key={place.key}
                  variant="fade-up"
                  delay={index * 50}
                  className={`nearby-card${isSelected ? ' is-active' : ''}`}
                >
                  <button
                    type="button"
                    className="nearby-card-trigger"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectPlace(place.key)}
                  >
                    <div className="nearby-card-top">
                      <span className="nearby-icon" aria-hidden="true">
                        <Icon size={17} />
                      </span>
                      <span className="nearby-status-pill">
                        {isSelected ? t.closing.nearbyActiveLabel : t.closing.nearbyPreviewLabel}
                      </span>
                    </div>

                    <strong className="nearby-name">{place.name}</strong>
                    <span className="nearby-distance">{place.distance}</span>
                    <span className="nearby-detail">{place.detail}</span>

                    <div className="nearby-meter" aria-hidden="true">
                      <span
                        className="nearby-meter-fill"
                        style={{ '--meter-w': `${place.proximity}%` }}
                      />
                    </div>
                  </button>

                  <div className="nearby-card-foot">
                    <a
                      href={getGoogleMapsDirectionsUrl(place.coords)}
                      target="_blank"
                      rel="noreferrer"
                      className="nearby-route-link"
                    >
                      <Navigation size={12} aria-hidden="true" />
                      <span>{t.closing.nearbyRouteLabel}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <p className="nearby-note">{t.closing.nearbyNote}</p>
        </div>
      </div>

      <div className="cta-background-logo" aria-hidden="true">
        <BrandMark size={360} tone="brand" />
      </div>
    </section>
  );
}
