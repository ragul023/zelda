import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ResultSection() {
  const trackRef = useRef(null);
  const copyRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        copyRef.current,
        { opacity: 0.24 },
        {
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top 60%',
            end: 'bottom 85%',
            scrub: 0.6,
          },
        }
      );
    }, trackRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={trackRef} className="section__result-track">
      <div className="section__result">
        <p ref={copyRef} className="result-copy">
          The result is furniture that feels grounded,
          <br />
          tactile, and built to gather around for decades.
        </p>
      </div>
    </section>
  );
}
