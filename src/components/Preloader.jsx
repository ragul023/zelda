import React, { useEffect, useState } from 'react';
import { Monogram } from './Monogram';

export function Preloader({ onComplete }) {
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let rafId;
    const start = performance.now();
    const duration = 1150;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth ease-out curve matching editorial preloader pacing
      const eased = 1 - Math.pow(1 - progress, 2.4);
      setPercent(Math.round(eased * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          onComplete?.();
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <div className={`load_grid ${done ? 'is-done' : ''}`} aria-hidden={done}>
      <div className="load_logo">
        <Monogram size={34} color="#28170a" />
      </div>
      <div className="load_percent">{percent}%</div>
      <div className="load_wordmark">MARLOW ATELIER</div>
    </div>
  );
}
