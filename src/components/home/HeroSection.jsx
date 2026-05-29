import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#F5EDD8]">
      {/* Floral texture pattern */}
      <div className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='256' height='256' viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='256' height='256' fill='%23b76f28' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: '256px 256px',
        }}
      />
      <div className="absolute inset-0 opacity-20"
       style={{
         backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cg opacity='0.7'%3E%3Cellipse cx='60' cy='60' rx='45' ry='38' fill='%23e8c59d'/%3E%3Cpath d='M 25 50 Q 60 30 95 55' stroke='%23d4a574' stroke-width='1.5' fill='none' opacity='0.6'/%3E%3Cpath d='M 20 65 Q 60 50 100 70' stroke='%23d4a574' stroke-width='1.2' fill='none' opacity='0.5'/%3E%3Cpath d='M 25 80 Q 60 70 95 85' stroke='%23d4a574' stroke-width='1' fill='none' opacity='0.4'/%3E%3Cellipse cx='40' cy='55' rx='8' ry='6' fill='%23c4905f' opacity='0.4'/%3E%3Cellipse cx='75' cy='65' rx='7' ry='5' fill='%23c4905f' opacity='0.3'/%3E%3C/g%3E%3C/svg%3E")`,
         backgroundSize: '100px 100px',
       }}
      />

      {/* Giant hero text */}
      <div className="relative z-10 text-center px-4 w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Handwritten label */}
          <p className="font-handwritten text-2xl text-accent mb-2 rotate-[-1deg]">depuis 2020 à Mons</p>

          {/* Logo rond */}
          <img
            src="https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/b049ff893_VITRINES_Plandetravail1.png"
            alt="La Crêpe à Papa"
            className="mx-auto"
            style={{ width: 'clamp(280px, 50vw, 600px)' }}
          />

          {/* Subline */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="h-px w-16 bg-primary/30" />
            <p className="font-body text-base md:text-lg text-foreground/60 italic">
              Crêperie artisanale & chaleureuse
            </p>
            <div className="h-px w-16 bg-primary/30" />
          </div>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="https://www.zenchef.com" target="_blank" rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-display font-bold text-sm rounded-full hover:scale-105 transition-transform">
            <span>RÉSERVER UNE TABLE</span>
            <span className="text-xl">→</span>
          </a>
          <Link to="/menu"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-primary text-primary font-display font-bold text-sm rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
            VOIR LA CARTE
          </Link>
        </motion.div>
      </div>

      {/* Scroll arrow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-handwritten text-sm text-foreground/40">défiler</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary/40">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}