/**
 * Safely resolves a local asset path (relative to public/) against Vite's BASE_URL,
 * or returns external http(s) / data URLs untouched.
 */
export function resolveAssetPath(path) {
  if (!path || typeof path !== 'string') return '';
  const trimmed = path.trim();
  if (!trimmed) return '';
  if (/^(https?:\/\/|data:)/i.test(trimmed)) return trimmed;

  const base = import.meta.env.BASE_URL || './';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = trimmed.replace(/^\/+/, '');
  return `${cleanBase}${cleanPath}`;
}

/**
 * Validates that a URL is a safe http(s) URL (prevents javascript: or malformed links).
 */
export function isValidHttpUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function buildWhatsAppUrl(phoneNumber, message = '') {
  const digits = String(phoneNumber || '').replace(/\D/g, '');
  if (!digits) return '';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(email, subject = '', body = '') {
  if (!email || typeof email !== 'string' || !email.trim()) return '';
  const params = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${email.trim()}${params.length ? `?${params.join('&')}` : ''}`;
}

export function buildTelUrl(phoneRaw) {
  const cleaned = String(phoneRaw || '').replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : '';
}

/**
 * Extracts up to 2 uppercase initials from a person's full name
 * (e.g. "PREKSHITA KHACHANE" -> "PK").
 */
export function getNameInitials(fullName, fallback = 'PK') {
  if (!fullName || typeof fullName !== 'string') return fallback;
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return fallback;
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
