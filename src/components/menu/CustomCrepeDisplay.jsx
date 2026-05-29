import React from 'react';
import AnimatedSection from '../shared/AnimatedSection';

export default function CustomCrepeDisplay({ crepe }) {
  return (
    <AnimatedSection>
      <div className="mb-16">
        <div className="text-center mb-10">
          <h3 className="font-handwritten text-3xl text-primary mb-2">
            Compose ta Crêpe {crepe.type === 'sucree' ? 'Sucrée' : 'Salée'}
          </h3>
          <p className="text-accent font-semibold text-sm">(À partir de {crepe.basePrice})</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Pâte */}
          <div className="bg-card rounded-lg border border-primary/20 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center h-10 w-10 rounded-full bg-accent text-accent-foreground font-heading font-bold text-base">
                1
              </div>
              <h4 className="font-heading font-bold text-base text-primary uppercase">TA PÂTE</h4>
            </div>
            <p className="text-sm text-muted-foreground font-body leading-relaxed whitespace-pre-line">
              {crepe.dough}
            </p>
          </div>

          {/* Bases */}
          <div className="bg-card rounded-lg border border-primary/20 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center h-10 w-10 rounded-full bg-accent text-accent-foreground font-heading font-bold text-base">
                2
              </div>
              <h4 className="font-heading font-bold text-base text-primary uppercase">TA BASE</h4>
            </div>
            <ul className="space-y-1">
              {crepe.bases && crepe.bases.map((base, idx) => (
                <li key={idx} className="text-xs text-muted-foreground font-body">
                  - {base.name}{base.price ? ` +${base.price}` : ''}
                </li>
              ))}
            </ul>
          </div>

          {/* Suppléments */}
          <div className="bg-card rounded-lg border border-primary/20 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center h-10 w-10 rounded-full bg-accent text-accent-foreground font-heading font-bold text-base">
                3
              </div>
              <h4 className="font-heading font-bold text-base text-primary uppercase">SUPPLÉMENTS</h4>
            </div>
            <div className="space-y-2">
              {crepe.supplements && crepe.supplements.map((supp, idx) => (
                <div key={idx}>
                  <p className="text-xs font-heading font-bold text-accent uppercase mb-0.5">
                    {supp.category} : {supp.price}
                  </p>
                  <p className="text-xs text-muted-foreground font-body leading-relaxed">
                    {supp.items}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}