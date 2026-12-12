import React from 'react';
import { NAV_LINKS } from '../data/furnitureData';

export function FooterReveal({ onNavigate, onOpenVisit }) {
  // 20 interlocking diamond pairs across 1440px -> 72px width each
  const diamondCols = Array.from({ length: 24 }, (_, i) => i);

  return (
    <footer className="footer">
      <div className="footer-content">
        {/* <div className="footer-top">
          <div className="footer-contact-col">
            <span className="footer-eyebrow">SHOWROOM</span>
            <a href="mailto:hello@marlowatelier.com" className="footer-email">
              hello@marlowatelier.com
            </a>
            <button
              type="button"
              className="footer-book-btn"
              onClick={onOpenVisit}
            >
              <span className="diamond" aria-hidden="true" />
              <span>Book a visit</span>
            </button>
          </div>

          <nav className="footer-nav-col" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <button
                key={link.target}
                type="button"
                className="footer-nav-link"
                onClick={() => onNavigate(link.target)}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="footer-social-col">
            <a
              href="#catalog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('catalog');
              }}
              className="footer-social-btn"
              aria-label="Marlow Atelier Lookbook"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
              </svg>
            </a>

            <a
              href="#atelier"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('atelier');
              }}
              className="footer-social-btn"
              aria-label="Marlow Atelier Instagram"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div> */}

        <div className="footer-bottom-brand">
          <div className="footer-logotype">MARLOW ATELIER</div>

          <div className="footer-legal-row">
            <div className="footer-legal-links">
              <button type="button" onClick={onOpenVisit}>
                Terms &amp; Conditions
              </button>
              <button type="button" onClick={onOpenVisit}>
                Timber Care Guide
              </button>
            </div>
            <span>&copy;Marlow Atelier 2026</span>
          </div>
        </div>
      </div>

      {/* Interlocking 2-row Butter Yellow Harlequin Diamond Band */}
      <div className="diamond-footer" aria-hidden="true">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {diamondCols.map((col) => {
            const x = col * 64;
            return (
              <g key={col} fill="#F0E5AE">
                {/* Top diamond row */}
                <polygon points={`${x + 32},0 ${x + 64},32 ${x + 32},64 ${x},32`} />
                {/* Bottom offset interlocking diamond row */}
                <polygon points={`${x + 64},32 ${x + 96},64 ${x + 64},96 ${x + 32},64`} />
                {/* Bottom-most row peeking at edge */}
                <polygon points={`${x + 32},64 ${x + 64},96 ${x + 32},128 ${x},96`} />
              </g>
            );
          })}
        </svg>
      </div>
    </footer>
  );
}
