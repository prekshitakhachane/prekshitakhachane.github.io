import React from 'react';
import BrandLogo from './BrandLogo';
import { getNameInitials } from '../utils/urlHelpers';

export default function Header({
  profile,
  navItems,
  activeSection,
  isScrolled,
  theme,
  onToggleTheme,
  onDownloadResume,
  showResumeButton,
  drawerOpen,
  onOpenDrawer,
  onNavClick,
  hamburgerRef,
}) {
  return (
    <header className={`site-header${isScrolled ? ' scrolled' : ''}`} id="siteHeader">
      <div className="container">
        <div className="nav-inner">
          <a
            className="brand"
            href="#home"
            aria-label={`${profile.fullName} — home`}
            onClick={(e) => onNavClick(e, 'home')}
          >
            <BrandLogo size={36} initials={getNameInitials(profile.fullName, profile.brandInitial)} />
            <span>{profile.fullName}</span>
          </a>

          <nav className="nav-links d-none d-lg-flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-nav={item.id}
                className={activeSection === item.id ? 'active' : ''}
                onClick={(e) => onNavClick(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="d-flex align-items-center gap-2">
            <button
              className="icon-btn"
              id="themeToggle"
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle dark and light theme"
              title="Toggle theme"
            >
              <i
                className={`bi ${theme === 'dark' ? 'bi-moon-stars' : 'bi-sun'}`}
                id="themeIcon"
                aria-hidden="true"
              />
            </button>

            {showResumeButton && (
              <button
                className="btn btn-accent btn-sm-custom d-none d-lg-inline-flex"
                type="button"
                onClick={onDownloadResume}
              >
                <i className="bi bi-download" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            )}

            <a
              className="btn btn-ghost btn-sm-custom d-none d-xl-inline-flex"
              href="#contact"
              onClick={(e) => onNavClick(e, 'contact')}
            >
              <i className="bi bi-envelope" aria-hidden="true" />
              <span>Contact Me</span>
            </a>

            <button
              ref={hamburgerRef}
              className="hamburger d-lg-none"
              id="hamburger"
              type="button"
              onClick={onOpenDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobileMenu"
            >
              <i className={`bi ${drawerOpen ? 'bi-x-lg' : 'bi-list'}`} id="hamburgerIcon" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
