/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HISTORY_MILESTONES } from '../data';
import { Calendar, Award, Building, TrendingUp, Compass } from 'lucide-react';

export default function HistoryTimeline() {
  const [activeYearIndex, setActiveYearIndex] = useState(HISTORY_MILESTONES.length - 1);

  const getMilestoneIcon = (year: string) => {
    switch (year) {
      case '1994':
        return <Building className="w-5 h-5 text-amber-500" />;
      case '2005':
        return <Award className="w-5 h-5 text-amber-500" />;
      case '2013':
        return <TrendingUp className="w-5 h-5 text-amber-500" />;
      case '2020':
        return <Compass className="w-5 h-5 text-amber-500" />;
      default:
        return <Calendar className="w-5 h-5 text-amber-500" />;
    }
  };

  return (
    <div className="space-y-12">
      
      {/* Selector de Años Interactivo (Barra Horizontal) */}
      <div className="relative flex justify-between items-center max-w-4xl mx-auto px-4 overflow-x-auto pb-4 scrollbar-none">
        
        {/* Línea Conectora de Fondo */}
        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/10 -translate-y-1/2 -z-10" />

        {/* Línea Conectora Activa Rellena */}
        <div
          className="absolute top-1/2 left-0 h-[2px] bg-gradient-to-r from-amber-600 to-amber-400 -translate-y-1/2 -z-10 transition-all duration-500"
          style={{
            width: `${(activeYearIndex / (HISTORY_MILESTONES.length - 1)) * 100}%`,
          }}
        />

        {/* Círculos de los años */}
        {HISTORY_MILESTONES.map((milestone, idx) => {
          const isActive = idx === activeYearIndex;
          const isPassed = idx < activeYearIndex;

          return (
            <button
              key={milestone.year}
              onClick={() => setActiveYearIndex(idx)}
              className="relative flex flex-col items-center cursor-pointer shrink-0 py-2 px-4 focus:outline-none"
              data-cursor-text={`Ver año ${milestone.year}`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  isActive
                    ? 'bg-[#0D111A] border-amber-500 text-amber-500 shadow-lg shadow-amber-500/20 scale-110'
                    : isPassed
                    ? 'bg-amber-500/10 border-amber-500 text-amber-400'
                    : 'bg-[#0D111A] border-white/10 text-gray-400 hover:border-white/30'
                }`}
              >
                {getMilestoneIcon(milestone.year)}
              </div>
              <span
                className={`font-mono text-sm font-bold mt-2.5 transition-colors ${
                  isActive ? 'text-amber-500 font-extrabold' : 'text-gray-400'
                }`}
              >
                {milestone.year}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tarjeta de Contenido del Hito Activo */}
      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {HISTORY_MILESTONES.map((milestone, idx) => {
            if (idx !== activeYearIndex) return null;
            return (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-brand-primary/40 backdrop-blur-md border border-white/5 p-8 md:p-12 rounded-3xl shadow-2xl relative overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
              >
                
                {/* Visual Decoration background */}
                <div className="absolute right-0 top-0 text-[180px] font-mono font-extrabold text-white/[0.02] translate-x-12 translate-y-[-40px] pointer-events-none select-none">
                  {milestone.year}
                </div>

                {/* Left Column (Year and Badge) */}
                <div className="md:col-span-4 space-y-3">
                  <span className="text-amber-500 font-mono text-xs font-semibold tracking-widest uppercase block bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-lg w-max">
                    {milestone.badge}
                  </span>
                  <div className="font-display text-5xl md:text-7xl font-extrabold text-white tracking-tighter">
                    {milestone.year}
                  </div>
                </div>

                {/* Right Column (Detail and Context) */}
                <div className="md:col-span-8 space-y-4">
                  <h4 className="font-display font-bold text-xl md:text-2xl text-white">
                    {milestone.title}
                  </h4>
                  <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                    {milestone.description}
                  </p>
                  
                  <div className="h-[1px] bg-white/5 my-4" />
                  
                  {/* Progress Indicators of growth */}
                  <div className="flex items-center gap-6 text-xs text-gray-400 font-mono">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>Logística en Orden</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      <span>Calidad Certificada</span>
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

    </div>
  );
}
