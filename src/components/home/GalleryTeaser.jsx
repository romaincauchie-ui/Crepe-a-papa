import React from 'react';
import { Link } from 'react-router-dom';
import AnimatedSection from '../shared/AnimatedSection';
import Ticker from '../shared/Ticker';

const photos = [
{ src: 'https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/f7d72f4df_DSC02658.jpg', rotate: '-2deg', label: 'les crêpes ♥' },
{ src: 'https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/2aa55d443_670350027_122169888158635179_3478731369719865723_n-2.jpg', rotate: '1.5deg', label: 'chez nous' },
{ src: 'https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/e4b21a298_DSC02834.jpg', rotate: '-1deg', label: 'fait maison' },
{ src: 'https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/2bb25082e_IMG_2360.jpg', rotate: '2.5deg', label: "ambiance cozy" },
{ src: 'https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/b91564781_DSC03835.jpg', rotate: '-1.5deg', label: 'avec amour' }];


export default function GalleryTeaser() {
  return (
    <section className="bg-[#F5EDD8] py-20 overflow-hidden">
      <Ticker
        items={['En images', 'La Crêpe à Papa', 'Mons', 'Ambiance', 'Crêpes', 'Équipe']}
        bgColor="bg-accent"
        textColor="text-accent-foreground"
        separator="·"
        rotate={1.5} />
      

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16">
        <AnimatedSection>
          <h2 className="font-display font-black text-primary text-center leading-[0.9] mb-12"
          style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}>
            DANS<br />L'AMBIANCE
          </h2>
        </AnimatedSection>

        {/* Polaroid-style photo strip */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-4">
          {photos.map((photo, i) =>
          <AnimatedSection key={i} delay={i * 0.08}>
              <div
              className="bg-white p-3 pb-10 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
              style={{ transform: `rotate(${photo.rotate})`, width: 'clamp(140px, 20vw, 220px)' }}>
              
                <div className="aspect-square overflow-hidden bg-secondary">
                  <img src={photo.src} alt="" className="w-full h-full object-cover" />
                </div>
                <p className="font-handwritten text-foreground/40 text-center mt-2 text-sm">{photo.label}</p>
              </div>
            </AnimatedSection>
          )}
        </div>

        <AnimatedSection delay={0.4}>
          <div className="text-center mt-14">
            <Link to="/galerie"
            className="inline-flex items-center gap-3 px-8 py-4 border-2 border-primary text-primary font-display font-bold text-sm rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
              VOIR TOUTE LA GALERIE →
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>);

}