import React from 'react';

export default function Toast({ toast }) {
  return (
    <div
      id="toastBox"
      className={toast.visible ? 'show' : ''}
      role="status"
      aria-live="polite"
    >
      <div className="toast-inner">
        <i className={`bi ${toast.icon}`} id="toastIcon" aria-hidden="true" />
        <span id="toastText">{toast.message}</span>
      </div>
    </div>
  );
}
