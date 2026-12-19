import React from 'react';
import { ArrowUpRight, Layers, Users, Wifi, WifiOff } from 'lucide-react';
import { waLink } from '../data/kostData';
import { Reveal } from './Reveal';
import { SplitTextReveal } from './SplitTextReveal';

export function RoomsSection({ t, onSelectRoom, onOpenPolicy }) {
  return (
    <section className="section-full" id="kamar" aria-label={t.rooms.ariaLabel}>
      <div className="container">
        <div className="section-flex-header">
          <SplitTextReveal
            as="h2"
            charDelay={22}
            segments={[
              { text: `${t.rooms.headingBefore} `, accent: false },
              { text: t.rooms.headingAccent, accent: true },
            ]}
          />

          <Reveal as="p" delay={100} className="section-flex-sub">
            {t.rooms.subtitle}
          </Reveal>
        </div>

        <div className="projects-list">
          {t.rooms.items.map((room, index) => {
            const detailHref = `/kamar/${room.slug}`;
            const handleOpenDetail = (event) => {
              event.preventDefault();
              onSelectRoom(room.slug);
            };

            return (
              <Reveal
                key={room.id}
                as="article"
                variant="fade-up"
                delay={index * 130}
                className="project-card"
              >
                <a
                  href={detailHref}
                  className="project-card-link-wrap"
                  onClick={handleOpenDetail}
                  aria-label={`${t.rooms.viewDetailLabel} — ${room.title}`}
                >
                  <div className="project-thumbnail">
                    <img
                      src={room.image}
                      alt={room.imageAlt}
                      style={room.imagePosition ? { objectPosition: room.imagePosition } : undefined}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="project-meta-row">
                    <span className="project-type">{room.badge}</span>
                    <span className="project-price">
                      {room.price} <span>{room.period}</span>
                    </span>
                  </div>

                  <SplitTextReveal
                    as="h3"
                    className="project-listing-title"
                    text={room.title}
                    charDelay={18}
                  />
                </a>

                <p className="project-desc">{room.description}</p>

                <div className="project-highlights">
                  <span className="project-capacity-pill">
                    <Users size={13} aria-hidden="true" />
                    <span>{t.rooms.maxGuestsBadge}</span>
                  </span>
                  {room.isDeluxe && (
                    <span className="project-floor-pill">
                      <Layers size={13} aria-hidden="true" />
                      <span>{t.rooms.deluxeFloorBadge}</span>
                    </span>
                  )}
                  <span
                    className={`project-wifi-pill${room.hasWifi ? ' is-on' : ' is-off'}`}
                  >
                    {room.hasWifi ? (
                      <Wifi size={13} aria-hidden="true" />
                    ) : (
                      <WifiOff size={13} aria-hidden="true" />
                    )}
                    <span>
                      {room.hasWifi ? t.rooms.wifiIncludedBadge : t.rooms.noWifiBadge}
                    </span>
                  </span>
                </div>

                <div className="project-actions-row">
                  <div className="btn-round outline">
                    <a
                      href={detailHref}
                      className="btn outline btn-sm"
                      onClick={handleOpenDetail}
                    >
                      <span>{t.rooms.viewDetailLabel}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>

                  <a
                    className="project-footer-link"
                    href={waLink(room.waMessage)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>{t.rooms.waQuickLabel}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal as="div" delay={140} className="room-comparison-box">
          <div className="room-comparison-head">
            <h3>{t.rooms.comparison.title}</h3>
            <p>{t.rooms.comparison.subtitle}</p>
          </div>
          <div className="policy-table-wrap">
            <table className="policy-table room-comparison-table">
              <caption className="sr-only">{t.rooms.comparison.caption}</caption>
              <thead>
                <tr>
                  <th scope="col">{t.rooms.comparison.headers[0]}</th>
                  <th scope="col">{t.rooms.comparison.headers[1]}</th>
                  <th scope="col">{t.rooms.comparison.headers[2]}</th>
                </tr>
              </thead>
              <tbody>
                {t.rooms.comparison.rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{row.standar}</td>
                    <td className="room-comparison-deluxe">{row.deluxe}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal as="div" delay={160} className="room-disclaimer-wrap">
          <p className="room-disclaimer">{t.rooms.disclaimer}</p>
          <a
            href="/kebijakan-booking"
            className="room-policy-link"
            onClick={(e) => {
              e.preventDefault();
              onOpenPolicy();
            }}
          >
            <span>{t.rooms.policyLinkLabel}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
