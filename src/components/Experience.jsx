import React from 'react';
import SectionHeader from './SectionHeader';

export default function Experience({ experience }) {
  if (!experience || !experience.items?.length) return null;

  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeader
          eyebrow={experience.eyebrow}
          eyebrowIcon="bi-briefcase"
          heading={experience.heading}
          headingHighlight={experience.headingHighlight}
        />

        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="timeline">
              {experience.items.map((exp, idx) => (
                <div className="tl-item reveal" key={`${exp.company}-${exp.role}-${idx}`}>
                  <span className="tl-dot" aria-hidden="true" />
                  <div className="card-soft tl-card">
                    <div className="tl-top">
                      <div>
                        <h3 className="tl-role">{exp.role}</h3>
                        <p className="tl-company">{exp.company}</p>
                      </div>
                      <span className="tl-date">
                        <i className="bi bi-calendar3" aria-hidden="true" /> {exp.startDate} –{' '}
                        {exp.endDate}
                      </span>
                    </div>

                    {exp.project && (
                      <p className="tl-project">
                        <i className="bi bi-diagram-2" aria-hidden="true" />
                        Project: {exp.project}
                      </p>
                    )}

                    {exp.responsibilities?.length > 0 && (
                      <ul className="tl-list">
                        {exp.responsibilities.map((resp, rIdx) => (
                          <li key={rIdx}>{resp}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
