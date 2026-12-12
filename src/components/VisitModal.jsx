import React, { useState } from 'react';

export function VisitModal({ isOpen, initialNote = '', onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [visitType, setVisitType] = useState('Private Showroom Appointment');
  const [notes, setNotes] = useState(initialNote);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="atelier-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Book a showroom visit"
    >
      <div
        className="atelier-modal atelier-modal-narrow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header-bar">
          <span className="modal-eyebrow">Portland Showroom &amp; Trade Desk</span>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>

        {submitted ? (
          <div className="visit-form">
            <h3 className="visit-form-title">We&apos;ve received your note.</h3>
            <p className="piece-modal-desc" style={{ marginBottom: 8 }}>
              Thank you, {name || 'guest'}. Our atelier specialist will reply to{' '}
              <strong>{email || 'your email'}</strong> within one business day
              with showroom times and complimentary timber &amp; textile samples.
            </p>
            <button type="button" className="modal-primary-btn" onClick={onClose}>
              Return to Showroom
            </button>
          </div>
        ) : (
          <form className="visit-form" onSubmit={handleSubmit}>
            <h3 className="visit-form-title">Start a conversation</h3>

            <div className="visit-field">
              <label htmlFor="visit-name">Full Name</label>
              <input
                id="visit-name"
                type="text"
                required
                placeholder="Clara Jensen"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="visit-field">
              <label htmlFor="visit-email">Email Address</label>
              <input
                id="visit-email"
                type="email"
                required
                placeholder="clara@studio.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="visit-field">
              <label htmlFor="visit-type">Inquiry Type</label>
              <select
                id="visit-type"
                value={visitType}
                onChange={(e) => setVisitType(e.target.value)}
              >
                <option>Private Showroom Appointment</option>
                <option>Custom Timber Commission</option>
                <option>Complimentary Swatch Box</option>
                <option>Architectural &amp; Trade Program</option>
              </select>
            </div>

            <div className="visit-field">
              <label htmlFor="visit-notes">Pieces or Dimensions of Interest</label>
              <textarea
                id="visit-notes"
                rows={3}
                placeholder="Share your room dimensions, preferred timber, or desired timeline..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button type="submit" className="modal-primary-btn">
              Confirm Showroom Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
