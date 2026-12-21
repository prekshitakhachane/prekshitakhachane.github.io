import React, { useEffect, useState } from 'react';
import BrandLogo from './BrandLogo';
import { getNameInitials } from '../utils/urlHelpers';

export default function Preloader({ brandName = 'PREKSHITA', done = false }) {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    if (!done) return;
    const t1 = setTimeout(() => setHidden(true), 250);
    const t2 = setTimeout(() => setRemoved(true), 850);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [done]);

  if (removed) return null;

  return (
    <div id="preloader" className={hidden ? 'hide' : ''} aria-hidden="true">
      <div className="preloader-inner">
        <div className="preloader-orb">
          <div className="preloader-logo-wrap">
            <BrandLogo size={38} initials={getNameInitials(brandName)} />
          </div>
        </div>
        <div className="preloader-text">{brandName}</div>
      </div>
    </div>
  );
}
