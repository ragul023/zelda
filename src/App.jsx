import React, { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroCollageSection } from './components/IntroCollageSection';
import { ManifestoSection } from './components/ManifestoSection';
import { ScopeSection } from './components/ScopeSection';
import { ResultSection } from './components/ResultSection';
import { FeaturedWorkSection } from './components/FeaturedWorkSection';
import { SpacesSupportedSection } from './components/SpacesSupportedSection';
import { MaterialsSection } from './components/MaterialsSection';
import { CtaSection } from './components/CtaSection';
import { FooterReveal } from './components/FooterReveal';
import { PieceModal } from './components/PieceModal';
import { VisitModal } from './components/VisitModal';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [visitState, setVisitState] = useState({ open: false, note: '', key: 0 });

  const handleNavigate = useCallback((targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const openVisitModal = useCallback((note = '') => {
    setVisitState((prev) => ({
      open: true,
      note,
      key: prev.key + 1,
    }));
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  return (
    <>
      <Preloader onComplete={handlePreloaderComplete} />

      <Navbar
        onNavigate={handleNavigate}
        onOpenVisit={() => openVisitModal('')}
      />

      <main className="page-wrapper">
        <HeroSection onScrollDown={() => handleNavigate('atelier')} />
        <IntroCollageSection />
        <ManifestoSection />
        <ScopeSection />
        <ResultSection />
        <FeaturedWorkSection onSelectPiece={(piece) => setSelectedPiece(piece)} />
        <SpacesSupportedSection />
        <MaterialsSection onOpenVisit={(note) => openVisitModal(note)} />
        <CtaSection onOpenVisit={() => openVisitModal('')} />
      </main>

      {/* Transparent 100vh spacer allowing fixed curtain footer reveal */}
      <div className="spacer" aria-hidden="true" />

      <FooterReveal
        onNavigate={handleNavigate}
        onOpenVisit={() => openVisitModal('')}
      />

      <PieceModal
        key={selectedPiece?.id || 'none'}
        piece={selectedPiece}
        onClose={() => setSelectedPiece(null)}
        onInquire={(piece, swatch) => {
          setSelectedPiece(null);
          openVisitModal(`Interested in ${piece.title} (${swatch.name}, ${piece.price}).`);
        }}
      />

      <VisitModal
        key={visitState.key}
        isOpen={visitState.open}
        initialNote={visitState.note}
        onClose={() => setVisitState((prev) => ({ ...prev, open: false }))}
      />
    </>
  );
}

export default App;
