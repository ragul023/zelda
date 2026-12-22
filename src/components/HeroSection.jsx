import React from 'react';

export function HeroSection({ onScrollDown }) {
  return (
    <section id="hero" className="section__hero">
      <div className="hero-inner">
        <h1 className="h1-hero">
          HEIRLOOM FURNITURE
          <br />
          FOR SPACES BUILT
          <br />
          TO ENDURE
        </h1>

        <p className="hero-subcopy">
          Zelda is a Tamil Nadu architectural furniture house partnering with
          discerning homeowners and interiors to shape tactile rooms that age
          with grace
        </p>

        <button
          type="button"
          className="scroll-icon"
          onClick={onScrollDown}
          aria-label="Scroll to explore collection"
        >
          <svg
            width="10"
            height="16"
            viewBox="0 0 10 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 1.5V14.5M5 1.5L2.2 4.3M5 1.5L7.8 4.3M5 14.5L2.2 11.7M5 14.5L7.8 11.7"
              stroke="currentColor"
              strokeWidth="1.15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
