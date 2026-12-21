import { useCallback, useEffect, useRef, useState } from 'react';
import { resolveAssetPath } from '../utils/urlHelpers';
import { validatePortfolioData } from '../utils/validatePortfolio';

const CACHE_STORAGE_KEY = 'prekshita-portfolio-json-cache';
const REVALIDATE_INTERVAL_MS = 10000;
const BACKGROUND_POLL_MS = 60000;

/**
 * Smart cache loader (Stale-While-Revalidate):
 * 1. Immediately renders cached portfolio data (if available) for instant startup.
 * 2. Always fetches the latest portfolio.json from network with cache-busting so
 *    updates pushed to GitHub Pages appear automatically without a hard refresh.
 * 3. Re-validates when the tab becomes visible again after 30s.
 */
export function usePortfolioData() {
  const [data, setData] = useState(() => {
    try {
      const cached = localStorage.getItem(CACHE_STORAGE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        const result = validatePortfolioData(parsed.raw);
        if (result.valid) return result.data;
      }
    } catch {
      // Ignore corrupt cache
    }
    return null;
  });

  const [loading, setLoading] = useState(!data);
  const [error, setError] = useState(null);
  const lastFetchedRef = useRef(0);
  const lastRawHashRef = useRef('');

  const fetchLatest = useCallback(async (isMountedRef) => {
    const baseJsonUrl = resolveAssetPath('data/portfolio.json');
    const separator = baseJsonUrl.includes('?') ? '&' : '?';
    const freshUrl = navigator.onLine ? `${baseJsonUrl}${separator}t=${Date.now()}` : baseJsonUrl;

    try {
      const res = await fetch(freshUrl, { cache: 'no-store' });
      if (!res.ok) {
        throw new Error(`Failed to load portfolio.json (HTTP ${res.status})`);
      }
      const rawText = await res.text();
      const raw = JSON.parse(rawText);
      const result = validatePortfolioData(raw);

      if (!result.valid) {
        throw new Error(result.errors.join(' '));
      }

      if (!isMountedRef.current) return;

      lastFetchedRef.current = Date.now();
      if (rawText !== lastRawHashRef.current) {
        lastRawHashRef.current = rawText;
        setData(result.data);
        try {
          localStorage.setItem(
            CACHE_STORAGE_KEY,
            JSON.stringify({ updatedAt: Date.now(), raw })
          );
        } catch {
          // Ignore storage quota errors
        }
      }
      setError(null);
    } catch (err) {
      if (!isMountedRef.current) return;
      // Only show error screen if we have no cached data to fall back on
      setData((prev) => {
        if (!prev) {
          setError(err.message || 'Unable to load portfolio configuration.');
        }
        return prev;
      });
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const isMountedRef = { current: true };
    fetchLatest(isMountedRef);

    const handleVisibility = () => {
      if (
        document.visibilityState === 'visible' &&
        Date.now() - lastFetchedRef.current > REVALIDATE_INTERVAL_MS
      ) {
        fetchLatest(isMountedRef);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    const pollId = setInterval(() => {
      if (document.visibilityState === 'visible' && navigator.onLine) {
        fetchLatest(isMountedRef);
      }
    }, BACKGROUND_POLL_MS);

    return () => {
      isMountedRef.current = false;
      clearInterval(pollId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [fetchLatest]);

  return { data, loading, error };
}
