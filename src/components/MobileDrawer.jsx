import React, { useEffect, useRef } from 'react';
import BrandLogo from './BrandLogo';
import { getNameInitials } from '../utils/urlHelpers';

export default function MobileDrawer({
  isOpen,
  onClose,
  profile,
  navItems,
  activeSection,
  onNavClick,
  onDownloadResume,
  showResumeButton,
  hamburgerRef,
}) {
  const drawerRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('drawer-open');
      const timer = setTimeout(() => {
        try {
          closeBtnRef.current?.focus({ preventScroll: true });
        } catch {
          // ignore focus errors
        }
      }, 340);
      return () => clearTimeout(timer);
    } else {
      document.body.classList.remove('drawer-open');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
        try {
          hamburgerRef?.current?.focus({ preventScroll: true });
        } catch {
          // ignore
        }
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 992 && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen, onClose, hamburgerRef]);

  const handleLinkClick = (e, id) => {
    onNavClick(e, id);
    setTimeout(onClose, 120);
  };

  return (
    <>
      <div
        className={`drawer-backdrop${isOpen ? ' open' : ''}`}
        id="drawerBackdrop"
        aria-hidden={!isOpen}
        onClick={onClose}
      />

      <aside
        ref={drawerRef}
        className={`mobile-menu${isOpen ? ' open' : ''}`}
        id="mobileMenu"
        aria-hidden={!isOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="drawer-head">
          <div className="drawer-brand">
            <BrandLogo size={32} initials={getNameInitials(profile.fullName, profile.brandInitial)} />
            <span>{profile.fullName}</span>
          </div>
          <button
            ref={closeBtnRef}
            className="drawer-close"
            id="drawerClose"
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <i className="bi bi-x-lg" aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          <nav aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                className={`m-link${activeSection === item.id ? ' active' : ''}`}
                href={`#${item.id}`}
                data-nav={item.id}
                onClick={(e) => handleLinkClick(e, item.id)}
              >
                {item.label} <i className="bi bi-chevron-right" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="d-grid gap-2 mt-3">
            {showResumeButton && (
              <button
                className="btn btn-accent"
                type="button"
                onClick={() => {
                  onClose();
                  onDownloadResume();
                }}
              >
                <i className="bi bi-download" aria-hidden="true" /> Download Resume
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
