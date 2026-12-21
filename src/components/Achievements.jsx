import React from 'react';
import SectionHeader from './SectionHeader';

export default function Achievements({ achievements }) {
  if (!achievements || !achievements.items?.length) return null;

  return (
    <section className="section" id="achievements">
      <div className="container">
        <SectionHeader
          eyebrow={achievements.eyebrow}
          eyebrowIcon="bi-trophy"
          heading={achievements.heading}
          headingHighlight={achievements.headingHighlight}
        />

        <div className="row g-3 g-md-4 justify-content-center">
          {achievements.items.map((item, idx) => (
            <div className="col-12 col-md-6 col-lg-4 reveal" key={`${item.title}-${idx}`}>
              <div className="card-soft cert-card">
                <div className="cert-icon">
                  <i className={`bi ${item.icon || 'bi-trophy'}`} aria-hidden="true" />
                </div>
                <div>
                  <h5>{item.title}</h5>
                  {item.description && <p className="cert-meta">{item.description}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
