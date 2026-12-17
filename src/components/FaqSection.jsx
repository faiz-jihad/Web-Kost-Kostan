import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Reveal } from './Reveal';
import { SplitTextReveal } from './SplitTextReveal';

export function FaqSection({ t }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section-full" id="faq" aria-label={t.faq.ariaLabel}>
      <div className="container">
        <div className="faq-grid">
          <div className="faq-head-col">
            <SplitTextReveal
              as="h2"
              charDelay={20}
              segments={[
                { text: `${t.faq.titleBefore} `, accent: false },
                { text: t.faq.titleAccent, accent: true },
              ]}
            />
            <Reveal as="p" delay={80} className="section-paragraph">
              {t.faq.subtitle}
            </Reveal>
          </div>

          <div className="faq-list">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-btn-${idx}`;
              return (
                <Reveal
                  key={item.q}
                  variant="fade-up"
                  delay={idx * 50}
                  className={`faq-item${isOpen ? ' is-open' : ''}`}
                >
                  <h3 className="faq-q-wrap">
                    <button
                      id={btnId}
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="faq-plus" aria-hidden="true">
                        <Plus size={18} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="faq-panel"
                  >
                    <div className="faq-panel-inner">
                      <p>{item.a}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

