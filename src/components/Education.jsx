import React from 'react';
import SectionHeader from './SectionHeader';

export default function Education({ education }) {
  if (!education || !education.items?.length) return null;

  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHeader
          eyebrow={education.eyebrow}
          eyebrowIcon="bi-mortarboard"
          heading={education.heading}
          headingHighlight={education.headingHighlight}
        />

        <div className="row g-3 g-md-4 justify-content-center">
          {education.items.map((edu, idx) => (
            <div className="col-12 col-md-6 col-lg-4 reveal" key={`${edu.degree}-${idx}`}>
              <div className="card-soft edu-card">
                <div className="edu-icon">
                  <i className={`bi ${edu.icon || 'bi-mortarboard'}`} aria-hidden="true" />
                </div>
                <div>
                  <h4>{edu.degree}</h4>
                  <p className="edu-inst">{edu.institution}</p>
                  {edu.year && <p className="cert-meta mt-1">{edu.year}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
