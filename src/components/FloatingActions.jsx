import React from 'react';

export default function FloatingActions({ profile, showBackToTop, onShowToast }) {
  const scrollToTop = () => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareTitle = `${profile.fullName} — ${profile.designation}`;
    const shareText = profile.headline || `Check out ${profile.fullName}'s portfolio`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    const fallbackCopy = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = shareUrl;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        onShowToast?.('Portfolio link copied to clipboard!', 'bi-share');
      } catch {
        onShowToast?.(`Share URL: ${shareUrl}`, 'bi-share');
      }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(shareUrl)
        .then(() => onShowToast?.('Portfolio link copied to clipboard!', 'bi-share'))
        .catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  };

  return (
    <div className="float-stack" aria-label="Quick actions">
      <button
        className={`float-btn top${showBackToTop ? ' show' : ''}`}
        id="backToTop"
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
      >
        <i className="bi bi-arrow-up" aria-hidden="true" />
      </button>

      <button
        className="float-btn share"
        type="button"
        onClick={handleShare}
        aria-label="Share portfolio"
        title="Share portfolio"
      >
        <i className="bi bi-share-fill" aria-hidden="true" />
      </button>
    </div>
  );
}
