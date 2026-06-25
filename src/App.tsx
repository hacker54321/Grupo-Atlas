/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronRight,
  ArrowRight,
  Sparkles,
  MessageSquare,
  Volume2,
  VolumeX,
  Layers,
  Cpu,
  Truck,
  Leaf,
  ShieldCheck,
  Building2,
  ChevronLeft,
  Quote,
  Star,
  CheckCircle2,
  Compass,
  FileCheck
} from 'lucide-react';

// Data and components
import { STATS, CORE_VALUES, PROJECTS, BRANDS, TESTIMONIALS } from './data';
import { Project } from './types';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import ProductCatalog from './components/ProductCatalog';
import MaterialEstimator from './components/MaterialEstimator';
import HistoryTimeline from './components/HistoryTimeline';
import ContactForm from './components/ContactForm';

export default function App() {
  const [quoteCart, setQuoteCart] = useState<string[]>([]);
  const [activeSection, setActiveSection] = useState('inicio');
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);
  const [ambientSound, setAmbientSound] = useState(false); // Decorative visual sound indicator
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState('');

  // Sincronizar sección activa mediante scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['inicio', 'nosotros', 'productos', 'presupuestador', 'proyectos', 'contacto'];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navegación manual fluida
  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  // Agregar al carrito de cotización con notificación de retroalimentación
  const triggerNotification = (msg: string) => {
    setNotificationMsg(msg);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3500);
  };

  const handleAddProductToQuote = (productName: string) => {
    if (!quoteCart.includes(productName)) {
      setQuoteCart((prev) => [...prev, productName]);
      triggerNotification(`"${productName}" añadido a tu lista de cotización.`);
    } else {
      triggerNotification(`"${productName}" ya está en tu lista de cotización.`);
    }
  };

  const handleAddEstimationToQuote = (summaryText: string) => {
    setQuoteCart((prev) => [...prev, summaryText]);
    triggerNotification(`Cálculo estructural añadido a tu lista de cotización.`);
  };

  const handleRemoveCartItem = (index: number) => {
    setQuoteCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setQuoteCart([]);
    triggerNotification("Se ha vaciado la lista de cotización.");
  };

  // Helper para asignar iconos de valores
  const getValueIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-amber-500" />;
      case 'Truck':
        return <Truck className="w-6 h-6 text-amber-500" />;
      case 'Leaf':
        return <Leaf className="w-6 h-6 text-amber-500" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-amber-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-gray-100 font-sans selection:bg-amber-500 selection:text-black industrial-grid">
      
      {/* Cursor Personalizado de Agencia Digital */}
      <CustomCursor />

      {/* Menú de Navegación Premium */}
      <Navbar onNavigate={handleNavigate} activeSection={activeSection} />

      {/* --- SECCIÓN HERO (FULL SCREEN DASHBOARD INICIAL) --- */}
      <section
        id="inicio"
        className="relative min-h-screen flex items-center justify-center bg-[#0A0A0A] overflow-hidden pt-16"
      >
        {/* Cinematic Background Image with heavy elegant overlays */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=2000"
            alt="Grupo Atlas Industrial Construction"
            className="w-full h-full object-cover object-center filter saturate-[0.15] brightness-[0.22] scale-105 animate-pulse"
            style={{ animationDuration: '8s' }}
            referrerPolicy="no-referrer"
          />
          {/* Linear overlays to sculpt and focus attention */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-transparent to-[#0A0A0A]" />
          
          {/* Subtle Grid Matrix Texture Decoration */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-20 text-center space-y-10">
          
          {/* Animated mini-tagline */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-mono font-bold tracking-widest uppercase shadow-inner"
          >
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '3s' }} />
            <span>Infraestructura & Materiales de Solidez</span>
          </motion.div>

          {/* Slogan Principal - Súper Protagonista */}
          <div className="max-w-5xl mx-auto space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="font-display text-4xl sm:text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.95]"
            >
              Construimos contigo <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600">
                desde el primer ladrillo.
              </span>
            </motion.h1>

            {/* Texto secundario premium */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-gray-300 text-sm md:text-xl font-sans font-normal max-w-3xl mx-auto leading-relaxed"
            >
              Suministramos aceros estructurales de alta ductilidad, cementos certificados de fraguado óptimo e instalaciones hidráulicas avanzadas para las obras de infraestructura que transforman el territorio mexicano.
            </motion.p>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto pt-4"
          >
            <button
              onClick={() => handleNavigate('productos')}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white font-sans text-sm font-bold rounded-xl shadow-2xl shadow-amber-500/15 hover:shadow-amber-500/30 transition-all duration-300 flex items-center justify-center gap-2 group/cta cursor-pointer"
              data-cursor-text="Ver Catálogo"
            >
              <span>Explorar Catálogo</span>
              <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover/cta:translate-x-1" />
            </button>
            <button
              onClick={() => handleNavigate('contacto')}
              className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-sans text-sm font-semibold rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              data-cursor-text="Cotizar Ahora"
            >
              <span>Solicitar Cotización</span>
            </button>
          </motion.div>

          {/* Scroll down indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-[10px] font-mono tracking-widest text-gray-500 cursor-pointer"
            onClick={() => handleNavigate('nosotros')}
          >
            <span>SCROLL DOWN</span>
            <div className="w-[1.5px] h-10 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                animate={{
                  y: [-20, 40],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="w-full h-1/2 bg-amber-500"
              />
            </div>
          </motion.div>

        </div>

        {/* Ambient background decoration details */}
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none" />
      </section>

      {/* --- SECCIÓN ESTADÍSTICAS --- */}
      <section className="relative bg-[#0A0A0A] border-y border-white/5 py-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="text-center space-y-1.5 group"
              >
                <div className="font-display text-4xl md:text-5xl font-black text-white group-hover:text-amber-500 transition-colors duration-300">
                  {stat.value}
                  <span className="text-amber-500">{stat.suffix}</span>
                </div>
                <p className="text-gray-400 text-xs md:text-sm font-mono tracking-wide uppercase">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECCIÓN QUIÉNES SOMOS (NOSOTROS - BENTO GRID) --- */}
      <section id="nosotros" className="py-24 md:py-32 bg-[#0A0A0A] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
          
          {/* Header de Sección */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/5 pb-8">
            <div className="space-y-3 max-w-2xl">
              <span className="text-amber-500 font-mono text-xs font-semibold tracking-widest uppercase block">
                Solidez Sostenida en el Tiempo
              </span>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-white tracking-tight">
                Infraestructura que <br />
                Soporta el Futuro de <span className="text-amber-500">México</span>
              </h2>
            </div>
            <p className="text-gray-400 text-sm md:text-base max-w-md leading-relaxed">
              En Grupo Atlas no solo distribuimos varillas o sacos de cemento; aportamos asesoría técnica, calibración de cargas y logística sincronizada para que tus obras avancen sin detenerse jamás.
            </p>
          </div>

          {/* Bento Grid layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Bento Block 1: Main Editorial Image Block */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 bg-brand-primary/40 border border-white/5 rounded-3xl p-8 md:p-10 flex flex-col justify-between space-y-10 min-h-[350px] relative overflow-hidden group"
            >
              {/* background design textures */}
              <div className="absolute right-0 top-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
              
              <div className="space-y-4 relative z-10">
                <span className="text-[10px] font-mono text-amber-500 font-bold uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded w-max">
                  Nuestra Esencia
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white leading-snug">
                  "El respaldo absoluto que tu estructurista busca en acero y cemento."
                </h3>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                  Fundados con una visión de cero tolerancia a retrasos, hemos crecido de la mano de los principales constructores del país, convirtiéndonos en un aliado que suministra con rigidez mecánica y flexibilidad logística.
                </p>
              </div>

              {/* Snapshot statistics inside block */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5 font-mono text-xs text-gray-400">
                <div>
                  <span className="text-white font-bold block text-sm">MONTERREY</span>
                  <span>Oficinas Centrales</span>
                </div>
                <div>
                  <span className="text-white font-bold block text-sm">QUERÉTARO</span>
                  <span>Mega Centro CEDIS</span>
                </div>
                <div>
                  <span className="text-white font-bold block text-sm">EL BAJÍO</span>
                  <span>Despacho Logístico</span>
                </div>
              </div>

            </motion.div>

            {/* Bento Block 2: Secondary Image Block with clean design */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5 relative rounded-3xl overflow-hidden min-h-[300px] group border border-white/5"
            >
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000"
                alt="Construction concrete architectural columns"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />
              
              <div className="absolute bottom-6 left-6 pr-6 space-y-1.5">
                <h4 className="font-display font-bold text-lg text-white">Calidad que Trasciende</h4>
                <p className="text-gray-400 text-xs">
                  Suministramos materiales certificados bajo las normas NMX y ASTM de mayor rigor internacional.
                </p>
              </div>
            </motion.div>

          </div>

          {/* Bento Grid Row 2: Valores Corporativos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-brand-primary/20 hover:bg-brand-primary/50 border border-white/5 rounded-2xl p-6 space-y-4 hover:border-amber-500/20 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-black transition-colors duration-300">
                  {getValueIcon(value.icon)}
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-display font-semibold text-white text-base group-hover:text-amber-500 transition-colors">
                    {value.title}
                  </h4>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* --- SECCIÓN NUESTRA HISTORIA (INTERACTIVE TIMELINE) --- */}
      <section className="py-24 md:py-32 bg-brand-primary/10 border-y border-white/5 relative">
        <div className="absolute inset-0 bg-radial from-amber-500/[0.01] to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
          
          {/* Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-amber-500 font-mono text-xs font-semibold tracking-widest uppercase">
              Historia y Consolidación
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white tracking-tight">
              Línea del Tiempo <span className="text-amber-500">Atlas</span>
            </h2>
            <p className="text-gray-400 text-sm">
              Más de tres décadas de crecimiento ininterrumpido cimentando los desarrollos más ambiciosos del norte, centro y bajío de la República Mexicana.
            </p>
          </div>

          <HistoryTimeline />

        </div>
      </section>

      {/* --- SECCIÓN PRODUCTOS (CATÁLOGO DIGITAL) --- */}
      <section id="productos" className="py-24 md:py-32 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
            <div className="space-y-3">
              <span className="text-amber-500 font-mono text-xs font-semibold tracking-widest uppercase block">
                Catálogo Técnico Especializado
              </span>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
                Materiales que <span className="text-amber-500">Cargan el País</span>
              </h2>
            </div>
            <p className="text-gray-400 text-sm max-w-sm">
              Utiliza nuestro buscador y filtros dinámicos para encontrar las varillas de acero, cementos hidráulicos y tuberías específicas que exige tu perito calculista.
            </p>
          </div>

          {/* Componente del Catálogo */}
          <ProductCatalog onAddProductToQuote={handleAddProductToQuote} />

        </div>
      </section>

      {/* --- SECCIÓN PRESUPUESTADOR INTELIGENTE (CALCULADORA DE MATERIALES) --- */}
      <section id="presupuestador" className="py-24 md:py-32 bg-brand-primary/10 border-y border-white/5 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(217,119,6,0.02),transparent)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Componente Presupuestador */}
          <MaterialEstimator onAddEstimationToQuote={handleAddEstimationToQuote} />

        </div>
      </section>

      {/* --- SECCIÓN LOGOS DE MARCAS ALIADAS (INFINITE TICKER MARQUEE) --- */}
      <section className="py-16 bg-[#0A0A0A] border-b border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-8">
          <div className="text-center">
            <span className="text-gray-500 font-mono text-[10px] font-bold tracking-widest uppercase">
              DISTRIBUIDORES AUTORIZADOS PLATINUM DE LAS MEJORES MARCAS
            </span>
          </div>
        </div>

        {/* Infinite Horizontal Logo Bar */}
        <div className="relative w-full flex overflow-x-hidden group">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-16 text-gray-500 text-xl font-bold tracking-widest font-display py-4 uppercase">
            {/* Slide block 1 */}
            <div className="flex items-center gap-16">
              <span className="text-white hover:text-amber-500 transition-colors">CEMEX</span>
              <span className="text-gray-600 font-mono">•</span>
              <span className="text-white hover:text-amber-500 transition-colors">TERNIUM</span>
              <span className="text-gray-600 font-mono">•</span>
              <span className="text-white hover:text-amber-500 transition-colors">HOLCIM</span>
              <span className="text-gray-600 font-mono">•</span>
              <span className="text-white hover:text-amber-500 transition-colors">AMANCO WAVIN</span>
              <span className="text-gray-600 font-mono">•</span>
              <span className="text-white hover:text-amber-500 transition-colors">PANEL REY</span>
              <span className="text-gray-600 font-mono">•</span>
              <span className="text-white hover:text-amber-500 transition-colors">HELVEX</span>
              <span className="text-gray-600 font-mono">•</span>
              <span className="text-white hover:text-amber-500 transition-colors">URREA</span>
              <span className="text-gray-600 font-mono">•</span>
              <span className="text-white hover:text-amber-500 transition-colors">TRUPER</span>
              <span className="text-gray-600 font-mono">•</span>
            </div>
            {/* Slide block 2 (Duplicate for infinite seamless scroll) */}
            <div className="flex items-center gap-16">
              <span className="text-white hover:text-amber-500 transition-colors">CEMEX</span>
              <span className="text-gray-600 font-mono">•</span>
              <span className="text-white hover:text-amber-500 transition-colors">TERNIUM</span>
              <span className="text-gray-600 font-mono">•</span>
              <span className="text-white hover:text-amber-500 transition-colors">HOLCIM</span>
              <span className="text-gray-600 font-mono">•</span>
              <span className="text-white hover:text-amber-500 transition-colors">AMANCO WAVIN</span>
              <span className="text-gray-600 font-mono">•</span>
              <span className="text-white hover:text-amber-500 transition-colors">PANEL REY</span>
              <span className="text-gray-600 font-mono">•</span>
              <span className="text-white hover:text-amber-500 transition-colors">HELVEX</span>
              <span className="text-gray-600 font-mono">•</span>
              <span className="text-white hover:text-amber-500 transition-colors">URREA</span>
              <span className="text-gray-600 font-mono">•</span>
              <span className="text-white hover:text-amber-500 transition-colors">TRUPER</span>
              <span className="text-gray-600 font-mono">•</span>
            </div>
          </div>
        </div>

        {/* Custom style inject for smooth marquee animation without adding secondary packages */}
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            display: flex;
            width: max-content;
            animation: marquee 25s linear infinite;
          }
        `}</style>

      </section>

      {/* --- SECCIÓN PROYECTOS DE ÉXITO (CASE STUDY SLIDER) --- */}
      <section id="proyectos" className="py-24 md:py-32 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
          
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/5 pb-8">
            <div className="space-y-3">
              <span className="text-amber-500 font-mono text-xs font-semibold tracking-widest uppercase">
                Casos de Éxito e Ingeniería
              </span>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
                Obras Monumentales que <br />
                Hemos <span className="text-amber-500">Abastecido</span>
              </h2>
            </div>
            <p className="text-gray-400 text-sm max-w-sm">
              Explora las obras más ambiciosas de la arquitectura mexicana reciente en donde la logística, el tonelaje crítico de acero y la calidad del concreto de Grupo Atlas respondieron con perfección técnica.
            </p>
          </div>

          {/* Project Slider Frame */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            
            {/* Left: Project Image with overlay data */}
            <div className="lg:col-span-7 relative h-72 md:h-96 lg:h-auto rounded-3xl overflow-hidden shadow-2xl border border-white/5">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedProjectIndex}
                  src={PROJECTS[selectedProjectIndex].image}
                  alt={PROJECTS[selectedProjectIndex].title}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />

              {/* Navigation Indicators */}
              <div className="absolute bottom-6 right-6 flex items-center gap-3">
                <button
                  onClick={() =>
                    setSelectedProjectIndex((prev) =>
                      prev === 0 ? PROJECTS.length - 1 : prev - 1
                    )
                  }
                  className="p-2.5 rounded-full bg-black/60 text-gray-300 hover:text-white border border-white/10 hover:bg-black/90 transition-all cursor-pointer"
                  data-cursor-text="Previo"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() =>
                    setSelectedProjectIndex((prev) =>
                      prev === PROJECTS.length - 1 ? 0 : prev + 1
                    )
                  }
                  className="p-2.5 rounded-full bg-black/60 text-gray-300 hover:text-white border border-white/10 hover:bg-black/90 transition-all cursor-pointer"
                  data-cursor-text="Siguiente"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Location Badge */}
              <div className="absolute top-6 left-6 bg-[#0A0A0A]/80 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-mono font-semibold text-amber-500 border border-white/10 flex items-center gap-2">
                <Compass className="w-4 h-4 animate-spin" style={{ animationDuration: '6s' }} />
                <span>{PROJECTS[selectedProjectIndex].location}</span>
              </div>
            </div>

            {/* Right: Technical specifications and detail cards */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              
              <div className="space-y-4">
                <div className="text-xs font-mono text-amber-500">
                  OBRA SUMINISTRADA EN {PROJECTS[selectedProjectIndex].year}
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
                  {PROJECTS[selectedProjectIndex].title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {PROJECTS[selectedProjectIndex].description}
                </p>

                {/* Materials Supplied List */}
                <div className="space-y-2 pt-2">
                  <h5 className="text-xs font-mono text-gray-500 uppercase tracking-widest">
                    Partidas de Material Abastecidas:
                  </h5>
                  <div className="space-y-1.5">
                    {PROJECTS[selectedProjectIndex].materialsSupplied.map((mat, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-xs text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                        <span>{mat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Technical Stats for active project */}
              <div className="grid grid-cols-3 gap-3 border-t border-white/5 pt-6">
                {PROJECTS[selectedProjectIndex].stats.map((stat, idx) => (
                  <div key={idx} className="bg-brand-primary/40 border border-white/5 p-3 rounded-xl text-center">
                    <span className="text-gray-500 block text-[9px] font-mono uppercase tracking-wider">{stat.label}</span>
                    <span className="text-white font-bold text-xs md:text-sm block mt-0.5">{stat.value}</span>
                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* --- SECCIÓN TESTIMONIOS (CONTRATISTAS Y SOCIOS) --- */}
      <section className="py-24 bg-brand-primary/10 border-y border-white/5 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-amber-500/[0.01] rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
          
          {/* Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-amber-500 font-mono text-xs font-semibold tracking-widest uppercase">
              La Voz de los Ingenieros
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Opiniones de <span className="text-amber-500">Gran Envergadura</span>
            </h2>
            <p className="text-gray-400 text-sm">
              Suministramos confiabilidad. Conoce lo que dicen los directores de obra de las principales constructoras mexicanas sobre nuestra puntualidad logística.
            </p>
          </div>

          {/* Testimonial Active Display */}
          <div className="max-w-4xl mx-auto bg-black/40 border border-white/5 rounded-3xl p-8 md:p-12 relative shadow-2xl">
            <Quote className="absolute top-6 left-6 w-16 h-16 text-white/[0.02] pointer-events-none" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonialIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* Rating stars */}
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(TESTIMONIALS[activeTestimonialIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                <p className="text-white text-base md:text-xl font-sans italic leading-relaxed font-medium">
                  "{TESTIMONIALS[activeTestimonialIndex].content}"
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/5 pt-6">
                  <div>
                    <h5 className="text-white font-sans font-bold text-sm md:text-base">
                      {TESTIMONIALS[activeTestimonialIndex].author}
                    </h5>
                    <p className="text-gray-400 text-xs mt-0.5">
                      {TESTIMONIALS[activeTestimonialIndex].role} — <span className="text-amber-500">{TESTIMONIALS[activeTestimonialIndex].company}</span>
                    </p>
                  </div>

                  {/* Testimonial Selector dots */}
                  <div className="flex items-center gap-2 shrink-0">
                    {TESTIMONIALS.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveTestimonialIndex(idx)}
                        className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                          idx === activeTestimonialIndex ? 'bg-amber-500 w-8' : 'bg-white/10 hover:bg-white/30'
                        }`}
                        aria-label={`Go to testimonial ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* --- SECCIÓN CONTACTO Y COTIZADOR --- */}
      <section id="contacto" className="py-24 md:py-32 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
          
          {/* Header de Sección */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-8">
            <div className="space-y-3">
              <span className="text-amber-500 font-mono text-xs font-semibold tracking-widest uppercase">
                Consolida tu Solicitud
              </span>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
                Cotización Técnica e <span className="text-amber-500">Inmediata</span>
              </h2>
            </div>
            <p className="text-gray-400 text-sm max-w-sm">
              Llena tus datos de obra. Si cargaste materiales o cálculos estructurales, aparecerán de inmediato en el formulario listos para que nuestro perito los presupueste.
            </p>
          </div>

          {/* Componente de Formulario de Contacto */}
          <ContactForm
            quoteCart={quoteCart}
            onRemoveCartItem={handleRemoveCartItem}
            onClearCart={handleClearCart}
          />

        </div>
      </section>

      {/* --- PIE DE PÁGINA (CORPORATE FOOTER) --- */}
      <footer className="bg-[#050505] border-t border-white/10 py-16 text-gray-400 text-xs md:text-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Col 1: Branding */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg">
                <Layers className="w-4 h-4" />
              </div>
              <span className="font-display text-base font-bold tracking-widest text-white uppercase">
                GRUPO <span className="text-amber-500">ATLAS</span>
              </span>
            </div>
            <p className="text-gray-400 text-xs leading-relaxed">
              Distribuidor mayorista autorizado Platinum de Ternium, Cemex y Holcim en México. Suministro estratégico de aceros y cementos para proyectos que trascienden generaciones.
            </p>
            <div className="text-[10px] font-mono text-gray-500">
              © {new Date().getFullYear()} Grupo Atlas Materiales, S.A. de C.V. <br />
              Todos los derechos reservados.
            </div>
          </div>

          {/* Col 2: Enlaces Rápidos */}
          <div className="space-y-4">
            <h5 className="font-display font-bold text-white text-xs uppercase tracking-widest">Navegación</h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => handleNavigate('inicio')} className="hover:text-amber-500 transition-colors cursor-pointer text-left">
                  Inicio del Portal
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('nosotros')} className="hover:text-amber-500 transition-colors cursor-pointer text-left">
                  Quiénes Somos / Trayectoria
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('productos')} className="hover:text-amber-500 transition-colors cursor-pointer text-left">
                  Catálogo Técnico de Materiales
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('presupuestador')} className="hover:text-amber-500 transition-colors cursor-pointer text-left">
                  Presupuestador / Cálculo de Obra
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('proyectos')} className="hover:text-amber-500 transition-colors cursor-pointer text-left">
                  Portafolio de Infraestructura
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Marcas Asociadas */}
          <div className="space-y-4">
            <h5 className="font-display font-bold text-white text-xs uppercase tracking-widest">Marcas Suministradas</h5>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="text-gray-300">Ternium</span> — Varillas de alta ductilidad
              </li>
              <li>
                <span className="text-gray-300">Cemex</span> — Concreto Extra y morteros
              </li>
              <li>
                <span className="text-gray-300">Amanco Wavin</span> — Sistemas hidrosanitarios
              </li>
              <li>
                <span className="text-gray-300">Panel Rey</span> — Estucos e impermeabilización
              </li>
              <li>
                <span className="text-gray-300">Helvex</span> — Grifería de lujo y porcelana
              </li>
            </ul>
          </div>

          {/* Col 4: Oficinas CEDIS */}
          <div className="space-y-4">
            <h5 className="font-display font-bold text-white text-xs uppercase tracking-widest">Presencia Operativa</h5>
            <div className="space-y-2 text-xs">
              <div>
                <span className="text-white block font-semibold">HQ MONTERREY:</span>
                <span className="text-gray-400">Av. Constitución 400, Centro</span>
              </div>
              <div>
                <span className="text-white block font-semibold">CEDIS QUERÉTARO:</span>
                <span className="text-gray-400">Parque Industrial Querétaro Park</span>
              </div>
              <div>
                <span className="text-white block font-semibold">CEDIS LEÓN:</span>
                <span className="text-gray-400">Blvd. Aeropuerto Industrial</span>
              </div>
            </div>
          </div>

        </div>

        {/* Legal bar */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-white/5 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-500 font-mono">
          <div className="flex gap-4">
            <a href="#aviso" className="hover:text-white transition-colors">Aviso de Privacidad</a>
            <span>•</span>
            <a href="#terminos" className="hover:text-white transition-colors">Términos y Condiciones de Venta</a>
            <span>•</span>
            <a href="#especificaciones" className="hover:text-white transition-colors">Normatividad ONNCCE / NOM</a>
          </div>
          <div>
            Diseño Premium desarrollado para Grupo Atlas Corporativo.
          </div>
        </div>
      </footer>

      {/* --- NOTIFICACIÓN TOAST FLOTANTE --- */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 left-6 z-[9999] bg-[#0A0A0A] border border-emerald-500/30 shadow-2xl p-4 rounded-xl flex items-center gap-3 max-w-sm text-xs font-sans"
          >
            <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4 animate-bounce" />
            </div>
            <div>
              <p className="text-white font-semibold">¡Lista Actualizada!</p>
              <p className="text-gray-400 mt-0.5 leading-tight">{notificationMsg}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- WHATSAPP FLOTANTE INTERACTIVO DE SOPORTE DIRECTO --- */}
      <a
        href="https://wa.me/528183002900?text=Hola%20Grupo%20Atlas.%20Quisiera%20solicitar%20un%20asesor%20t%C3%A9cnico%20para%20un%20proyecto%20de%20construcci%C3%B3n%20en%20México."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-400 text-white p-4 rounded-full shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-110 flex items-center justify-center group"
        data-cursor-text="Soporte WhatsApp"
        aria-label="Contactar por WhatsApp"
      >
        <MessageSquare className="w-6 h-6 animate-pulse" />
        {/* Floating tooltip text on hover */}
        <span className="absolute right-14 bg-[#0A0A0A] text-white text-[11px] font-mono font-bold tracking-wider px-3 py-1.5 rounded-lg border border-white/10 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
          ¿Ayuda con tu cálculo?
        </span>
      </a>

    </div>
  );
}
