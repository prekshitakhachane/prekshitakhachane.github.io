import { useEffect, useState } from 'react';

const DEFAULT_SECTIONS = [
  'home',
  'about',
  'skills',
  'experience',
  'projects',
  'education',
  'certifications',
  'services',
  'opportunities',
  'contact',
];

export function useScrollSpy(sectionIds = DEFAULT_SECTIONS) {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      setScrollProgress(pct);
      setIsScrolled(scrollTop > 12);
      setShowBackToTop(scrollTop > 420);

      const scrollPos = scrollTop + 150;
      let current = 'home';
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [sectionIds]);

  return { activeSection, scrollProgress, isScrolled, showBackToTop };
}
