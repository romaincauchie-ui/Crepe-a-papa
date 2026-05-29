import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AnimatedSection from '../shared/AnimatedSection';
import { base44 } from '@/api/base44Client';

export default function MenuPreviewSection() {
  const [hovered, setHovered] = useState(null);
  const [stars, setStars] = useState([]);

  useEffect(() => {
    base44.entities.MenuStar.list('order').then((data) => setStars(data || []));
  }, []);

  return (
    <section className="bg-primary py-20 lg:py-28 overflow-hidden" style={{ filter: 'url(#roughen)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Header */}
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="font-handwritten text-2xl mb-2 text-[hsl(var(--background))]">À ne pas manquer</p>
              <h2 className="font-display font-black text-primary-foreground leading-[0.9] tracking-tight"
              style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}>
                LES<br />STARS !
              </h2>
            </div>
            <Link to="/menu"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary-foreground text-primary font-display font-bold text-sm rounded-full hover:scale-105 transition-transform self-start md:self-end">
              VOIR LE MENU COMPLET →
            </Link>
          </div>
        </AnimatedSection>

        {/* Cards polaroid style */}
        <div className="flex gap-8 overflow-x-auto pb-8 md:grid md:grid-cols-4 md:overflow-visible -mx-6 px-6 md:mx-0 md:px-0">
          {stars.map((item, i) => {
            const rotations = [-2, 1.5, -1, 2.5];
            return (
              <AnimatedSection key={item.name} delay={i * 0.1} className="shrink-0 w-64 md:w-auto">
                <div
                  className="bg-white p-3 pb-12 shadow-xl cursor-pointer transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl"
                  style={{ transform: `rotate(${rotations[i]}deg)` }}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}>
                  
                  <div className="aspect-square overflow-hidden bg-secondary">
                    <img src={item.image} alt={item.name}
                    className={`w-full h-full object-cover transition-transform duration-700 ${hovered === i ? 'scale-110' : 'scale-100'}`} />
                  </div>
                  <div className="pt-4 px-1 text-center">
                    <h3 className="font-handwritten text-foreground text-xl leading-tight">{item.name}</h3>
                    <p className="font-body text-xs text-foreground/50 mt-1">{item.desc}</p>
                    <span className="font-display font-black text-primary text-base mt-2 block">{item.price}</span>
                  </div>
                </div>
              </AnimatedSection>);

          })}
        </div>

      </div>
    </section>);

}