import React from 'react';
import BrandLogo from './BrandLogo';
import { getNameInitials } from '../utils/urlHelpers';

export default function Footer({
  profile,
  settings,
  socialLinks,
  onNavClick,
  onDownloadResume,
}) {
  const quickLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  const externalSocials = socialLinks.filter(
    (s) => s.enabled && !s.isWhatsApp && !s.isEmail && s.url
  );

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-12 col-lg-6">
            <div className="footer-brand-row">
              <a
                className="brand"
                href="#home"
                aria-label={`${profile.fullName} — home`}
                onClick={(e) => onNavClick(e, 'home')}
              >
                <BrandLogo size={36} initials={getNameInitials(profile.fullName, profile.brandInitial)} />
                <span>{profile.fullName}</span>
              </a>
            </div>
            {profile.footerRole && <div className="footer-role">{profile.footerRole}</div>}
            {settings.footerTagline && <p className="footer-tag">{settings.footerTagline}</p>}
          </div>

          <div className="col-12 col-lg-6">
            <div className="footer-links">
              {quickLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => onNavClick(e, link.id)}
                >
                  {link.label}
                </a>
              ))}
              {externalSocials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.name}
                </a>
              ))}
            </div>

            <div className="d-flex flex-wrap gap-2 mt-3">
              {settings.showResumeButton && (
                <button
                  className="btn btn-accent btn-sm-custom"
                  type="button"
                  onClick={onDownloadResume}
                >
                  <i className="bi bi-download" aria-hidden="true" /> Download Resume
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{settings.copyright}</p>
          <p className="text-gradient" style={{ fontWeight: 600 }}>
            {settings.builtWithText}
          </p>
        </div>
      </div>
    </footer>
  );
}
