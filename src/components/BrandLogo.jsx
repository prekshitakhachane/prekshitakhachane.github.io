import React from 'react';

export default function BrandLogo({ size = 36, initials = 'PK' }) {
  const display = (initials || 'PK').slice(0, 2).toUpperCase();

  return (
    <span
      className="brand-mark"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="brand-logo-svg"
      >
        <defs>
          <linearGradient id="logoNeonGrad" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#00d4ff" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="16"
          fill="#070d22"
          stroke="url(#logoNeonGrad)"
          strokeWidth="2.4"
        />
        <polygon
          points="32,8 52,20 52,44 32,56 12,44 12,20"
          stroke="url(#logoNeonGrad)"
          strokeWidth="1.2"
          strokeOpacity="0.45"
          fill="none"
        />
        <circle cx="32" cy="8" r="2" fill="#00d4ff" />
        <circle cx="52" cy="20" r="1.8" fill="#a855f7" />
        <circle cx="52" cy="44" r="1.8" fill="#3b82f6" />
        <circle cx="32" cy="56" r="2" fill="#00d4ff" />
        <circle cx="12" cy="44" r="1.8" fill="#a855f7" />
        <circle cx="12" cy="20" r="1.8" fill="#3b82f6" />
        <text
          x="32"
          y="39"
          textAnchor="middle"
          fill="#f2f5fc"
          fontFamily="Sora, Inter, sans-serif"
          fontWeight="800"
          fontSize="20"
          letterSpacing="0.5"
        >
          {display}
        </text>
        <path d="M50 10L51.2 13.5L54.5 14.5L51.2 15.5L50 19L48.8 15.5L45.5 14.5L48.8 13.5Z" fill="#22d3ee" />
      </svg>
    </span>
  );
}
