import React from 'react';
import SectionHeader from './SectionHeader';
import { buildWhatsAppUrl } from '../utils/urlHelpers';

export default function Services({ services, whatsapp }) {
  if (!services || !services.items?.length) return null;

  return (
    <section className="section" id="services">
      <div className="container">
        <SectionHeader
          eyebrow={services.eyebrow}
          eyebrowIcon="bi-lightbulb"
          heading={services.heading}
          headingHighlight={services.headingHighlight}
          subtitle={services.subtitle}
        />

        <div className="row g-3 g-md-4">
          {services.items.map((service) => {
            const waHref = buildWhatsAppUrl(whatsapp, service.waMessage);
            return (
              <div className="col-12 col-sm-6 col-lg-3 reveal" key={service.title}>
                <div className="card-soft service-card">
                  <div className="sv-icon">
                    <i
                      className={service.icon || 'bi bi-cpu'}
                      style={
                        service.isDevicon
                          ? { background: 'transparent', boxShadow: 'none', fontSize: '1.9rem' }
                          : undefined
                      }
                      aria-hidden="true"
                    />
                  </div>
                  <h4>{service.title}</h4>
                  <p>{service.description}</p>
                  {waHref && (
                    <a
                      className="btn btn-outline-accent btn-sm-custom"
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bi bi-chat-dots" aria-hidden="true" /> Discuss Project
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
