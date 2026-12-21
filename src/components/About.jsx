import React, { useEffect, useRef, useState } from 'react';
import SectionHeader from './SectionHeader';

function StatCounter({ value, suffix = '', label }) {
  const [display, setDisplay] = useState(value);
  const elRef = useRef(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window) || !elRef.current) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || animatedRef.current) return;
          animatedRef.current = true;
          const dur = 1200;
          const start = performance.now();

          function update(now) {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(Math.round(value * eased));
            if (p < 1) requestAnimationFrame(update);
          }

          requestAnimationFrame(update);
          observer.disconnect();
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(elRef.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className="stat-box" ref={elRef}>
      <div className="stat-num">
        {display}
        {suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function About({ about, showAiPipeline = true }) {
  if (!about) return null;

  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeader
          eyebrow={about.eyebrow}
          eyebrowIcon="bi-person-badge"
          heading={about.heading}
          headingHighlight={about.headingHighlight}
        />

        <div className="row g-4 align-items-start">
          <div className="col-lg-7 reveal">
            <div className="card-soft p-4">
              {about.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className={idx === about.paragraphs.length - 1 ? 'mb-0' : ''}
                  style={{ fontSize: '1.02rem' }}
                >
                  {text}
                </p>
              ))}

              {about.stats.length > 0 && (
                <div className="stats-row">
                  {about.stats.map((stat) => (
                    <StatCounter
                      key={stat.label}
                      value={stat.value}
                      suffix={stat.suffix}
                      label={stat.label}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {about.highlights.length > 0 && (
            <div className="col-lg-5 reveal">
              <div className="about-highlights">
                {about.highlights.map((hl) => (
                  <div className="hl-item" key={hl.label}>
                    <i className={`bi ${hl.icon}`} aria-hidden="true" />
                    <span>{hl.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {showAiPipeline && about.aiPipeline && about.aiPipeline.stages?.length > 0 && (
          <div className="row mt-4">
            <div className="col-12 reveal">
              <div className="card-soft ai-pipeline-showcase">
                <div className="aps-head">
                  <span className="eyebrow">
                    <i className="bi bi-diagram-3" aria-hidden="true" /> {about.aiPipeline.eyebrow}
                  </span>
                  <h3 className="aps-title">
                    {about.aiPipeline.title}{' '}
                    <span className="text-gradient">{about.aiPipeline.titleHighlight}</span>
                  </h3>
                  <p className="aps-desc">{about.aiPipeline.description}</p>
                </div>

                <div
                  className="ai-pipeline"
                  aria-label="RAG pipeline stages"
                >
                  {about.aiPipeline.stages.map((stage, idx) => (
                    <React.Fragment key={stage.label}>
                      <div className="ps-item" style={{ '--d': `${idx * 0.6}s` }}>
                        <div className="ps-icon">
                          <i className={`bi ${stage.icon}`} aria-hidden="true" />
                        </div>
                        <div className="ps-label">{stage.label}</div>
                      </div>
                      {idx < about.aiPipeline.stages.length - 1 && (
                        <div
                          className="ps-arrow"
                          style={{ '--d': `${idx * 0.6 + 0.3}s` }}
                          aria-hidden="true"
                        >
                          <i className="bi bi-chevron-right" />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
