import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Ticker from '../shared/Ticker';
import AnimatedSection from '../shared/AnimatedSection';

const tickerItems = ['Artisanal', 'Fait maison', 'Produits locaux', 'Esprit familial', 'Mons', 'Depuis 2020'];

export default function ConceptSection() {
  return (
    <>
      <Ticker items={tickerItems} bgColor="bg-primary" textColor="text-primary-foreground" />

      <section className="bg-[#F5EDD8] py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left: big rotated image */}
            <AnimatedSection>
              <motion.div className="relative" whileHover={{ y: -8, rotate: -1.5 }} transition={{ duration: 0.3 }}>
                <div className="aspect-[3/4] rounded-[2rem] overflow-hidden border-4 border-primary/20 rotate-[-2deg] shadow-2xl hover:shadow-3xl transition-shadow duration-300">
                  <img src="https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/1e777be3d_DSC01349.jpg"

                  alt="Préparation artisanale"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                  
                </div>
                {/* Sticker */}
                <motion.div
                  className="absolute -bottom-6 -right-4 bg-accent text-accent-foreground rounded-full w-28 h-28 flex flex-col items-center justify-center rotate-[8deg] shadow-xl border-4 border-[#F5EDD8]"
                  animate={{ rotate: [8, 12, 8] }}
                  transition={{ duration: 3, repeat: Infinity }}>
                  
                  <span className="font-display font-black text-xs leading-tight text-center">100%<br />FAIT<br />MAISON</span>
                </motion.div>
              </motion.div>
            </AnimatedSection>

            {/* Right: text */}
            <AnimatedSection delay={0.2}>
              <p className="font-handwritten text-accent text-2xl mb-4">Notre philosophie</p>
              <h2 className="font-display font-black text-primary leading-[0.95] tracking-tight mb-8"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
                PAS DE<br />CHICHI,<br />QUE DU BON.
              </h2>
              <div className="space-y-4 text-foreground/70 font-body text-lg leading-relaxed">
                <p>
                  Chez La Crêpe à Papa, pas de cuisine moléculaire ni de dressage
                  à la pince à épiler. Juste des vraies crêpes, généreuses,
                  préparées avec des produits de la région et beaucoup d'amour.
                </p>
                <p>
                  L'idée, c'est simple : se retrouver autour d'une crêpe comme
                  on le ferait à la maison. En famille, entre amis, ou tout seul
                  avec un bon cidre.
                </p>
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                {['Farine locale', 'Œufs de ferme', 'Cidre artisanal', 'Saison'].map((tag, i) =>
                <motion.span
                  key={tag}
                  className="px-4 py-2 border-2 border-primary/30 text-primary font-display text-xs rounded-full cursor-default hidden"
                  whileHover={{ scale: 1.1, borderColor: 'hsl(var(--primary))' }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}>
                  
                    {tag}
                  </motion.span>
                )}
              </div>
              <Link to="/notre-histoire"
              className="inline-flex items-center gap-2 mt-8 font-display font-bold text-sm text-primary hover:gap-4 transition-all">
                NOTRE HISTOIRE <span>→</span>
              </Link>
            </AnimatedSection>

          </div>
        </div>
      </section>
    </>);

}