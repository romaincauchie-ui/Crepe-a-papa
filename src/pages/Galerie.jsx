import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import AnimatedSection from '../components/shared/AnimatedSection';

const galleryImages = [
  { src: 'https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/c1f4181a4_generated_2b972358.png', alt: 'Ambiance du restaurant', span: 'col-span-2 row-span-2' },
  { src: 'https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/54dcec603_generated_6f98cac1.png', alt: 'Galette complète', span: 'col-span-1 row-span-1' },
  { src: 'https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/afc45114a_generated_d2bf9a70.png', alt: 'Crêpe fraise chantilly', span: 'col-span-1 row-span-1' },
  { src: 'https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/c27af264b_generated_af8ba433.png', alt: 'Crêpe chèvre miel', span: 'col-span-1 row-span-1' },
  { src: 'https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/f015aefe3_generated_2fe54af7.png', alt: 'Crêpe caramel beurre salé', span: 'col-span-1 row-span-1' },
  { src: 'https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/b6c2b4e05_generated_8d129de7.png', alt: 'Intérieur du restaurant', span: 'col-span-1 row-span-2' },
  { src: 'https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/a07d52109_generated_24e93ece.png', alt: 'Préparation artisanale', span: 'col-span-1 row-span-1' },
  { src: 'https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/71e616a26_generated_d899c167.png', alt: 'Moments en famille', span: 'col-span-1 row-span-1' },
  { src: 'https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/7959db4a7_generated_320becd8.png', alt: 'Notre crêperie de l\'extérieur', span: 'col-span-1 row-span-1' },
  { src: 'https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/5822989b9_generated_8b236c36.png', alt: 'Pile de crêpes', span: 'col-span-1 row-span-1' },
  { src: 'https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/2e8f9e2ee_generated_3456180d.png', alt: 'Notre équipe', span: 'col-span-2 row-span-1' },
  { src: 'https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/47fd78725_generated_f39eb707.png', alt: 'Cidre artisanal', span: 'col-span-1 row-span-1' },
];

const SPANS = ['col-span-2 row-span-2', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-2', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-2 row-span-1', 'col-span-1 row-span-1'];

export default function Galerie() {
  const [lightbox, setLightbox] = useState(null);
  const [dbPhotos, setDbPhotos] = useState([]);

  useEffect(() => {
    base44.entities.GalleryPhoto.list('order').then(data => {
      if (data && data.length > 0) setDbPhotos(data);
    });
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <span className="text-primary text-sm font-medium tracking-widest uppercase">
              En Images
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-background mt-4 leading-tight">
              Notre Galerie
            </h1>
            <p className="mt-6 text-lg text-background/60 max-w-2xl mx-auto leading-relaxed">
              L'ambiance, les plats, les sourires — découvrez La Crêpe à Papa 
              en images.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Masonry grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[160px] md:auto-rows-[200px]">
            {(dbPhotos.length > 0
              ? dbPhotos.map((p, i) => ({ src: p.url, alt: p.alt, span: SPANS[i % SPANS.length] }))
              : galleryImages
            ).map((img, i) => (
              <AnimatedSection key={i} delay={i * 0.05} className={img.span}>
                <div
                  className="w-full h-full rounded-xl overflow-hidden cursor-pointer group"
                  onClick={() => setLightbox(img)}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-w-full max-h-[85vh] rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="absolute bottom-8 text-white/60 text-sm">{lightbox.alt}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}