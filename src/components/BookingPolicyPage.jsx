import React, { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Check, ShieldCheck } from 'lucide-react';
import { waLink } from '../data/kostData';
import { Reveal } from './Reveal';
import { SplitTextReveal } from './SplitTextReveal';

export function BookingPolicyPage({ t, onNavigateHome }) {
  const policy = t.bookingPolicy;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <main id="reveal-section" className="main detail-main" tabIndex={-1}>
      <div className="grid" aria-hidden="true">
        <div className="grid-line" />
        <div className="grid-line" />
        <div className="grid-line" />
        <div className="grid-line" />
        <div className="grid-line" />
      </div>

      {/* Header */}
      <section className="section-full detail-hero-band">
        <div className="container">
          <div className="detail-breadcrumb-row detail-stagger detail-stagger-1">
            <a
              href="#/"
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
              KOST H ROYANI / {policy.breadcrumb}
            </span>
          </div>

          <div className="policy-hero-header detail-stagger detail-stagger-2">
            <span className="project-type">KOST H ROYANI · DP 25%</span>
            <SplitTextReveal
              as="h1"
              className="detail-title"
              trigger="ready"
              ready={true}
              charDelay={18}
              baseDelay={80}
              text={policy.pageTitle}
            />
            <p className="section-paragraph policy-subtitle">{policy.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky DP Table */}
      <section className="section-full">
        <div className="container">
          <div className="detail-content-grid">
            <div className="detail-left-col">
              {/* Besaran DP Table */}
              <Reveal variant="fade-up" className="policy-dp-box">
                <h2 className="detail-subhead">{policy.dpCardTitle}</h2>
                <p className="section-paragraph">{policy.dpCardDesc}</p>

                <div className="policy-table-wrap">
                  <table className="policy-table">
                    <thead>
                      <tr>
                        <th>{policy.dpTableHeaders[0]}</th>
                        <th>{policy.dpTableHeaders[1]}</th>
                        <th>{policy.dpTableHeaders[2]}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {policy.dpRows.map((row) => (
                        <tr key={row.tier}>
                          <td>
                            <strong>{row.rent}</strong>
                            <span className="policy-tier-sub">{row.tier}</span>
                          </td>
                          <td className="policy-dp-highlight">{row.dp}</td>
                          <td>{row.remaining}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Reveal>

              {/* Policy Sections */}
              <div className="policy-sections-list">
                {policy.sections.map((sec, idx) => (
                  <Reveal
                    key={sec.no}
                    variant="fade-up"
                    delay={idx * 40}
                    className="policy-card"
                  >
                    <div className="policy-card-head">
                      <span className="policy-no">{sec.no}</span>
                      <h3>{sec.title}</h3>
                    </div>
                    <ul className="policy-points">
                      {sec.points.map((pt, pIdx) => (
                        <li key={pIdx}>
                          <Check size={14} aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Sticky Contact & DP Summary */}
            <aside className="detail-right-col">
              <Reveal variant="fade-up" delay={100} className="detail-booking-card">
                <span className="project-type">
                  <ShieldCheck
                    size={13}
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: '5px' }}
                    aria-hidden="true"
                  />
                  DP 25%
                </span>
                <h3>{policy.dpCardTitle}</h3>
                <p className="section-paragraph" style={{ fontSize: '0.875rem' }}>
                  {policy.dpCardDesc}
                </p>

                <div className="policy-mini-rows">
                  {policy.dpRows.map((row) => (
                    <div key={row.tier} className="policy-mini-row">
                      <span>{row.tier}</span>
                      <strong>
                        DP {row.dp} <small>({row.rent})</small>
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="btn-round" style={{ width: '100%' }}>
                  <a
                    className="btn"
                    style={{ width: '100%' }}
                    href={waLink(policy.waMessage)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>{policy.waCta}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}

