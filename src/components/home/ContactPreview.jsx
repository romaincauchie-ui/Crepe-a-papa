import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';
import AnimatedSection from '../shared/AnimatedSection';

export default function ContactPreview() {
  return (
    <section className="bg-primary py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          <AnimatedSection>
            <p className="font-handwritten text-2xl mb-3 text-[hsl(var(--background))]">Venez nous voir</p>
            <h2 className="font-display font-black text-primary-foreground leading-[0.9] mb-10"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}>
              ON EST<br />À MONS !
            </h2>

            <div className="space-y-6">
              {[
              { icon: MapPin, label: 'Où ?', value: '5 Rue d\'Havré, 7000 Mons' },
              { icon: Phone, label: 'On répond ?', value: '065 72 83 68' },
              { icon: Clock, label: 'Ouvert ?', value: 'Mar–Jeu 12h–21h30 · Ven–Sam 12h–22h30 · Dim 12h–21h30 · Fermé lundi' }].
              map(({ icon: Icon, label, value }) =>
              <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-xs text-primary-foreground/50 tracking-widest mb-1">{label.toUpperCase()}</p>
                    <p className="font-body text-primary-foreground/80">{value}</p>
                  </div>
                </div>
              )}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="aspect-video rounded-[1.5rem] overflow-hidden border-4 border-primary-foreground/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5085.0!2d3.9512!3d50.4542!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c25b5e2a7c0001%3A0x0!2sMons%2C%20Belgium!5e0!3m2!1sfr!2sbe!4v1"
                width="100%" height="100%"
                style={{ border: 0, filter: 'sepia(0.3) saturate(0.8)' }}
                allowFullScreen loading="lazy"
                title="La Crêpe à Papa" />
              
            </div>
          </AnimatedSection>

        </div>
      </div>
    </section>);

}