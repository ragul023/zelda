import React from 'react';
import { Monogram } from './Monogram';

export function CtaSection({ onOpenVisit }) {
  return (
    <section id="contact" className="section__cta">
      <Monogram size={34} color="#a1b8c2" />

      <p className="cta-subtitle">
        Bespoke timber &amp; upholstered furniture crafted in Tamil Nadu for
        thoughtful residential &amp; trade spaces
      </p>

      <button type="button" className="cta-text" onClick={onOpenVisit}>
        LET&apos;S CONNECT
        <span className="underline" aria-hidden="true" />
      </button>
    </section>
  );
}
