import React from 'react';
import SectionHeader from './SectionHeader';
import { buildWhatsAppUrl } from '../utils/urlHelpers';

export default function Opportunities({ opportunities, whatsapp }) {
  if (!opportunities || !opportunities.cards?.length) return null;

  return (
    <section className="section" id="opportunities">
      <div className="container">
        <SectionHeader
          eyebrow={opportunities.eyebrow}
          eyebrowIcon="bi-briefcase-fill"
          heading={opportunities.heading}
          headingHighlight={opportunities.headingHighlight}
        />

        <div className="row g-4 justify-content-center">
          {opportunities.cards.map((card) => {
            const waHref = buildWhatsAppUrl(whatsapp, card.waMessage);
            return (
              <div className="col-12 col-lg-6 reveal" key={card.title}>
                <div className="card-soft cta-card">
                  <div className="cta-icon">
                    <i className={`bi ${card.icon || 'bi-briefcase'}`} aria-hidden="true" />
                  </div>
                  <h3>{card.title}</h3>
                  {card.roles?.length > 0 && (
                    <ul className="cta-list">
                      {card.roles.map((role) => (
                        <li key={role}>
                          <i className="bi bi-check-circle-fill" aria-hidden="true" /> {role}
                        </li>
                      ))}
                    </ul>
                  )}
                  {waHref && (
                    <a
                      className="btn btn-accent"
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bi bi-chat-dots" aria-hidden="true" /> {card.ctaText}
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
