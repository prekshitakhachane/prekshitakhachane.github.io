import React from 'react';

export default function SectionHeader({ eyebrow, eyebrowIcon, heading, headingHighlight, subtitle }) {
  return (
    <div className="text-center reveal">
      {eyebrow && (
        <span className="eyebrow">
          {eyebrowIcon && <i className={`bi ${eyebrowIcon}`} aria-hidden="true" />}
          <span>{eyebrow}</span>
        </span>
      )}
      <h2 className="section-title">
        {heading}
        {headingHighlight && (
          <>
            {' '}
            <span className="text-gradient">{headingHighlight}</span>
          </>
        )}
      </h2>
      <div className="divider-glow" aria-hidden="true" />
      {subtitle && <p className="section-sub">{subtitle}</p>}
    </div>
  );
}
