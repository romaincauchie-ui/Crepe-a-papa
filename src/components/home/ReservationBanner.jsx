import React from 'react';
import AnimatedSection from '../shared/AnimatedSection';

export default function ReservationBanner() {
  return (
    <section className="bg-primary py-20 lg:py-28 overflow-hidden relative" style={{ filter: 'url(#roughen)' }}>
      {/* Big bg text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span className="font-display font-black text-white/5 whitespace-nowrap select-none"
          style={{ fontSize: 'clamp(6rem, 20vw, 18rem)' }}>
          RÉSERVER
        </span>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <AnimatedSection>
          <p className="font-handwritten text-primary-foreground/70 text-2xl mb-4">On garde votre place</p>
          <h2 className="font-display font-black text-primary-foreground leading-[0.9] mb-6"
            style={{ fontSize: 'clamp(3rem, 9vw, 8rem)' }}>
            UNE TITE<br />CRÊPE ?
          </h2>
          <p className="font-body text-primary-foreground/70 text-lg mb-10 max-w-md mx-auto">
            Réservez en deux clics et venez partager un bon moment autour de nos crêpes.
          </p>
          <a href="https://www.zenchef.com" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 bg-primary-foreground text-primary font-display font-black text-sm rounded-full hover:scale-105 transition-transform shadow-2xl">
            RÉSERVER MA TABLE →
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}