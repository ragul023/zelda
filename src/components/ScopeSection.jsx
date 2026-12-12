import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SCOPE_PARALLAX } from '../data/furnitureData';

gsap.registerPlugin(ScrollTrigger);

export function ScopeSection() {
  const trackRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const distances = ['-165vh', '-210vh', '-185vh', '-235vh', '-250vh'];

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.to(el, {
          y: distances[idx] || '-180vh',
          ease: 'none',
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.65,
          },
        });
      });
    }, trackRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="craft" ref={trackRef} className="section__scope-track">
      <div className="section__scope">
        <div className="scope-center-lockup">
          <p className="text-lead">We craft</p>
          <div className="scope-display">
            TABLES,
            <br />
            SEATING,
          </div>
          <p className="text-lead scope-bottom-lead">
            and timber pieces that balance sculptural form with daily comfort.
          </p>
        </div>

        {SCOPE_PARALLAX.map((item, idx) => (
          <div
            key={item.id}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            className={`scope-parallax-item ${item.id}`}
          >
            <img src={item.src} alt={item.alt} />
          </div>
        ))}
      </div>
    </section>
  );
}
