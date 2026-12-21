import React, { useEffect, useState } from 'react';
import NeuralCanvas from './NeuralCanvas';
import { buildMailtoUrl, buildWhatsAppUrl, getNameInitials, resolveAssetPath } from '../utils/urlHelpers';

export default function Hero({
  profile,
  socialLinks,
  showResumeButton,
  enableAnimations,
  onDownloadResume,
  onNavClick,
  onShowToast,
}) {
  const [typedText, setTypedText] = useState(profile.designation || 'AI/ML Engineer');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [profile.profileImage]);

  useEffect(() => {
    const words = profile.roles?.length ? profile.roles : [profile.designation || 'AI/ML Engineer'];
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!enableAnimations || prefersReduced || words.length <= 1) {
      setTypedText(words[0]);
      return;
    }

    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let timeoutId = null;

    function tick() {
      const word = words[wordIdx];
      if (!isDeleting) {
        charIdx++;
        setTypedText(word.substring(0, charIdx));
        if (charIdx === word.length) {
          isDeleting = true;
          timeoutId = setTimeout(tick, 2200);
          return;
        }
      } else {
        charIdx--;
        setTypedText(word.substring(0, charIdx));
        if (charIdx === 0) {
          isDeleting = false;
          wordIdx = (wordIdx + 1) % words.length;
        }
      }
      timeoutId = setTimeout(tick, isDeleting ? 42 : 92);
    }

    tick();
    return () => clearTimeout(timeoutId);
  }, [profile.roles, profile.designation, enableAnimations]);

  const avatarSrc = resolveAssetPath(profile.profileImage);

  const renderSocialPill = (item) => {
    if (!item.enabled) return null;

    if (item.isWhatsApp) {
      const href = buildWhatsAppUrl(profile.whatsapp, profile.whatsappDefaultMessage);
      if (!href) return null;
      return (
        <a
          key={item.id}
          className="social-pill wa"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <i className={`bi ${item.icon}`} aria-hidden="true" /> {item.name}
        </a>
      );
    }

    if (item.isEmail) {
      const href = buildMailtoUrl(profile.email, profile.emailDefaultSubject);
      if (!href) return null;
      return (
        <a
          key={item.id}
          className="social-pill"
          href={href}
          aria-label="Send an email"
        >
          <i className={`bi ${item.icon}`} aria-hidden="true" /> {item.name}
        </a>
      );
    }

    if (item.url) {
      return (
        <a
          key={item.id}
          className="social-pill"
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${item.name} profile`}
        >
          <i className={`bi ${item.icon}`} aria-hidden="true" /> {item.name}
        </a>
      );
    }

    return (
      <a
        key={item.id}
        className="social-pill is-disabled"
        href={`#${item.id}`}
        aria-label={`${item.name} profile`}
        onClick={(e) => {
          e.preventDefault();
          onShowToast(`${item.name} URL is not configured yet. Add it in portfolio.json.`, `bi-${item.id}`);
        }}
      >
        <i className={`bi ${item.icon}`} aria-hidden="true" /> {item.name}
      </a>
    );
  };

  return (
    <section className="hero" id="home">
      <NeuralCanvas enabled={enableAnimations} />

      <div className="container">
        <div className="row align-items-start g-4 g-lg-5">
          <div className="col-lg-7 order-2 order-lg-1">
            {profile.availability && profile.availabilityText && (
              <div className="hero-badge">
                <span className="pulse-dot" aria-hidden="true" />
                <span>{profile.availabilityText}</span>
              </div>
            )}

            <h1>{profile.fullName}</h1>

            <p className="hero-role">
              <span id="typewriter">{typedText}</span>
              <span className="typewriter-cursor" aria-hidden="true" />
            </p>

            {profile.coreStack.length > 0 && (
              <div className="hero-stack" aria-label="Core technologies">
                {profile.coreStack.map((tech) => (
                  <span key={tech.label}>
                    <i className={tech.icon} aria-hidden="true" /> {tech.label}
                  </span>
                ))}
              </div>
            )}

            {profile.headline && <p className="hero-headline">{profile.headline}</p>}
            {profile.intro && <p className="hero-intro">{profile.intro}</p>}

            <div className="hero-actions">
              {showResumeButton && (
                <button className="btn btn-accent" type="button" onClick={onDownloadResume}>
                  <i className="bi bi-download" aria-hidden="true" /> Download Resume
                </button>
              )}
              <a
                className="btn btn-ghost"
                href="#contact"
                onClick={(e) => onNavClick(e, 'contact')}
              >
                <i className="bi bi-chat-dots" aria-hidden="true" /> Contact Me
              </a>
              <a
                className="btn btn-outline-accent"
                href="#projects"
                onClick={(e) => onNavClick(e, 'projects')}
              >
                <i className="bi bi-folder2-open" aria-hidden="true" /> View Projects
              </a>
            </div>

            {socialLinks.length > 0 && (
              <div className="hero-socials">{socialLinks.map(renderSocialPill)}</div>
            )}
          </div>

          <div className="col-lg-5 order-1 order-lg-2">
            <div className="hero-card">
              <svg
                className="net-bg"
                viewBox="0 0 420 420"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="netGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#00d4ff" />
                  </linearGradient>
                </defs>
                <g stroke="url(#netGrad)" strokeWidth="1.3" fill="none" opacity="0.7">
                  <line x1="210" y1="210" x2="330" y2="210" strokeDasharray="4 8">
                    <animate attributeName="stroke-dashoffset" from="0" to="-24" dur="2.4s" repeatCount="indefinite" />
                  </line>
                  <line x1="210" y1="210" x2="270" y2="314" strokeDasharray="4 8">
                    <animate attributeName="stroke-dashoffset" from="0" to="-24" dur="2.4s" repeatCount="indefinite" begin="0.3s" />
                  </line>
                  <line x1="210" y1="210" x2="150" y2="314" strokeDasharray="4 8">
                    <animate attributeName="stroke-dashoffset" from="0" to="-24" dur="2.4s" repeatCount="indefinite" begin="0.6s" />
                  </line>
                  <line x1="210" y1="210" x2="90" y2="210" strokeDasharray="4 8">
                    <animate attributeName="stroke-dashoffset" from="0" to="-24" dur="2.4s" repeatCount="indefinite" begin="0.9s" />
                  </line>
                  <line x1="210" y1="210" x2="150" y2="106" strokeDasharray="4 8">
                    <animate attributeName="stroke-dashoffset" from="0" to="-24" dur="2.4s" repeatCount="indefinite" begin="1.2s" />
                  </line>
                  <line x1="210" y1="210" x2="270" y2="106" strokeDasharray="4 8">
                    <animate attributeName="stroke-dashoffset" from="0" to="-24" dur="2.4s" repeatCount="indefinite" begin="1.5s" />
                  </line>
                </g>
                <circle cx="210" cy="210" r="16" fill="url(#netGrad)">
                  <animate attributeName="r" values="15;18;15" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx="210" cy="210" r="18" fill="none" stroke="#a855f7" strokeWidth="1.5">
                  <animate attributeName="r" values="16;34;16" dur="2.5s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.75;0;0.75" dur="2.5s" repeatCount="indefinite" />
                </circle>
                <g fill="url(#netGrad)">
                  <circle cx="330" cy="210" r="8" />
                  <circle cx="270" cy="314" r="8" />
                  <circle cx="150" cy="314" r="8" />
                  <circle cx="90" cy="210" r="8" />
                  <circle cx="150" cy="106" r="8" />
                  <circle cx="270" cy="106" r="8" />
                </g>
              </svg>

              <div className="hero-card-inner">
                <div className="avatar-wrap">
                  <span className="float-tech ft-1" aria-hidden="true">
                    <i className="devicon-python-plain colored" />
                  </span>
                  <span className="float-tech ft-2" aria-hidden="true">
                    <i className="bi bi-stars" style={{ color: '#a855f7' }} />
                  </span>
                  <span className="float-tech ft-3" aria-hidden="true">
                    <i className="devicon-tensorflow-original colored" />
                  </span>
                  <span className="float-tech ft-4" aria-hidden="true">
                    <i className="devicon-azure-plain colored" />
                  </span>
                  <div className="avatar-placeholder" id="heroAvatar">
                    {avatarSrc && !imgError ? (
                      <img
                        src={avatarSrc}
                        alt={`${profile.fullName} — ${profile.designation}`}
                        onError={() => setImgError(true)}
                      />
                    ) : (
                      <svg
                        viewBox="0 0 112 112"
                        width="112"
                        height="112"
                        role="img"
                        aria-label={`${profile.fullName} avatar`}
                        style={{ width: '100%', height: '100%', display: 'block' }}
                      >
                        <defs>
                          <linearGradient id="avatarNeonGrad" x1="10" y1="10" x2="102" y2="102" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#3b82f6" />
                            <stop offset="50%" stopColor="#a855f7" />
                            <stop offset="100%" stopColor="#00d4ff" />
                          </linearGradient>
                        </defs>
                        <circle cx="56" cy="56" r="54" fill="#070d22" stroke="url(#avatarNeonGrad)" strokeWidth="3" />
                        <polygon
                          points="56,14 92,35 92,77 56,98 20,77 20,35"
                          stroke="url(#avatarNeonGrad)"
                          strokeWidth="1.8"
                          strokeOpacity="0.5"
                          fill="none"
                        />
                        <circle cx="56" cy="14" r="3" fill="#00d4ff" />
                        <circle cx="92" cy="35" r="2.8" fill="#a855f7" />
                        <circle cx="92" cy="77" r="2.8" fill="#3b82f6" />
                        <circle cx="56" cy="98" r="3" fill="#00d4ff" />
                        <circle cx="20" cy="77" r="2.8" fill="#a855f7" />
                        <circle cx="20" cy="35" r="2.8" fill="#3b82f6" />
                        <text
                          x="56"
                          y="67"
                          textAnchor="middle"
                          fill="#f2f5fc"
                          fontFamily="Sora, Inter, sans-serif"
                          fontWeight="800"
                          fontSize="32"
                          letterSpacing="1.5"
                        >
                          {getNameInitials(profile.fullName, profile.brandInitial)}
                        </text>
                        <path d="M84 22L85.8 27.2L91 29L85.8 30.8L84 36L82.2 30.8L77 29L82.2 27.2Z" fill="#22d3ee" />
                      </svg>
                    )}
                  </div>
                  <span className="avatar-ring" aria-hidden="true" />
                </div>

                <h3>{profile.fullName}</h3>
                <p className="hc-role">{profile.designation}</p>

                {profile.heroChips.length > 0 && (
                  <div className="hc-chips">
                    {profile.heroChips.map((chip) => (
                      <span key={chip.label}>
                        <i className={chip.icon} aria-hidden="true" /> {chip.label}
                      </span>
                    ))}
                  </div>
                )}

                {profile.location && (
                  <div className="hc-meta">
                    <p className="hc-note mb-2">
                      <i className="bi bi-geo-alt-fill" aria-hidden="true" />
                      <span>{profile.location}</span>
                    </p>
                    <p className="hc-note-sub mb-0">
                      <i className="bi bi-mortarboard-fill" aria-hidden="true" />
                      <span>M.Tech AI &amp; ML • VIT Vellore</span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
