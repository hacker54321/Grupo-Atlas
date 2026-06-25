/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, MessageSquare, Phone, Layers, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navItems = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'nosotros', label: 'Nosotros' },
    { id: 'productos', label: 'Productos' },
    { id: 'presupuestador', label: 'Presupuestador' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'contacto', label: 'Contacto' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Is scrolled check
      setIsScrolled(window.scrollY > 50);

      // Scroll progress percentage calculation
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-brand-primary/80 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-black/30'
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo Branding */}
          <div 
            onClick={() => handleLinkClick('inicio')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-10 h-10 bg-amber-500 rounded-lg overflow-hidden shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform duration-300">
              <Layers className="w-5.5 h-5.5 text-white transition-transform duration-500 group-hover:rotate-12" />
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-600/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            </div>
            <div>
              <span className="font-display text-lg md:text-xl font-bold tracking-widest text-white block">
                GRUPO <span className="text-amber-500">ATLAS</span>
              </span>
              <span className="text-[9px] font-mono tracking-[0.25em] text-gray-400 block uppercase font-medium">
                Materiales de Solidez
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`relative font-sans text-sm tracking-wide font-medium transition-colors duration-300 py-1 cursor-pointer ${
                    isActive ? 'text-amber-500' : 'text-gray-300 hover:text-white'
                  }`}
                  data-cursor-text={`Ir a ${item.label}`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-500"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Call To Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:8183002900"
              className="text-gray-300 hover:text-white text-xs font-mono flex items-center gap-2 transition-colors"
              data-cursor-text="Llamar"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>81-8300-2900</span>
            </a>
            <a
              href="https://wa.me/528183002900?text=Hola,%20quisiera%20solicitar%20una%20cotizaci%C3%B3n%20de%20materiales%20con%20Grupo%20Atlas."
              target="_blank"
              rel="noreferrer"
              className="relative px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white font-sans text-xs font-semibold rounded-lg shadow-lg shadow-amber-500/10 hover:shadow-amber-500/25 transition-all duration-300 flex items-center gap-2 overflow-hidden group/btn"
              data-cursor-text="WhatsApp"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Solicitar Cotización</span>
              <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover/btn:translate-x-1" />
              <div className="absolute inset-0 bg-white/10 translate-y-[100%] group-hover/btn:translate-y-[0%] transition-transform duration-300" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-300 hover:text-white focus:outline-none cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>

        {/* Scroll Progress Bar at bottom of Nav */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/5">
          <div
            className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 transition-all duration-100"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </motion.header>

      {/* Mobile Sliding Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed top-[64px] left-0 w-full bg-brand-primary/95 backdrop-blur-2xl z-40 border-b border-white/10 lg:hidden overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              <nav className="flex flex-col gap-4">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleLinkClick(item.id)}
                      className={`text-left font-display text-lg font-medium py-1 transition-colors ${
                        isActive ? 'text-amber-500 pl-2 border-l-2 border-amber-500' : 'text-gray-300'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              <div className="h-[1px] bg-white/5 my-2" />

              <div className="flex flex-col gap-4">
                <a
                  href="tel:8183002900"
                  className="text-gray-300 hover:text-white font-mono text-sm flex items-center gap-3"
                >
                  <Phone className="w-4 h-4 text-amber-500" />
                  <span>81-8300-2900 (Oficinas Monterrey)</span>
                </a>
                <a
                  href="https://wa.me/528183002900?text=Hola,%20quisiera%20solicitar%20una%20cotizaci%C3%B3n%20de%20materiales%20con%20Grupo%20Atlas."
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-sans font-semibold rounded-lg text-center flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Cotizar en WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
