import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../shared/AnimatedSection';

export default function JoinTeamTeaser() {
  return (
    <section className="bg-[#F5EDD8] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <AnimatedSection delay={0.1}>
            <p className="font-handwritten text-accent text-2xl mb-3">On recrute !</p>
            <h2 className="font-display font-black text-primary leading-[0.9] mb-6"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)' }}>
              T'AS LA<br />CRÊPE<br />DANS<br />LE SANG ?
            </h2>
            <p className="font-body text-foreground/60 text-lg leading-relaxed mb-8 max-w-md">
              Si tu aimes les gens, le travail bien fait et les crêpes encore plus,
              on veut te rencontrer. L'ambiance est bonne, les crêpes aussi.
            </p>
            <Link to="/contact#rejoindre"
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-display font-bold text-sm rounded-full hover:scale-105 transition-transform">
              POSTULER →
            </Link>
          </AnimatedSection>

          <AnimatedSection>
            <motion.div className="relative" whileHover={{ y: -8, rotate: 2 }} transition={{ duration: 0.3 }}>
              <div className="aspect-[9/16] rounded-[2rem] overflow-hidden rotate-[1.5deg] shadow-2xl hover:shadow-3xl transition-shadow duration-300">
                <video
                  src="https://media.base44.com/videos/public/69fc7c0f5bbb93ceb626b9f8/b247b55a5_ssstikio_lacrepeapapabe_1780049182474.mp4"
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              </div>
              {/* Label sticker */}
              <motion.div 
                className="absolute -top-4 -left-4 bg-[#F5EDD8] border-2 border-primary rounded-full px-4 py-2 rotate-[-4deg] shadow-lg"
                animate={{ rotate: [-4, 0, -4] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <span className="font-handwritten text-primary text-lg">l'équipe ♥</span>
              </motion.div>
            </motion.div>
          </AnimatedSection>

        </div>
      </div>
    </section>
  );
}