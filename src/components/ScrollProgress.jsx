import React from 'react';

export default function ScrollProgress({ progress = 0 }) {
  return (
    <div
      id="scrollProgress"
      style={{ width: `${progress}%` }}
      aria-hidden="true"
    />
  );
}
