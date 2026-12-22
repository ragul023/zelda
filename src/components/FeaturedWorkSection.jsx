import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURED_PIECES } from '../data/furnitureData';

gsap.registerPlugin(ScrollTrigger);

export function FeaturedWorkSection({ onSelectPiece }) {
  const trackRef = useRef(null);
  const wrapperRef = useRef(null);
  const viewportRef = useRef(null);
  const sliderRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const getMaxTravel = () => Math.max(wrapper.scrollWidth - window.innerWidth, 0);

      gsap.to(wrapper, {
        x: () => -getMaxTravel(),
        ease: 'none',
        scrollTrigger: {
          trigger: trackRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.75,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
          },
        },
      });
    });

    return () => mm.revert();
  }, []);

  const scrubToClientX = useCallback((clientX) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const rect = slider.getBoundingClientRect();
    const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);

    if (window.matchMedia('(max-width: 767px)').matches) {
      const viewport = viewportRef.current;
      if (!viewport) return;

      const scrollable = viewport.scrollWidth - viewport.clientWidth;
      viewport.scrollLeft = ratio * scrollable;
      setProgress(scrollable > 0 ? ratio : 0);
      return;
    }

    const track = trackRef.current;
    if (!track) return;

    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const scrollable = track.offsetHeight - window.innerHeight;
    if (scrollable > 0) {
      window.scrollTo({
        top: trackTop + ratio * scrollable,
        behavior: 'auto',
      });
    }
  }, []);

  const updateMobileProgress = useCallback((event) => {
    const viewport = event.currentTarget;
    const scrollable = viewport.scrollWidth - viewport.clientWidth;
    setProgress(scrollable > 0 ? viewport.scrollLeft / scrollable : 0);
  }, []);

  useEffect(() => {
    if (!dragging) return;
    const onMove = (e) => scrubToClientX(e.clientX);
    const onUp = () => setDragging(false);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [dragging, scrubToClientX]);

  const pct = Math.round(progress * 1000) / 10;

  return (
    <section id="catalog" ref={trackRef} className="section__hero-work-track">
      <div className="section__hero-work">
        <h2 className="h1 fixed-cards">FEATURED PIECES</h2>

        <div
          ref={viewportRef}
          className="work-viewport"
          onScroll={updateMobileProgress}
        >
          <div ref={wrapperRef} className="work-block-wrapper">
            {FEATURED_PIECES.map((piece) => (
              <article
                key={piece.id}
                className="work-cluster"
                onClick={() => onSelectPiece(piece)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectPiece(piece);
                  }
                }}
              >
                <div className="work-cluster-grid">
                  <div className="work-secondary-left">
                    <img src={piece.leftImg} alt={`${piece.title} craftsmanship detail`} />
                  </div>

                  <div className="work-primary-col">
                    <div className="img-work">
                      <img src={piece.primaryImg} alt={piece.title} />
                      <span className="work-hover-pill">Inspect Piece · {piece.price}</span>
                    </div>
                    <div className="work-meta-row">
                      <h3 className="work-title">{piece.title}</h3>
                      <span className="work-tags">{piece.tags}</span>
                    </div>
                    <button
                      type="button"
                      className="work-shop-btn"
                      onClick={(event) => {
                        event.stopPropagation();
                        onSelectPiece(piece);
                      }}
                      aria-label={`Shop ${piece.title}`}
                    >
                      Shop Now
                      <span aria-hidden="true">↗</span>
                    </button>
                  </div>

                  <div className="work-secondary-right">
                    <img src={piece.rightImg} alt={`${piece.title} in architectural setting`} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div
          ref={sliderRef}
          className="slider-wrap"
          onPointerDown={(e) => {
            setDragging(true);
            scrubToClientX(e.clientX);
          }}
          role="slider"
          aria-label="Featured furniture gallery progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pct)}
          tabIndex={0}
        >
          <div className="slider-line">
            <div className="slider-fill" style={{ width: `${pct}%` }} />
            <div className="slider-diamond" style={{ left: `${pct}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}
