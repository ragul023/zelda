import React, { useState } from 'react';

export function PieceModal({ piece, onClose, onInquire }) {
  const [selectedSwatch, setSelectedSwatch] = useState(0);
  if (!piece) return null;

  const activeSwatch = piece.swatches[selectedSwatch] || piece.swatches[0];

  return (
    <div
      className="atelier-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={piece.title}
    >
      <div className="atelier-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-bar">
          <span className="modal-eyebrow">Marlow Atelier · Specification Sheet</span>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close specification sheet"
          >
            &times;
          </button>
        </div>

        <div className="piece-modal-body">
          <div className="piece-modal-img-wrap">
            <img src={piece.primaryImg} alt={piece.title} />
          </div>

          <div>
            <h3 className="piece-modal-title">{piece.title}</h3>
            <div className="piece-modal-price">
              {piece.price} &middot; {piece.leadTime}
            </div>
            <p className="piece-modal-desc">{piece.description}</p>

            <div className="piece-specs-grid">
              <div>
                <div className="spec-label">Dimensions</div>
                <div className="spec-val">{piece.dimensions}</div>
              </div>
              <div>
                <div className="spec-label">Craftsmanship</div>
                <div className="spec-val">{piece.origin}</div>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <div className="spec-label">Materials</div>
                <div className="spec-val">{piece.materials}</div>
              </div>
            </div>

            <div style={{ marginBottom: 8 }} className="spec-label">
              Finish: {activeSwatch.name}
            </div>
            <div className="swatch-row">
              {piece.swatches.map((swatch, idx) => (
                <button
                  key={swatch.name}
                  type="button"
                  className={`swatch-btn ${idx === selectedSwatch ? 'is-selected' : ''}`}
                  style={{ backgroundColor: swatch.hex }}
                  onClick={() => setSelectedSwatch(idx)}
                  aria-label={swatch.name}
                  title={swatch.name}
                />
              ))}
            </div>

            <button
              type="button"
              className="modal-primary-btn"
              onClick={() => onInquire(piece, activeSwatch)}
            >
              Request Commission &amp; Swatches
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
