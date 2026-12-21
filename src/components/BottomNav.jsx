import React from 'react';

const BOTTOM_MAP = {
  home: 'home',
  about: 'about',
  skills: 'skills',
  experience: 'about',
  projects: 'projects',
  education: 'about',
  certifications: 'about',
  services: 'projects',
  opportunities: 'contact',
  contact: 'contact',
};

export default function BottomNav({ items, activeSection, onNavClick }) {
  if (!items || items.length === 0) return null;
  const activeTab = BOTTOM_MAP[activeSection] || 'home';

  return (
    <nav className="bottom-nav" aria-label="Mobile navigation">
      <div className="bottom-nav-inner">
        {items.map((item) => (
          <a
            key={item.id}
            className={`bn-item${activeTab === item.id ? ' active' : ''}`}
            href={`#${item.id}`}
            data-bn={item.id}
            onClick={(e) => onNavClick(e, item.id)}
          >
            <i className={`bi ${item.icon}`} aria-hidden="true" />
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
