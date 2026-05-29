import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="flex flex-col items-center text-center mb-12">
          <h3 className="font-display font-black text-3xl md:text-5xl text-background/90 mb-4 leading-tight">
            LA CRÊPE<br />À PAPA
          </h3>
          <p className="font-handwritten text-accent text-xl mb-3">Mons, Belgique</p>
          <p className="font-body text-background/60 text-sm mb-1">5 Rue d'Havré, 7000 Mons</p>
          <p className="font-body text-background/60 text-sm mb-6">065 72 83 68 · apapacrepe@gmail.com</p>
          <div className="flex gap-3">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-accent transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-accent transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap justify-center md:justify-start gap-6">
            {[
              { label: 'Notre Histoire', path: '/notre-histoire' },
              { label: 'Menu', path: '/menu' },
              { label: 'Galerie', path: '/galerie' },
              { label: 'Contact', path: '/contact' },
            ].map(l => (
              <Link key={l.path} to={l.path}
                className="font-display text-xs tracking-widest text-background/40 hover:text-background/80 uppercase transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
          <p className="font-body text-sm text-background/30">
            © {new Date().getFullYear()} La Crêpe à Papa
          </p>
        </div>
      </div>
    </footer>
  );
}