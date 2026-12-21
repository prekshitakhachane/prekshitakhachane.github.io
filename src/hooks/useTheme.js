import { useCallback, useEffect, useState } from 'react';

const THEME_KEY = 'prekshita-theme';

export function useTheme(defaultTheme = 'dark', themeColors = null) {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore storage access issues
    }
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : defaultTheme;
    }
    return defaultTheme;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#050816' : '#f5f7fd');
    }
  }, [theme]);

  useEffect(() => {
    if (!themeColors) return;
    const root = document.documentElement;
    if (themeColors.primaryColor && theme === 'dark') {
      root.style.setProperty('--accent', themeColors.primaryColor);
    }
    if (themeColors.secondaryColor && theme === 'dark') {
      root.style.setProperty('--accent-2', themeColors.secondaryColor);
    }
    if (themeColors.accentColor && theme === 'dark') {
      root.style.setProperty('--accent-3', themeColors.accentColor);
    }
  }, [theme, themeColors]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
