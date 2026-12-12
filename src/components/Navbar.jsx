import React, { useEffect, useState } from 'react';
import { Monogram } from './Monogram';
import { NAV_LINKS } from '../data/furnitureData';

export function Navbar({ onNavigate, onOpenVisit }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 110);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (target) => {
    setMenuOpen(false);
    onNavigate(target);
  };

  return (
    <>
      {/* Top Static Header on Hero (Desktop / PC) */}
      <header className={`navigation ${scrolled ? 'is-hidden' : ''}`}>
        <button
          type="button"
          className="nav-logo-link"
          onClick={() => handleLinkClick('hero')}
          aria-label="Marlow Atelier Home"
        >
          <Monogram size={34} color="#a1b8c2" />
        </button>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <button
              key={link.target}
              type="button"
              onClick={() => handleLinkClick(link.target)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <button type="button" className="btn-main" onClick={onOpenVisit}>
          <span className="diamond" aria-hidden="true" />
          <span>Book a visit</span>
        </button>
      </header>

      {/* Backdrop for expanded mobile drawer */}
      <div
        className={`navbar-backdrop ${menuOpen ? 'is-open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />

      {/* Scrolled Floating Architectural Cream Bar */}
      <div className={`navbar-fixed ${scrolled ? 'is-visible' : ''}`}>
        <div className="navbar-card">
          <div className="navbar-top-row">
            <button
              type="button"
              className="navbar-logo-cell"
              onClick={() => handleLinkClick('hero')}
              aria-label="Scroll to top"
            >
              <Monogram size={24} color="#28170a" />
            </button>

            {/* Desktop/PC inline menu links — always visible, never hidden */}
            <nav className="navbar-desktop-links" aria-label="Floating navigation">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.target}
                  type="button"
                  className="navbar-desktop-link"
                  onClick={() => handleLinkClick(link.target)}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <button
              type="button"
              className="navbar-desktop-cta"
              onClick={onOpenVisit}
            >
              Book a visit
            </button>

            {/* Mobile toggle */}
            <div className="navbar-bar-cell">
              <button
                type="button"
                className="navbar-toggle-btn"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              >
                <span className={`navbar-toggle-glyph ${menuOpen ? 'is-open' : ''}`}>
                  <span />
                  <span />
                </span>
              </button>
            </div>
          </div>

          {menuOpen && (
            <div className="navbar-drawer-body">
              <div className="navbar-dots-col" aria-hidden="true">
                {NAV_LINKS.map((item, idx) => (
                  <span
                    key={item.target}
                    className={`navbar-dot ${idx === 0 ? 'is-active' : ''}`}
                  />
                ))}
              </div>
              <nav className="navbar-drawer-links" aria-label="Mobile menu">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.target}
                    type="button"
                    className="navbar-drawer-link"
                    onClick={() => handleLinkClick(link.target)}
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </div>
          )}
        </div>

        {menuOpen && (
          <button
            type="button"
            className="cta-menu"
            onClick={() => {
              setMenuOpen(false);
              onOpenVisit();
            }}
          >
            <span className="cta-menu-dot-cell" aria-hidden="true">
              <span className="navbar-dot" />
            </span>
            <span className="cta-menu-text-cell">Book a visit</span>
          </button>
        )}
      </div>
    </>
  );
}
