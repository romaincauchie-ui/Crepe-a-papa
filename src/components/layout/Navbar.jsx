import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Notre Histoire', path: '/notre-histoire', num: '01' },
  { label: 'Menu', path: '/menu', num: '02' },
  { label: 'Galerie', path: '/galerie', num: '03' },
  { label: 'Contact', path: '/contact', num: '04' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  if (isHome && !scrolled) return null;

  return (
    <>
      {/* ── DESKTOP ── */}
      <nav className="hidden md:flex fixed top-4 left-6 right-6 z-50 items-center h-[64px] px-8 bg-primary shadow-xl shadow-primary/30"
        style={{
          borderRadius: '9999px',
          border: '2px solid hsl(var(--primary-foreground) / 0.2)',
          filter: 'url(#roughen)',
        }}>

        {/* Brand — logo */}
        <Link to="/" className="shrink-0 mr-10 group">
          <img
            src="https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/b049ff893_VITRINES_Plandetravail1.png"
            alt="La Crêpe à Papa"
            className="h-12 w-12 object-contain brightness-0 invert group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        {/* Separator */}
        <div className="w-px h-8 bg-primary-foreground/20 mr-8" />

        {/* Links */}
        <div className="flex items-center gap-1 flex-1">
          {navLinks.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Link key={link.path} to={link.path}
                className={`relative group px-4 py-2 rounded-full transition-all duration-200 ${
                  active ? 'bg-primary-foreground/20' : 'hover:bg-primary-foreground/10'
                }`}>
                <span className={`font-display text-[10px] tracking-[0.2em] uppercase font-bold transition-colors ${
                  active ? 'text-primary-foreground' : 'text-primary-foreground/70 group-hover:text-primary-foreground'
                }`}>
                  {link.label}
                </span>
                {!active && (
                  <span className="absolute -top-1 -right-0.5 font-handwritten text-primary-foreground/30 text-xs leading-none">
                    {link.num}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* CTAs */}
        <div className="shrink-0 flex items-center gap-2">
          <a href="https://www.takeaway.com/be-fr/menu/la-crepe-a-papa" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 bg-primary-foreground/15 text-primary-foreground font-display font-black text-[10px] tracking-[0.15em] uppercase rounded-full hover:bg-primary-foreground/25 transition-colors duration-200 border border-primary-foreground/30">
            <span>Commander</span>
          </a>
          <a href="https://www.zenchef.com" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-2.5 bg-primary-foreground text-primary font-display font-black text-[10px] tracking-[0.25em] uppercase rounded-full hover:bg-primary-foreground/90 transition-colors duration-200 shadow-md">
            <span>Réserver</span>
            <span className="font-handwritten text-base font-normal leading-none">♥</span>
          </a>
        </div>
      </nav>

      {/* ── MOBILE ── */}
      <nav className="md:hidden fixed top-0 left-0 right-0 z-50">
        <div className="flex items-center justify-between px-6 h-[56px] bg-primary shadow-lg shadow-primary/30 mx-4 mt-3"
          style={{
            borderRadius: '9999px',
            border: '2px solid hsl(var(--primary-foreground) / 0.2)',
            filter: 'url(#roughen)',
          }}>
          <Link to="/" className="group">
            <img
              src="https://media.base44.com/images/public/69fc7c0f5bbb93ceb626b9f8/b049ff893_VITRINES_Plandetravail1.png"
              alt="La Crêpe à Papa"
              className="h-10 w-10 object-contain brightness-0 invert"
            />
          </Link>

          <button onClick={() => setMobileOpen(!mobileOpen)}
            className="relative w-8 h-8 flex flex-col justify-center items-end gap-[5px]">
            <motion.span animate={mobileOpen ? { width: 32, rotate: 45, y: 10 } : { width: 32, rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
              className="block h-[2px] bg-primary-foreground origin-center" style={{ width: 32 }} />
            <motion.span animate={mobileOpen ? { opacity: 0, x: 10 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="block h-[2px] bg-primary-foreground" style={{ width: 20 }} />
            <motion.span animate={mobileOpen ? { width: 32, rotate: -45, y: -10 } : { width: 32, rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
              className="block h-[2px] bg-primary-foreground origin-center" style={{ width: 32 }} />
          </button>
        </div>

        {/* Full-screen overlay */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-40 bg-primary flex flex-col pt-[60px]">

              {/* Big menu items */}
              <div className="flex-1 flex flex-col justify-center px-10 py-8">
                {navLinks.map((link, i) => (
                  <motion.div key={link.path}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.07, duration: 0.35 }}>
                    <Link to={link.path}
                      className="flex items-baseline gap-4 py-4 border-b border-primary-foreground/20 group">
                      <span className="font-handwritten text-primary-foreground/40 text-lg w-8">{link.num}</span>
                      <span className="font-display font-black text-primary-foreground text-4xl tracking-tight group-hover:translate-x-2 transition-transform duration-200 leading-none">
                        {link.label.toUpperCase()}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Bottom CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="px-10 pb-12 flex flex-col gap-3">
                <a href="https://www.takeaway.com/be-fr/menu/la-crepe-a-papa" target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-4 bg-primary-foreground/10 text-primary-foreground font-display font-black text-sm tracking-widest rounded-full border border-primary-foreground/30">
                  COMMANDER EN LIGNE
                </a>
                <a href="https://www.zenchef.com" target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-4 bg-[#F5EDD8] text-primary font-display font-black text-sm tracking-widest rounded-full">
                  RÉSERVER UNE TABLE ♥
                </a>
                <p className="font-handwritten text-primary-foreground/50 text-lg text-center">Mons · Depuis 2020</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}