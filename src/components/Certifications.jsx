import React from 'react';
import SectionHeader from './SectionHeader';

export default function Certifications({ certifications }) {
  if (!certifications || !certifications.items?.length) return null;

  return (
    <section className="section" id="certifications">
      <div className="container">
        <SectionHeader
          eyebrow={certifications.eyebrow}
          eyebrowIcon="bi-patch-check"
          heading={certifications.heading}
          headingHighlight={certifications.headingHighlight}
        />

        <div className="row g-3 g-md-4 justify-content-center">
          {certifications.items.map((cert, idx) => (
            <div className="col-12 col-md-6 col-lg-3 reveal" key={`${cert.name}-${idx}`}>
              <div className="card-soft cert-card">
                <div className="cert-icon">
                  <i className={cert.icon || 'bi bi-patch-check'} aria-hidden="true" />
                </div>
                <div>
                  <h5>{cert.name}</h5>
                  <p className="cert-meta">
                    {cert.issuer}
                    {cert.issueDate ? ` • ${cert.issueDate}` : ''}
                  </p>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="d-inline-flex align-items-center gap-1 mt-1"
                      style={{ fontSize: '0.82rem', fontWeight: 600 }}
                    >
                      Verify <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
