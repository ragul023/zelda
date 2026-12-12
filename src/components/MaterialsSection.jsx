import React, { useState } from 'react';
import { MATERIALS_ARCHIVE } from '../data/furnitureData';

function MaterialSpecimenCard({ item }) {
  return (
    <svg
      width="310"
      height="390"
      viewBox="0 0 310 390"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${item.name} — ${item.finish}`}
    >
      {/* Specimen card paper sheet */}
      <rect width="310" height="390" fill={item.bg} />

      {/* Folded archive creases */}
      <line x1="0" y1="130" x2="310" y2="130" stroke={item.ink} strokeOpacity="0.16" strokeWidth="1" />
      <line x1="0" y1="260" x2="310" y2="260" stroke={item.ink} strokeOpacity="0.12" strokeWidth="1" />
      <line x1="155" y1="0" x2="155" y2="390" stroke={item.ink} strokeOpacity="0.12" strokeWidth="1" />

      {/* Three binder punch holes on left margin */}
      <circle cx="24" cy="108" r="7.5" fill="#28170a" />
      <circle cx="24" cy="195" r="7.5" fill="#28170a" />
      <circle cx="24" cy="282" r="7.5" fill="#28170a" />

      {/* Botanical / Craft Diamond Crest */}
      <g transform="translate(155, 118)" stroke={item.ink} strokeWidth="1.25">
        <rect x="-14" y="-14" width="28" height="28" transform="rotate(45)" />
        <rect x="-8" y="-8" width="16" height="16" transform="rotate(45)" />
      </g>

      {/* Material Specimen Metadata */}
      <text
        x="155"
        y="186"
        textAnchor="middle"
        fill={item.ink}
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: 'italic',
          fontSize: '23px',
        }}
      >
        {item.name}
      </text>
      <text
        x="155"
        y="214"
        textAnchor="middle"
        fill={item.ink}
        fillOpacity="0.82"
        style={{
          fontFamily: "'Karla', sans-serif",
          fontSize: '12px',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}
      >
        {item.finish}
      </text>
      <text
        x="155"
        y="344"
        textAnchor="middle"
        fill={item.ink}
        fillOpacity="0.72"
        style={{
          fontFamily: "'Karla', sans-serif",
          fontSize: '11px',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}
      >
        {item.series} · {item.origin}
      </text>
    </svg>
  );
}

export function MaterialsSection({ onOpenVisit }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const activeItem = activeIndex !== null ? MATERIALS_ARCHIVE[activeIndex] : null;

  return (
    <section id="materials" className="section__awards">
      <div className="awards-header-grid">
        <h2 className="h2-display">
          MATERIALS &amp;
          <br />
          PROVENANCE
        </h2>

        <div className="awards-caption-col">
          <div className="awards-caption-line" />
          <p className="awards-caption-text">
            Ethically harvested hardwoods, stone &amp; natural textiles built to patina
          </p>
        </div>
      </div>

      <div
        className="awards-stage"
        onMouseLeave={() => setActiveIndex(null)}
      >
        <div
          className={`award-poster-float ${activeItem ? 'is-visible' : ''}`}
          aria-hidden={!activeItem}
        >
          {activeItem && <MaterialSpecimenCard item={activeItem} />}
        </div>

        <div className="award-list">
          {MATERIALS_ARCHIVE.map((item, index) => {
            const isActive = activeIndex === index;
            return (
              <div
                key={item.name}
                className={`award-row ${isActive ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => onOpenVisit?.(`Requesting material sample for ${item.name} (${item.finish}).`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenVisit?.(`Requesting material sample for ${item.name} (${item.finish}).`);
                  }
                }}
              >
                <div className="award-name-group">
                  <span className="award-org">{item.name}</span>
                  <span className="award-category">
                    {item.finish} — {item.series}
                  </span>
                </div>
                <span className="award-year">{item.origin}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
