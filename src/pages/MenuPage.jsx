import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import AnimatedSection from '../components/shared/AnimatedSection';
import CustomCrepeDisplay from '../components/menu/CustomCrepeDisplay';

const BOISSONS_SUBCATEGORIES = [
  { id: 'softs', label: 'Softs' },
  { id: 'bieres', label: 'Bières' },
  { id: 'cidres', label: 'Cidres' },
  { id: 'gins', label: 'Gins' },
  { id: 'cocktails_mocktails', label: 'Cocktails & Mocktails' },
  { id: 'rhums', label: 'Rhums' },
  { id: 'whiskys', label: 'Whiskys' },
  { id: 'liqueurs_amaretto', label: 'Liqueurs & Amaretto' },
  { id: 'vins_champagnes', label: 'Vins & Champagnes' },
  { id: 'boissons_chaudes', label: 'Boissons Chaudes' },
  { id: 'thes', label: 'Thés' },
  { id: 'infusions', label: 'Infusions' },
];

const CATEGORY_META = {
  entrees: { name: 'Entrées', description: 'Pour bien commencer le repas.' },
  salees: { name: 'Crêpes Salées', description: 'Nos galettes de sarrasin, garnies avec générosité.' },
  sucrees: { name: 'Crêpes Sucrées', description: 'La douceur artisanale, pour finir en beauté.' },
  salades: { name: 'Salades', description: 'Fraiches et savoureuses pour les repas légers.' },
  glaces: { name: 'Glaces', description: 'Délices glacés pour se rafraichir.' },
  boissons: { name: 'Boissons', description: 'Pour accompagner vos crêpes avec style.' },
  suggestions: { name: 'Suggestions du Jour', description: "Nos créations éphémères selon l'inspiration du moment." },
};

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('salees');
  const [activeSubcategory, setActiveSubcategory] = useState('softs');
  const [dbItems, setDbItems] = useState([]);
  const [customCrepes, setCustomCrepes] = useState([]);

  useEffect(() => {
    base44.entities.MenuItem.list('created_date').then(data => setDbItems(data || []));
    base44.entities.CustomCrepe.list('created_date').then(data => setCustomCrepes(data || []));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <span className="text-primary text-sm font-medium tracking-widest uppercase">
              La Carte
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-background mt-4 leading-tight">
              Notre Menu
            </h1>
            <p className="mt-6 text-lg text-background/60 max-w-2xl mx-auto leading-relaxed">
              Des crêpes salées généreuses aux douceurs sucrées, chaque recette 
              est préparée avec amour et des ingrédients de qualité.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Category tabs */}
      <section className="sticky top-20 z-40 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto gap-1 py-3 no-scrollbar">
            {Object.keys(CATEGORY_META).filter(id => dbItems.some(i => i.category === id)).map((catId) => {
              const cat = CATEGORY_META[catId];
              return (
                <button
                  key={catId}
                  onClick={() => setActiveCategory(catId)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    activeCategory === catId
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Menu content */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {Object.keys(CATEGORY_META).map((catId) => {
            const meta = CATEGORY_META[catId];
            const isBoissons = catId === 'boissons';
            const isSalees = catId === 'salees';
            const isSucrees = catId === 'sucrees';
            const catItems = isBoissons
              ? dbItems.filter(i => i.category === 'boissons' && i.subcategory === activeSubcategory && i.available !== false)
              : dbItems.filter(i => i.category === catId && i.available !== false);
            return (
              <div key={catId} className={activeCategory === catId ? '' : 'hidden'}>
                <AnimatedSection>
                  <div className="text-center mb-12">
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground">{meta.name}</h2>
                    <p className="mt-3 text-muted-foreground">{meta.description}</p>
                  </div>
                </AnimatedSection>

                {/* Sous-catégories boissons */}
                {isBoissons && (
                  <div className="flex flex-wrap gap-2 justify-center mb-10">
                    {BOISSONS_SUBCATEGORIES.filter(s => dbItems.some(i => i.category === 'boissons' && i.subcategory === s.id)).map(sub => (
                      <button key={sub.id} onClick={() => setActiveSubcategory(sub.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                          activeSubcategory === sub.id
                            ? 'bg-accent text-accent-foreground'
                            : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                        }`}>
                        {sub.label}
                      </button>
                    ))}
                  </div>
                )}

                {/* Compose ta Crêpe pour salées et sucrées */}
                {(isSalees || isSucrees) && customCrepes.some(c => c.type === (isSalees ? 'salee' : 'sucree') && c.available !== false) && (
                  <div className="mb-12">
                    {customCrepes
                      .filter(c => c.type === (isSalees ? 'salee' : 'sucree') && c.available !== false)
                      .map(crepe => (
                        <CustomCrepeDisplay key={crepe.id} crepe={crepe} />
                      ))}
                  </div>
                )}

                <div className="space-y-0">
                  {catItems.map((item, i) => (
                    <AnimatedSection key={item.id || item.name} delay={i * 0.05}>
                      <div className="flex items-baseline gap-4 py-5 border-b border-border/50 group">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-heading font-semibold text-lg text-foreground group-hover:text-primary transition-colors">{item.name}</h3>
                          <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                        </div>
                        <div className="flex-shrink-0">
                          <span className="font-heading font-bold text-lg text-primary">{item.price}</span>
                        </div>
                      </div>
                    </AnimatedSection>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-primary-foreground">
              Envie de goûter ?
            </h2>
            <p className="mt-3 text-primary-foreground/70">
              Réservez votre table et venez déguster nos crêpes artisanales.
            </p>
            <a
              href="https://www.zenchef.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 px-8 py-4 bg-primary-foreground text-primary font-heading font-bold rounded-full hover:bg-primary-foreground/90 transition-all duration-300"
            >
              Réserver une table
            </a>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}