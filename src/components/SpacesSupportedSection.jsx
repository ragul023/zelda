import React from 'react';
import { SPACES_FURNISHED } from '../data/furnitureData';

export function SpacesSupportedSection() {
  return (
    <section className="section__support">
      <h2 className="h2-display">
        SPACES WE&apos;VE
        <br />
        FURNISHED
      </h2>

      <div className="support-list">
        {SPACES_FURNISHED.map((client) => (
          <div key={client} className="support-item">
            {client}
          </div>
        ))}
      </div>
    </section>
  );
}
