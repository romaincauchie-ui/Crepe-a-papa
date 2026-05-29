import React from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';
import AnimatedSection from '../components/shared/AnimatedSection';

export default function Reserver() {
  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <span className="text-primary text-sm font-medium tracking-widest uppercase">
              Réservation
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-background mt-4 leading-tight">
              Réserver une table
            </h1>
            <p className="mt-6 text-lg text-background/60 max-w-2xl mx-auto leading-relaxed">
              On vous garde une place au chaud. Réservez en quelques clics et 
              venez profiter d'un bon moment autour de nos crêpes.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Info bar */}
      <section className="bg-primary py-6">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8 text-primary-foreground">
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-primary-foreground/70" />
              <span>Mar–Ven 11h30–14h30 / 18h–22h</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-primary-foreground/70" />
              <span>Sam–Dim 11h30–22h</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="w-4 h-4 text-primary-foreground/70" />
              <span>Grand-Place, Mons</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Phone className="w-4 h-4 text-primary-foreground/70" />
              <span>+32 65 00 00 00</span>
            </div>
          </div>
        </div>
      </section>

      {/* Reservation widget */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
                Choisissez votre créneau
              </h2>
              <p className="mt-3 text-muted-foreground">
                Sélectionnez la date, l'heure et le nombre de convives.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="bg-card rounded-2xl border border-border p-8 lg:p-12 min-h-[500px] flex items-center justify-center">
              {/* Zenchef embed placeholder */}
              <div className="text-center space-y-6 w-full">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold text-foreground">
                    Widget de réservation Zenchef
                  </h3>
                  <p className="text-muted-foreground mt-2 text-sm max-w-md mx-auto">
                    L'outil de réservation en ligne sera intégré ici. 
                    En attendant, vous pouvez réserver directement via le lien ci-dessous.
                  </p>
                </div>
                <a
                  href="https://www.zenchef.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-8 py-4 bg-primary text-primary-foreground font-heading font-semibold rounded-full hover:bg-primary/90 transition-all duration-300 hover:scale-105"
                >
                  Réserver sur Zenchef →
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* Additional info */}
          <AnimatedSection delay={0.3}>
            <div className="mt-12 grid sm:grid-cols-3 gap-6">
              <div className="text-center p-6 rounded-xl bg-card border border-border">
                <h4 className="font-heading font-semibold text-foreground">Groupes</h4>
                <p className="text-sm text-muted-foreground mt-2">
                  Pour les groupes de +8 personnes, contactez-nous directement par téléphone.
                </p>
              </div>
              <div className="text-center p-6 rounded-xl bg-card border border-border">
                <h4 className="font-heading font-semibold text-foreground">Annulation</h4>
                <p className="text-sm text-muted-foreground mt-2">
                  Annulation gratuite jusqu'à 2h avant l'heure de réservation.
                </p>
              </div>
              <div className="text-center p-6 rounded-xl bg-card border border-border">
                <h4 className="font-heading font-semibold text-foreground">Terrasse</h4>
                <p className="text-sm text-muted-foreground mt-2">
                  Terrasse disponible aux beaux jours. Précisez-le dans votre réservation.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}