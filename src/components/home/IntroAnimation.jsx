import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function IntroAnimation({ onComplete }) {
  const [phase, setPhase] = useState('show'); // 'show' | 'open' | 'done'

  useEffect(() => {
    // Show logo for 1.4s, then open the doors
    const t1 = setTimeout(() => setPhase('open'), 1400);
    // Mark as done after doors fully open (1.4 + 900ms animation)
    const t2 = setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (phase === 'done') return null;

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <div className="fixed inset-0 z-[9999] flex overflow-hidden pointer-events-none">
          {/* Left door panel */}
          <motion.div
            className="relative w-1/2 h-full flex items-center justify-end overflow-hidden"
            style={{ backgroundColor: '#b76f28', originX: 0 }}
            animate={phase === 'open' ? { x: '-100%' } : { x: 0 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* Wood grain texture lines */}
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute top-0 bottom-0 opacity-10"
                style={{
                  left: `${10 + i * 14}%`,
                  width: '2px',
                  backgroundColor: '#fff',
                }}
              />
            ))}
            {/* Door handle */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-12 rounded-full bg-[#F5EDD8] shadow-lg" />
            {/* Decorative panel border */}
            <div className="absolute inset-4 border border-white/10 rounded-sm" />
            <div className="absolute inset-8 border border-white/5 rounded-sm" />
          </motion.div>

          {/* Right door panel */}
          <motion.div
            className="relative w-1/2 h-full flex items-center justify-start overflow-hidden"
            style={{ backgroundColor: '#b76f28', originX: 1 }}
            animate={phase === 'open' ? { x: '100%' } : { x: 0 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* Wood grain texture lines */}
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute top-0 bottom-0 opacity-10"
                style={{
                  left: `${10 + i * 14}%`,
                  width: '2px',
                  backgroundColor: '#fff',
                }}
              />
            ))}
            {/* Door handle */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 w-3 h-12 rounded-full bg-[#F5EDD8] shadow-lg" />
            {/* Decorative panel border */}
            <div className="absolute inset-4 border border-white/10 rounded-sm" />
            <div className="absolute inset-8 border border-white/5 rounded-sm" />
          </motion.div>

          {/* Center content — logo + crêpe — sits above both panels */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
            animate={phase === 'open' ? { opacity: 0, scale: 0.85 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: 'easeIn' }}
          >
            {/* Spinning crêpe */}
            <motion.div
              className="text-7xl mb-6 select-none"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              🥞
            </motion.div>

            {/* Logo text */}
            <div className="text-center">
              <p
                className="text-[#F5EDD8]/60 text-sm tracking-[0.3em] uppercase mb-2"
                style={{ fontFamily: 'Caveat, cursive' }}
              >
                Bienvenue chez
              </p>
              <h1
                className="font-black leading-none tracking-tight text-[#F5EDD8]"
                style={{
                  fontFamily: 'Unbounded, sans-serif',
                  fontSize: 'clamp(2rem, 8vw, 5rem)',
                }}
              >
                LA CRÊPE<br />À PAPA
              </h1>
              <div className="mt-4 flex items-center justify-center gap-3">
                <div className="h-px w-12 bg-[#F5EDD8]/30" />
                <span
                  className="text-[#F5EDD8]/50 text-sm italic"
                  style={{ fontFamily: 'Bitter, serif' }}
                >
                  Crêperie artisanale · Mons
                </span>
                <div className="h-px w-12 bg-[#F5EDD8]/30" />
              </div>
            </div>

            {/* Pulsing "entrer" hint */}
            <motion.p
              className="mt-10 text-[#F5EDD8]/30 text-xs tracking-widest uppercase"
              style={{ fontFamily: 'Bitter, serif' }}
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            >
              ouverture…
            </motion.p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}