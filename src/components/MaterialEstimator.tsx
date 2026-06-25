/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Calculator, Hammer, Layers, FileText, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

interface MaterialEstimatorProps {
  onAddEstimationToQuote: (materialsSummary: string) => void;
}

type ProjectType = 'slab' | 'wall' | 'plaster';

export default function MaterialEstimator({ onAddEstimationToQuote }: MaterialEstimatorProps) {
  const [activeTab, setActiveTab] = useState<ProjectType>('slab');
  const [isCalculated, setIsCalculated] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);

  // Slab (Firme de Concreto) inputs
  const [slabLength, setSlabLength] = useState(6); // meters
  const [slabWidth, setSlabWidth] = useState(4); // meters
  const [slabThickness, setSlabThickness] = useState(10); // cm

  // Wall (Muro de Block) inputs
  const [wallLength, setWallLength] = useState(12); // meters
  const [wallHeight, setWallHeight] = useState(2.8); // meters

  // Plaster / Stucco (Repellado / Estuco) inputs
  const [plasterArea, setPlasterArea] = useState(30); // m2
  const [plasterThickness, setPlasterThickness] = useState(1.5); // cm

  // Standard material calculation factors (based on official construction norms in Mexico)
  const results = useMemo(() => {
    if (activeTab === 'slab') {
      const volume = slabLength * slabWidth * (slabThickness / 100); // cubic meters
      // Standard 1m3 concrete (F'c 200 kg/cm2) requires:
      // ~7 bags cement, ~0.55 m3 sand, ~0.7 m3 gravel, ~200 liters water
      const cementBags = Math.ceil(volume * 7.2);
      const sandM3 = (volume * 0.55).toFixed(2);
      const gravelM3 = (volume * 0.72).toFixed(2);
      const waterLiters = Math.round(volume * 195);
      // Steel mesh (malla electrosoldada 6x6-10/10)
      const meshArea = Math.ceil(slabLength * slabWidth * 1.1); // +10% waste overlap

      return {
        volume: volume.toFixed(2),
        materials: [
          { name: "Cemento Gris Portland (Sacos de 50kg)", value: `${cementBags} sacos`, detail: "Resistencia estándar F'c 200 kg/cm²" },
          { name: "Arena Cribada de Río", value: `${sandM3} m³`, detail: "Granulometría fina para mezcla" },
          { name: "Grava de Caliza (3/4\")", value: `${gravelM3} m³`, detail: "Piedra triturada de alta densidad" },
          { name: "Malla Electrosoldada Ternium (6x6-10/10)", value: `${meshArea} m²`, detail: "Refuerzo estructural anti-grietas" },
          { name: "Agua Estimada", value: `${waterLiters} Litros`, detail: "Para hidratación y fraguado óptimo" },
        ],
        textSummary: `Firme de Concreto: ${slabLength}x${slabWidth}m (Espesor: ${slabThickness}cm). Volumen: ${volume.toFixed(2)}m³. Requerido: ${cementBags} sacos de Cemento CPC30R, ${sandM3}m³ Arena, ${gravelM3}m³ Grava, ${meshArea}m² Malla Ternium.`
      };
    } else if (activeTab === 'wall') {
      const area = wallLength * wallHeight; // m2
      // Standard concrete block (12x20x40 cm) requires:
      // ~12.5 blocks per m2
      // Mortero for joints: ~0.45 bags (50kg) per m2
      const blocks = Math.ceil(area * 12.5);
      const mortarBags = Math.ceil(area * 0.45);
      const sandM3 = (area * 0.04).toFixed(2);

      return {
        area: area.toFixed(2),
        materials: [
          { name: "Block de Concreto Pesado (12x20x40 cm)", value: `${blocks} piezas`, detail: "Para muros de carga y divisorios sólidos" },
          { name: "Mortero Cemex Óptimo (Sacos de 50kg)", value: `${mortarBags} sacos`, detail: "Especial para junteado y pegado estable" },
          { name: "Arena de Mina Limpia", value: `${sandM3} m³`, detail: "Para mezcla de asentado de blocks" },
          { name: "Varilla de refuerzo (Ahogada)", value: "Depende de castillos cada 2.5m", detail: "Se recomienda varilla 3/8\" para refuerzos verticales" }
        ],
        textSummary: `Muro de Block: ${wallLength}x${wallHeight}m. Área: ${area.toFixed(2)}m². Requerido: ${blocks} Blocks pesados, ${mortarBags} sacos de Mortero para junteo.`
      };
    } else {
      // Plaster / Stucco
      const volumeM3 = plasterArea * (plasterThickness / 100);
      // ~0.35 bags of Estuco per m2 at 1.5cm thickness
      const estucoBags = Math.ceil(plasterArea * 0.38);
      
      return {
        area: plasterArea.toFixed(2),
        materials: [
          { name: "Estuco Impermeable Exterior Panel Rey", value: `${estucoBags} sacos`, detail: "Protección hidrofóbica en un solo paso" },
          { name: "Agua de Amasado", value: `${Math.round(estucoBags * 9)} Litros`, detail: "Aproximadamente 9L por saco" },
          { name: "Malla de Fibra de Vidrio", value: `${Math.ceil(plasterArea * 1.05)} m²`, detail: "Recomendada en uniones de concreto-block" }
        ],
        textSummary: `Aplanado de Muros: ${plasterArea}m² (Espesor: ${plasterThickness}cm). Requerido: ${estucoBags} sacos de Estuco Impermeable Panel Rey.`
      };
    }
  }, [activeTab, slabLength, slabWidth, slabThickness, wallLength, wallHeight, plasterArea, plasterThickness]);

  const handleAddToQuote = () => {
    onAddEstimationToQuote(results.textSummary);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 4000);
  };

  return (
    <div className="bg-brand-primary/40 backdrop-blur-md rounded-2xl border border-white/5 overflow-hidden shadow-2xl p-6 md:p-10">
      
      {/* Encabezado */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-amber-500 font-mono text-xs font-semibold tracking-widest uppercase block mb-1">
            Herramientas de Precisión
          </span>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
            <Calculator className="w-6 h-6 text-amber-500" />
            Presupuestador Inteligente <span className="text-amber-500">Atlas</span>
          </h3>
          <p className="text-gray-400 text-sm mt-1 max-w-2xl">
            Calcula instantáneamente los materiales necesarios para tu firme de concreto, muro o aplanado con base en las normas de construcción mexicanas.
          </p>
        </div>
        <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl flex items-center gap-2 text-xs font-mono text-amber-400 shrink-0">
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span>Fórmulas Oficiales ONNCCE</span>
        </div>
      </div>

      {/* Selectores de Proyecto */}
      <div className="grid grid-cols-3 gap-2 p-1 bg-black/40 rounded-xl mb-8 border border-white/5">
        <button
          onClick={() => { setActiveTab('slab'); setIsCalculated(true); }}
          className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3 rounded-lg text-xs md:text-sm font-medium transition-all cursor-pointer ${
            activeTab === 'slab'
              ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/10'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
          data-cursor-text="Ver firme"
        >
          <Layers className="w-4 h-4" />
          <span>Firme Concreto</span>
        </button>
        <button
          onClick={() => { setActiveTab('wall'); setIsCalculated(true); }}
          className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3 rounded-lg text-xs md:text-sm font-medium transition-all cursor-pointer ${
            activeTab === 'wall'
              ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/10'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
          data-cursor-text="Ver muro"
        >
          <Hammer className="w-4 h-4" />
          <span>Muro de Block</span>
        </button>
        <button
          onClick={() => { setActiveTab('plaster'); setIsCalculated(true); }}
          className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3 rounded-lg text-xs md:text-sm font-medium transition-all cursor-pointer ${
            activeTab === 'plaster'
              ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/10'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
          data-cursor-text="Ver aplanado"
        >
          <FileText className="w-4 h-4" />
          <span>Aplanado / Revoque</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Controles de entrada */}
        <div className="lg:col-span-5 space-y-6 bg-black/20 p-6 rounded-xl border border-white/5">
          <h4 className="font-display font-semibold text-white text-base border-b border-white/5 pb-2">
            Paso 1: Define las Dimensiones
          </h4>

          {/* FIRME DE CONCRETO */}
          {activeTab === 'slab' && (
            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-xs font-mono text-gray-400 mb-1">
                  <span>Largo del Firme</span>
                  <span className="text-amber-500 font-bold">{slabLength} metros</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="40"
                  step="0.5"
                  value={slabLength}
                  onChange={(e) => { setSlabLength(parseFloat(e.target.value)); setIsCalculated(true); }}
                  className="w-full accent-amber-500 bg-white/10 rounded-lg appearance-none h-2 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-gray-400 mb-1">
                  <span>Ancho del Firme</span>
                  <span className="text-amber-500 font-bold">{slabWidth} metros</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="40"
                  step="0.5"
                  value={slabWidth}
                  onChange={(e) => { setSlabWidth(parseFloat(e.target.value)); setIsCalculated(true); }}
                  className="w-full accent-amber-500 bg-white/10 rounded-lg appearance-none h-2 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-gray-400 mb-1">
                  <span>Espesor del Firme</span>
                  <span className="text-amber-500 font-bold">{slabThickness} centímetros</span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="5"
                    max="25"
                    step="1"
                    value={slabThickness}
                    onChange={(e) => { setSlabThickness(parseInt(e.target.value)); setIsCalculated(true); }}
                    className="w-full accent-amber-500 bg-white/10 rounded-lg appearance-none h-2 cursor-pointer"
                  />
                  <span className="text-[10px] font-mono text-gray-500 whitespace-nowrap bg-white/5 px-2 py-1 rounded">
                    {slabThickness === 10 ? 'Residencial (10cm)' : slabThickness > 15 ? 'Industrial (>15cm)' : 'Tránsito ligero'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* MURO DE BLOCK */}
          {activeTab === 'wall' && (
            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-xs font-mono text-gray-400 mb-1">
                  <span>Largo del Muro</span>
                  <span className="text-amber-500 font-bold">{wallLength} metros</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="100"
                  step="1"
                  value={wallLength}
                  onChange={(e) => { setWallLength(parseFloat(e.target.value)); setIsCalculated(true); }}
                  className="w-full accent-amber-500 bg-white/10 rounded-lg appearance-none h-2 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-gray-400 mb-1">
                  <span>Alto del Muro</span>
                  <span className="text-amber-500 font-bold">{wallHeight} metros</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="6"
                  step="0.1"
                  value={wallHeight}
                  onChange={(e) => { setWallHeight(parseFloat(e.target.value)); setIsCalculated(true); }}
                  className="w-full accent-amber-500 bg-white/10 rounded-lg appearance-none h-2 cursor-pointer"
                />
              </div>

              <div className="bg-white/5 p-3 rounded-lg border border-white/5 text-[11px] text-gray-400 leading-relaxed">
                <span className="text-white font-semibold block mb-0.5">Nota de cálculo:</span>
                Estimación calculada con block estándar de 12x20x40 cm considerando una junta típica de mortero de 1.5 cm de espesor.
              </div>
            </div>
          )}

          {/* PLASTER / REPELLADO */}
          {activeTab === 'plaster' && (
            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-xs font-mono text-gray-400 mb-1">
                  <span>Área total a cubrir</span>
                  <span className="text-amber-500 font-bold">{plasterArea} m²</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="300"
                  step="5"
                  value={plasterArea}
                  onChange={(e) => { setPlasterArea(parseFloat(e.target.value)); setIsCalculated(true); }}
                  className="w-full accent-amber-500 bg-white/10 rounded-lg appearance-none h-2 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-gray-400 mb-1">
                  <span>Espesor del revoque</span>
                  <span className="text-amber-500 font-bold">{plasterThickness} cm</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="3"
                  step="0.5"
                  value={plasterThickness}
                  onChange={(e) => { setPlasterThickness(parseFloat(e.target.value)); setIsCalculated(true); }}
                  className="w-full accent-amber-500 bg-white/10 rounded-lg appearance-none h-2 cursor-pointer"
                />
              </div>

              <div className="bg-white/5 p-3 rounded-lg border border-white/5 text-[11px] text-gray-400 leading-relaxed">
                <span className="text-white font-semibold block mb-0.5">Especificación recomendada:</span>
                Recomendamos el uso de Estuco Impermeable de Panel Rey para evitar el paso del agua meteórica y lograr un color blanco impecable de forma directa.
              </div>
            </div>
          )}

          <div className="border-t border-white/5 pt-4">
            <div className="text-xs text-gray-500 font-mono">
              Dimensiones de cálculo:
            </div>
            <div className="text-2xl font-display font-bold text-white mt-1">
              {activeTab === 'slab' && `${slabLength}m × ${slabWidth}m = ${(slabLength * slabWidth)} m²`}
              {activeTab === 'wall' && `${wallLength}m × ${wallHeight}m = ${(wallLength * wallHeight).toFixed(1)} m²`}
              {activeTab === 'plaster' && `${plasterArea} m²`}
            </div>
          </div>
        </div>

        {/* Resultados en tiempo real */}
        <div className="lg:col-span-7 flex flex-col h-full justify-between bg-black/40 border border-white/5 rounded-xl p-6 md:p-8">
          <div>
            <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-6">
              <h4 className="font-display font-semibold text-white text-base">
                Paso 2: Materiales Estimados
              </h4>
              <span className="text-xs font-mono text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                {activeTab === 'slab' ? `Volumen: ${results.volume} m³` : `Área: ${results.area} m²`}
              </span>
            </div>

            <div className="space-y-4">
              {results.materials.map((material, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-start justify-between p-3.5 bg-white/5 hover:bg-white/10 rounded-lg border border-white/5 transition-colors group"
                >
                  <div className="pr-4">
                    <p className="text-white font-sans text-sm font-semibold group-hover:text-amber-400 transition-colors">
                      {material.name}
                    </p>
                    <p className="text-gray-400 text-xs mt-0.5 font-sans">
                      {material.detail}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-amber-500 font-mono text-sm md:text-base font-bold bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-md">
                      {material.value}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Acciones */}
          <div className="border-t border-white/5 pt-6 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-gray-400 max-w-sm">
              *Las cantidades son estimaciones técnicas sugeridas con desperdicios incluidos (+10%). Recomendamos contrastar con su perito de obra.
            </div>
            
            <button
              onClick={handleAddToQuote}
              className={`w-full sm:w-auto px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                addedSuccess
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                  : 'bg-amber-500 hover:bg-amber-400 text-white shadow-lg shadow-amber-500/10 hover:shadow-amber-500/25'
              }`}
              data-cursor-text={addedSuccess ? "Cargado" : "Añadir a Cotizar"}
            >
              {addedSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>¡Cargado a tu Cotización!</span>
                </>
              ) : (
                <>
                  <span>Incluir Cálculo en Cotizador</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
