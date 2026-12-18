import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Check,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Layers,
  MapPin,
  Maximize2,
  ShieldCheck,
  Users,
  Wifi,
  WifiOff,
  Zap,
} from 'lucide-react';
import {
  calculateLeaseTotal,
  formatRupiah,
  GOOGLE_MAPS_URL,
  LEASE_PLANS,
  waLink,
} from '../data/kostData';
import { useSubtleParallax } from '../hooks/useMotion';
import { Reveal } from './Reveal';
import { SplitTextReveal } from './SplitTextReveal';

const ICON_MAP = {
  space: Maximize2,
  floor: Layers,
  wifi: Wifi,
  water: Droplets,
  electricity: Zap,
  bedding: BedDouble,
  security: ShieldCheck,
  capacity: Users,
};

export function RoomDetailPage({ roomSlug, t, onNavigateHome, onSelectRoom, onOpenPolicy }) {
  const rooms = t.rooms.items;
  const room = rooms.find((item) => item.slug === roomSlug) || rooms[0];
  const otherRoom = rooms.find((item) => item.slug !== room.slug) || rooms[1];
  const visibleIncludedItems = t.roomDetail.includedItems.filter(
    (item) => !item.deluxeOnly || room.isDeluxe
  );
  const [activePhoto, setActivePhoto] = useState(0);
  const [selectedMonths, setSelectedMonths] = useState(1);
  const stageParallaxRef = useRef(null);

  useSubtleParallax(stageParallaxRef, 12);

  useEffect(() => {
    setActivePhoto(0);
    setSelectedMonths(1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [room.slug]);

  const calc = calculateLeaseTotal(room.monthlyPrice, selectedMonths);
  const selectedPlanLabel = t.roomDetail.planLabels[selectedMonths];
  const formattedFinalTotal = formatRupiah(calc.finalTotal);
  const formattedBaseTotal = formatRupiah(calc.baseTotal);
  const formattedDiscount = formatRupiah(calc.discount);
  const dpAmount = Math.round(room.monthlyPrice * 0.25);
  const formattedDp = formatRupiah(dpAmount);
  const formattedRemainingAfterDp = formatRupiah(calc.finalTotal - dpAmount);
  const dynamicWaMessage = t.roomDetail.buildPlanWaMessage(
    room.title,
    selectedPlanLabel,
    formattedFinalTotal,
    formattedDiscount,
    calc.discount
  );

  const totalPhotos = room.gallery.length;

  const handlePrev = useCallback(() => {
    setActivePhoto((prev) => (prev - 1 + totalPhotos) % totalPhotos);
  }, [totalPhotos]);

  const handleNext = useCallback(() => {
    setActivePhoto((prev) => (prev + 1) % totalPhotos);
  }, [totalPhotos]);

  const currentSlide = room.gallery[activePhoto] || room.gallery[0];
  const counterText = `${String(activePhoto + 1).padStart(2, '0')} / ${String(totalPhotos).padStart(2, '0')}`;

  return (
    <main id="reveal-section" className="main detail-main" tabIndex={-1}>
      <div className="grid" aria-hidden="true">
        <div className="grid-line" />
        <div className="grid-line" />
        <div className="grid-line" />
        <div className="grid-line" />
        <div className="grid-line" />
      </div>

      {/* Top Breadcrumb & Title */}
      <section className="section-full detail-hero-band">
        <div className="container">
          <div className="detail-breadcrumb-row detail-stagger detail-stagger-1">
            <a
              href="/"
              className="detail-back-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('#kamar');
              }}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>{t.roomDetail.backHome}</span>
            </a>

            <span className="detail-crumb-trail" aria-hidden="true">
              {t.roomDetail.breadcrumbRooms} / {room.title}
            </span>
          </div>

          <div className="detail-header-grid detail-stagger detail-stagger-2">
            <div>
              <span className="project-type">{room.tierLabel}</span>
              <SplitTextReveal
                as="h1"
                className="detail-title"
                trigger="ready"
                ready={true}
                charDelay={22}
                baseDelay={120}
                text={room.title}
              />
            </div>

            <div className="detail-header-price">
              <span className="detail-price-label">{t.roomDetail.bookingLabel}</span>
              <div className="detail-price-value">
                <strong>{room.price}</strong>
                <span>{room.period}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Gallery Stage + Spec Strip */}
      <section className="section-full">
        <div className="container">
          <div className="detail-gallery-wrap detail-stagger detail-stagger-3">
            <div
              className={`detail-gallery-stage${currentSlide.portrait ? ' is-portrait' : ''}`}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') handlePrev();
                if (e.key === 'ArrowRight') handleNext();
              }}
              tabIndex={0}
              aria-label={room.title}
            >
              <div className="detail-stage-parallax" ref={stageParallaxRef}>
                <img
                  key={currentSlide.src}
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  className={`detail-stage-img${currentSlide.portrait ? ' is-portrait' : ''}`}
                  loading="eager"
                />
              </div>

              <span className="photo-chip">{currentSlide.badge}</span>

              <div className="detail-stage-controls">
                <button
                  type="button"
                  className="detail-stage-arrow"
                  onClick={handlePrev}
                  aria-label={t.roomDetail.prevPhoto}
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="detail-stage-arrow"
                  onClick={handleNext}
                  aria-label={t.roomDetail.nextPhoto}
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="detail-stage-caption">
                <span>{counterText}</span>
                <span>{currentSlide.label}</span>
              </div>
            </div>

            <div className="detail-gallery-thumbs" role="tablist" aria-label={room.title}>
              {room.gallery.map((slide, idx) => {
                const isActive = idx === activePhoto;
                return (
                  <button
                    key={slide.label + idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`detail-thumb-btn${isActive ? ' is-active' : ''}`}
                    onClick={() => setActivePhoto(idx)}
                  >
                    <img src={slide.src} alt="" aria-hidden="true" loading="lazy" />
                    <div>
                      <strong>{slide.label}</strong>
                      <span>{slide.badge}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <Reveal variant="fade-up" delay={60} className="detail-spec-strip">
            <div className="detail-spec-item">
              <span className="detail-spec-label">{t.roomDetail.specLabels.rate}</span>
              <strong className="detail-spec-val">
                {room.price} {room.period}
              </strong>
            </div>
            <div className="detail-spec-item">
              <span className="detail-spec-label">{t.roomDetail.specLabels.capacity}</span>
              <strong className="detail-spec-val">{t.roomDetail.specLabels.capacityShort}</strong>
            </div>
            <div className="detail-spec-item">
              <span className="detail-spec-label">{t.roomDetail.specLabels.location}</span>
              <strong className="detail-spec-val">{t.roomDetail.specLabels.locationShort}</strong>
            </div>
            <div className="detail-spec-item">
              <span className="detail-spec-label">{t.roomDetail.specLabels.included}</span>
              <strong className="detail-spec-val">{room.includedShort}</strong>
            </div>
          </Reveal>

          <p className="room-disclaimer">{t.rooms.disclaimer}</p>
        </div>
      </section>

      {/* 2-Column Content & Sticky Booking Dossier */}
      <section className="section-full">
        <div className="container">
          <div className="detail-content-grid">
            <div className="detail-left-col">
              <Reveal variant="fade-up" className="detail-block">
                <div className="section-heading-wrapper">
                  <h2 className="section-title">{t.roomDetail.overviewTitle}</h2>
                  <div className="heading-flex">
                    <span className="heading-line" aria-hidden="true" />
                    <h2 className="accent large">{t.roomDetail.overviewAccent}</h2>
                  </div>
                </div>
                <p className="section-paragraph">{room.detailIntro}</p>
              </Reveal>

              <Reveal variant="fade-up" delay={80} className="detail-block">
                <h3 className="detail-subhead">{t.roomDetail.includedTitle}</h3>
                <div className="detail-amenity-grid">
                  {visibleIncludedItems.map((item) => {
                    const isWifiExcluded = item.key === 'wifi' && !room.hasWifi;
                    const Icon = isWifiExcluded ? WifiOff : ICON_MAP[item.key] || ShieldCheck;
                    const title = isWifiExcluded ? t.roomDetail.noWifiRule.title : item.title;
                    const desc = isWifiExcluded ? t.roomDetail.noWifiRule.desc : item.desc;
                    return (
                      <div
                        key={item.key}
                        className={`detail-amenity-card${isWifiExcluded ? ' is-excluded' : ''}`}
                      >
                        <span className="mosaic-icon" aria-hidden="true">
                          <Icon size={18} />
                        </span>
                        <div>
                          <h4>{title}</h4>
                          <p>{desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Reveal>

              <Reveal variant="fade-up" delay={120} className="detail-block detail-note-box">
                <h3 className="detail-subhead">{t.roomDetail.noteTitle}</h3>
                <p className="section-paragraph">{room.detailNote}</p>
                <div className="detail-location-row">
                  <MapPin size={16} aria-hidden="true" />
                  <span>{t.roomDetail.locationName}</span>
                  <a href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer">
                    {t.roomDetail.mapsCta} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </div>

            <aside className="detail-right-col">
              <Reveal variant="fade-up" delay={100} className="detail-booking-card">
                <span className="project-type">{room.tierLabel}</span>
                <h3>
                  {t.roomDetail.bookingTitlePrefix} {room.title}
                </h3>

                <div className="detail-duration-block">
                  <span className="detail-duration-label">{t.roomDetail.durationLabel}</span>
                  <div className="detail-duration-pills" role="group" aria-label={t.roomDetail.durationLabel}>
                    {LEASE_PLANS.map((plan) => {
                      const isActive = selectedMonths === plan.months;
                      return (
                        <button
                          key={plan.months}
                          type="button"
                          className={`detail-duration-pill${isActive ? ' is-active' : ''}`}
                          aria-pressed={isActive}
                          onClick={() => setSelectedMonths(plan.months)}
                        >
                          <span>{t.roomDetail.shortPlanLabels[plan.months]}</span>
                          {plan.discount > 0 && (
                            <small>-{plan.discount / 1000}k</small>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="detail-booking-price">
                  <div className="detail-booking-price-meta">
                    <span>
                      {t.roomDetail.totalPayLabel} ({selectedPlanLabel})
                    </span>
                    {calc.discount > 0 && (
                      <span className="detail-plan-badge">
                        {t.roomDetail.saveLabel} {formattedDiscount}
                      </span>
                    )}
                  </div>
                  <div className="detail-booking-price-row">
                    <strong>{formattedFinalTotal}</strong>
                    {calc.discount > 0 ? (
                      <span className="detail-plan-strike">{formattedBaseTotal}</span>
                    ) : (
                      <span>{room.period}</span>
                    )}
                  </div>
                </div>

                <ul className="detail-booking-list">
                  {visibleIncludedItems.map((item) => {
                    const isWifiExcluded = item.key === 'wifi' && !room.hasWifi;
                    return (
                      <li key={item.key} className={isWifiExcluded ? 'is-excluded' : undefined}>
                        {isWifiExcluded ? (
                          <WifiOff size={15} aria-hidden="true" />
                        ) : (
                          <Check size={15} aria-hidden="true" />
                        )}
                        <span>{isWifiExcluded ? t.roomDetail.noWifiRule.title : item.title}</span>
                      </li>
                    );
                  })}
                </ul>

                <div className="detail-dp-callout">
                  <div className="detail-dp-row">
                    <span>{t.roomDetail.dpNoteLabel}</span>
                    <strong>{formattedDp}</strong>
                  </div>
                  <div className="detail-dp-row">
                    <span>{t.roomDetail.dpRemainingLabel}</span>
                    <span>{formattedRemainingAfterDp}</span>
                  </div>
                  <a
                    href="/kebijakan-booking"
                    className="detail-dp-link"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenPolicy();
                    }}
                  >
                    <span>{t.roomDetail.dpPolicyLink}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>

                <div className="btn-round" style={{ width: '100%' }}>
                  <a
                    className="btn"
                    style={{ width: '100%' }}
                    href={waLink(dynamicWaMessage)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>{t.roomDetail.bookingWaCta}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>

                {otherRoom && (
                  <button
                    type="button"
                    className="detail-switch-btn"
                    onClick={() => onSelectRoom(otherRoom.slug)}
                  >
                    <span>
                      {t.roomDetail.comparePrefix} {otherRoom.title} ({otherRoom.price})
                    </span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                )}
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {/* Other Room Card */}
      {otherRoom && (
        <section className="section-full">
          <div className="container">
            <div className="section-flex-header">
              <Reveal as="h2" variant="fade-up">
                {t.roomDetail.otherRoomTitle}
              </Reveal>
            </div>

            <Reveal variant="fade-up" delay={80} className="detail-other-card">
              <a
                href={`/kamar/${otherRoom.slug}`}
                className="detail-other-link"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectRoom(otherRoom.slug);
                }}
              >
                <div className="detail-other-thumb">
                  <img
                    src={otherRoom.image}
                    alt={otherRoom.imageAlt}
                    style={otherRoom.imagePosition ? { objectPosition: otherRoom.imagePosition } : undefined}
                    loading="lazy"
                  />
                </div>
                <div className="detail-other-info">
                  <span className="project-type">{otherRoom.tierLabel}</span>
                  <h3 className="project-listing-title">{otherRoom.title}</h3>
                  <p className="project-desc">{otherRoom.description}</p>
                </div>
                <div className="detail-other-cta">
                  <span className="project-price">
                    {otherRoom.price} <span>{otherRoom.period}</span>
                  </span>
                  <span className="project-footer-link">
                    <span>{t.rooms.viewDetailLabel}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </a>
            </Reveal>
          </div>
        </section>
      )}
    </main>
  );
}
