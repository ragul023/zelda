import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LINES = ['ANCHOR LIVING,', 'INVITE STILLNESS,', 'AND OUTLAST TRENDS.'];

export function ManifestoSection() {
  const trackRef = useRef(null);
  const lineRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(lineRefs.current, { opacity: 0.12, y: 26 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: 'top 65%',
          end: 'bottom 85%',
          scrub: 0.7,
        },
      });

      lineRefs.current.forEach((el, index) => {
        tl.to(
          el,
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: 'power2.out',
          },
          index * 0.32
        );
      });
    }, trackRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={trackRef} className="section__business-track">
      <div className="section__business">
        <p className="text-lead">
          Furniture should do more than fill a room.
          <br />
          It should
        </p>

        <div className="manifesto-lines">
          {LINES.map((line, i) => (
            <div
              key={line}
              ref={(el) => {
                lineRefs.current[i] = el;
              }}
              className="text-slide"
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
