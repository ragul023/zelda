import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INTRO_COLLAGE } from '../data/furnitureData';

gsap.registerPlugin(ScrollTrigger);

export function IntroCollageSection() {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const collageRef = useRef(null);
  const flankLeftRef = useRef(null);
  const flankRightRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.75,
        },
      });

      tl.to(
        stageRef.current,
        {
          width: '100vw',
          height: '100vh',
          ease: 'none',
        },
        0
      )
        .to(
          collageRef.current,
          {
            scale: 1.08,
            y: -28,
            ease: 'none',
          },
          0
        )
        .to(
          flankLeftRef.current,
          {
            x: '-8vw',
            opacity: 0.15,
            ease: 'none',
          },
          0
        )
        .to(
          flankRightRef.current,
          {
            x: '8vw',
            opacity: 0.15,
            ease: 'none',
          },
          0
        );
    }, trackRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="atelier" ref={trackRef} className="section__intro-track">
      <div className="section__intro">
        <div ref={flankLeftRef} className="intro-flank intro-flank-left">
          <img src={INTRO_COLLAGE.flankLeft} alt="Solid oak gallery bench" />
        </div>

        <div ref={stageRef} className="intro-slate-stage">
          <div ref={collageRef} className="intro-collage-grid">
            <div className="intro-card intro-card-back-left">
              <img src={INTRO_COLLAGE.backLeft} alt="Solid walnut dining table" />
            </div>
            <div className="intro-card intro-card-back-mid">
              <img src={INTRO_COLLAGE.backMid} alt="Sunlit architectural furniture showroom" />
            </div>
            <div className="intro-card intro-card-back-right">
              <img src={INTRO_COLLAGE.backRight} alt="Fluted ash and travertine credenza" />
            </div>

            <div className="intro-card intro-card-mid-left">
              <img src={INTRO_COLLAGE.midLeft} alt="Handcrafted timber and stone material swatches" />
            </div>
            <div className="intro-card intro-card-mid-right">
              <img src={INTRO_COLLAGE.midRight} alt="Belgian linen sofa and smoked oak plinth" />
            </div>

            <div className="intro-card intro-card-front-left">
              <img src={INTRO_COLLAGE.frontLeft} alt="White oak mortise and tenon joinery detail" />
            </div>
            <div className="intro-card intro-card-front-center">
              <img src={INTRO_COLLAGE.frontCenter} alt="The Solis white oak lounge chair" />
            </div>
            <div className="intro-card intro-card-front-right">
              <img src={INTRO_COLLAGE.frontRight} alt="Walnut dining table edge and ceramic detail" />
            </div>
          </div>
        </div>

        <div ref={flankRightRef} className="intro-flank intro-flank-right">
          <img src={INTRO_COLLAGE.flankRight} alt="Sculpted walnut and brass entryway console" />
        </div>
      </div>
    </section>
  );
}
