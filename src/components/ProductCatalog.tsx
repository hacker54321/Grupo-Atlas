/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, ShieldCheck, Download, ShoppingCart, X, HelpCircle, FileCheck, Check } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';

interface ProductCatalogProps {
  onAddProductToQuote: (productName: string) => void;
}

type CategoryType = 'all' | 'steel' | 'cement' | 'pipes' | 'coatings' | 'tools';

export default function ProductCatalog({ onAddProductToQuote }: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'Todo el Catálogo' },
    { id: 'steel', label: 'Aceros e Estructurales' },
    { id: 'cement', label: 'Cementos y Morteros' },
    { id: 'pipes', label: 'Tuberías e Instalaciones' },
    { id: 'coatings', label: 'Pisos y Recubrimientos' },
    { id: 'tools', label: 'Herramientas y Acabados' },
  ];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.specifications.some((spec) =>
          spec.value.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleAddQuote = (e: MouseEvent, product: Product) => {
    e.stopPropagation(); // Prevent opening modal
    onAddProductToQuote(product.name);
    setAddedProductId(product.id);
    setTimeout(() => setAddedProductId(null), 3000);
  };

  return (
    <div className="space-y-10">
      
      {/* Buscador y Filtros */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-brand-primary/20 p-6 rounded-2xl border border-white/5">
        
        {/* Barra de Búsqueda */}
        <div className="relative flex-1 max-w-lg">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar varilla, cemento, tubos, normas ASTM..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Categorías (Scroll en móviles) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none -mx-6 px-6 lg:mx-0 lg:px-0">
          <div className="flex items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as CategoryType)}
                className={`px-4 py-2 rounded-lg text-xs md:text-sm font-medium whitespace-nowrap transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/10'
                    : 'bg-white/5 text-gray-400 border border-white/5 hover:text-white hover:bg-white/10'
                }`}
                data-cursor-text={`Ver ${cat.label}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Grid de Productos */}
      <AnimatePresence mode="popLayout">
        {filteredProducts.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProducts.map((product) => {
              const isAdded = addedProductId === product.id;
              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setSelectedProduct(product)}
                  className="bg-brand-primary/40 hover:bg-brand-primary/60 border border-white/5 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:border-amber-500/30 transition-all duration-300 cursor-pointer group flex flex-col h-full"
                  data-cursor-text="Detalles Ficha"
                >
                  
                  {/* Imagen con badge */}
                  <div className="relative h-56 w-full overflow-hidden bg-black/20">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60" />

                    {/* Category Label Overlay */}
                    <div className="absolute top-4 left-4 bg-brand-primary/80 backdrop-blur-md text-amber-500 text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-white/5">
                      {product.categoryLabel}
                    </div>

                    {/* Certification Indicator */}
                    {product.certified && (
                      <div className="absolute top-4 right-4 bg-emerald-500/90 backdrop-blur-sm text-white text-[9px] font-mono font-semibold px-2 py-1 rounded-md flex items-center gap-1 shadow">
                        <ShieldCheck className="w-3 h-3" />
                        <span>NORMAS OK</span>
                      </div>
                    )}
                  </div>

                  {/* Contenido */}
                  <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                    <div>
                      <h4 className="font-display font-bold text-lg text-white group-hover:text-amber-400 transition-colors duration-300">
                        {product.name}
                      </h4>
                      <p className="text-gray-400 text-xs mt-1.5 font-sans leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    {/* Spec features snapshot */}
                    <div className="grid grid-cols-2 gap-2 py-3 border-y border-white/5 text-[11px] font-mono text-gray-500">
                      <div>
                        <span className="text-gray-400 block font-semibold">Unidad:</span>
                        <span className="text-white font-medium">{product.unit}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block font-semibold">Medida/Peso:</span>
                        <span className="text-white font-medium">{product.weight}</span>
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs font-mono text-gray-400">
                        Especificación Industrial
                      </span>
                      <button
                        onClick={(e) => handleAddQuote(e, product)}
                        className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                          isAdded
                            ? 'bg-emerald-500 text-white'
                            : 'bg-white/5 text-white hover:bg-amber-500/20 hover:text-amber-400 border border-white/10'
                        }`}
                        data-cursor-text={isAdded ? "Añadido" : "Añadir"}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 animate-bounce" />
                            <span>¡Agregado!</span>
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-3.5 h-3.5" />
                            <span>Cotizar</span>
                          </>
                        )}
                      </button>
                    </div>

                  </div>

                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-brand-primary/10 rounded-2xl border border-white/5"
          >
            <HelpCircle className="w-12 h-12 text-gray-500 mx-auto mb-3" />
            <p className="font-display text-lg font-semibold text-white">No se encontraron productos</p>
            <p className="text-gray-400 text-xs mt-1 max-w-sm mx-auto">
              Intenta buscar por otro término o selecciona otra categoría en el menú de arriba.
            </p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Restablecer Filtros
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Ficha Técnica de Producto (Lightbox/Drawer) */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop Blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 50, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-4xl bg-[#0A0A0A] border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-none"
            >
              
              {/* Close button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 text-gray-400 hover:text-white hover:bg-black/90 transition-all border border-white/5 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column: Image with overlays */}
              <div className="relative w-full md:w-1/2 h-56 md:h-auto bg-black/40">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/90 via-black/40 to-transparent" />
                
                <div className="absolute bottom-6 left-6 pr-6">
                  <span className="text-[10px] font-mono font-bold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20 uppercase tracking-widest block w-max mb-2">
                    {selectedProduct.categoryLabel}
                  </span>
                  <h3 className="font-display font-bold text-2xl text-white">
                    {selectedProduct.name}
                  </h3>
                </div>
              </div>

              {/* Right Column: Specifications Detail */}
              <div className="w-full md:w-1/2 p-6 md:p-8 overflow-y-auto max-h-[50vh] md:max-h-[80vh] space-y-6">
                
                {/* Description */}
                <div>
                  <h5 className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-1.5">
                    Descripción de Obra
                  </h5>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {selectedProduct.longDescription}
                  </p>
                </div>

                {/* Technical Specifications Grid */}
                <div>
                  <h5 className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <FileCheck className="w-4 h-4 text-amber-500" />
                    Ficha Técnica e Ingeniería
                  </h5>
                  <div className="grid grid-cols-1 gap-2 bg-white/5 p-4 rounded-xl border border-white/5">
                    {selectedProduct.specifications.map((spec, idx) => (
                      <div key={idx} className="flex justify-between items-center py-1.5 border-b border-white/5 last:border-b-0 text-xs">
                        <span className="text-gray-400 font-sans">{spec.label}</span>
                        <span className="text-white font-mono font-semibold text-right">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Additional Info Cards */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                    <span className="text-gray-400 block font-sans">Empaque de Despacho:</span>
                    <span className="text-white font-mono font-bold block mt-0.5">{selectedProduct.unit}</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                    <span className="text-gray-400 block font-sans">Peso Promedio:</span>
                    <span className="text-white font-mono font-bold block mt-0.5">{selectedProduct.weight}</span>
                  </div>
                </div>

                {/* Certifications and Price Indicator */}
                <div className="flex flex-col sm:flex-row items-center gap-3 justify-between border-t border-white/10 pt-6">
                  {selectedProduct.certified && (
                    <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Certificado: {selectedProduct.certificationName}</span>
                    </div>
                  )}

                  {selectedProduct.priceEstimate && (
                    <div className="text-xs text-gray-400 font-mono">
                      Ref: <span className="text-white font-bold">{selectedProduct.priceEstimate}</span>
                    </div>
                  )}
                </div>

                {/* Action CTA */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={(e) => {
                      onAddProductToQuote(selectedProduct.name);
                      setSelectedProduct(null);
                    }}
                    className="flex-1 bg-amber-500 hover:bg-amber-400 text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Añadir a mi Presupuesto</span>
                  </button>
                  <a
                    href={`https://wa.me/528183002900?text=Hola,%20quisiera%20solicitar%20la%20ficha%20t%C3%A9cnica%20y%20cotizaci%C3%B3n%20formal%20del%20producto:%20${encodeURIComponent(selectedProduct.name)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white rounded-xl border border-white/10 transition-colors cursor-pointer"
                    title="Descargar Ficha Técnica PDF"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
