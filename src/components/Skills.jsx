import React from 'react';
import SectionHeader from './SectionHeader';

export default function Skills({ skills }) {
  if (!skills || !skills.categories?.length) return null;

  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeader
          eyebrow={skills.eyebrow}
          eyebrowIcon="bi-sliders"
          heading={skills.heading}
          headingHighlight={skills.headingHighlight}
          subtitle={skills.subtitle}
        />

        <div className="row g-3 g-md-4">
          {skills.categories.map((cat) => (
            <div className="col-12 col-sm-6 col-lg-4 col-xl-3 reveal" key={cat.title}>
              <div className="card-soft skill-card">
                <div className="sc-head">
                  <div className="sc-icon">
                    <i className={`bi ${cat.icon}`} aria-hidden="true" />
                  </div>
                  <h4>{cat.title}</h4>
                </div>
                <div>
                  {(cat.items || []).map((item) => (
                    <span className="badge-tech" key={item.name}>
                      <i className={item.icon} aria-hidden="true" /> {item.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
