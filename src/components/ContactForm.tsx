/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, CheckCircle, FileSpreadsheet, Truck, ArrowRight, X } from 'lucide-react';

interface ContactFormProps {
  quoteCart: string[];
  onRemoveCartItem: (index: number) => void;
  onClearCart: () => void;
}

export default function ContactForm({ quoteCart, onRemoveCartItem, onClearCart }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('Residencial');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [generatedTicket, setGeneratedTicket] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) return;

    setIsSubmitting(true);

    // Simulate enterprise quote routing
    setTimeout(() => {
      const ticketNum = `ATLAS-2026-${Math.floor(100000 + Math.random() * 900000)}`;
      setGeneratedTicket(ticketNum);
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1500);
  };

  const handleWhatsAppDirect = () => {
    const cartText = quoteCart.length > 0 
      ? `\n\n*Materiales solicitados:*\n${quoteCart.map((item, i) => `${i+1}. ${item}`).join('\n')}`
      : '';
    
    const messageTemplate = `Hola Grupo Atlas. Mi nombre es *${name || 'Cliente'}*, correo: ${email || 'No proporcionado'}, cel: ${phone || 'No proporcionado'}. Estoy interesado en una cotización de tipo *${projectType}* para un proyecto.${cartText}\n\n*Mensaje:* ${message || 'Solicito asesoría técnica y precios actualizados.'}`;
    
    const encoded = encodeURIComponent(messageTemplate);
    window.open(`https://wa.me/528183002900?text=${encoded}`, '_blank');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
      
      {/* Columna Izquierda: Información Corporativa */}
      <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-brand-primary/40 backdrop-blur-md border border-white/5 rounded-3xl p-8 md:p-10">
        
        <div className="space-y-6">
          <div>
            <span className="text-amber-500 font-mono text-xs font-semibold tracking-widest uppercase block mb-1">
              Atención Corporativa Nacional
            </span>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-white">
              Contacto de <span className="text-amber-500">Acero</span>
            </h3>
            <p className="text-gray-400 text-xs md:text-sm mt-2 leading-relaxed">
              Nuestras oficinas centrales están ubicadas en el corazón industrial de Monterrey, listos para despachar varillas, cementos y tuberías a cualquier rincón de México de forma directa.
            </p>
          </div>

          {/* Listado de Contacto Físico */}
          <div className="space-y-5 pt-4">
            
            <div className="flex items-start gap-4">
              <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-500 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h5 className="font-sans font-bold text-sm text-white">Oficinas Corporativas</h5>
                <p className="text-gray-400 text-xs mt-1">
                  Av. Constitución 400, Centro, 64000 Monterrey, N.L., México.
                </p>
                <span className="text-[10px] font-mono text-amber-400 mt-1 block">Rastreo satelital disponible</span>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-500 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h5 className="font-sans font-bold text-sm text-white">Línea de Ventas Directa</h5>
                <p className="text-gray-400 text-xs mt-1">
                  81-8300-2900 <span className="text-gray-500">(Lunes a Sábado)</span>
                </p>
                <p className="text-gray-400 text-xs">
                  800-ATLAS-OBRA <span className="text-gray-500">(Larga distancia sin costo)</span>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-500 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h5 className="font-sans font-bold text-sm text-white">Correos Electrónicos</h5>
                <p className="text-gray-400 text-xs mt-1">
                  ventas@grupoatlas.mx <span className="text-gray-500">(Cotizaciones formales)</span>
                </p>
                <p className="text-gray-400 text-xs">
                  proyectos@grupoatlas.mx <span className="text-gray-500">(Licitaciones y obra civil)</span>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/20 text-amber-500 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h5 className="font-sans font-bold text-sm text-white">Horarios de Despacho de Flota</h5>
                <p className="text-gray-400 text-xs mt-1">
                  Lunes a Viernes: 08:00 hrs – 18:00 hrs
                </p>
                <p className="text-gray-400 text-xs">
                  Sábado: 08:00 hrs – 14:00 hrs
                </p>
                <span className="text-[10px] font-mono text-emerald-400 mt-1 block">Entregas de concreto colado 24/7 programadas</span>
              </div>
            </div>

          </div>
        </div>

        {/* Coordenadas en Monterrey simulando Mapa */}
        <div className="bg-black/40 border border-white/5 rounded-2xl p-4 flex items-center justify-between text-xs font-mono">
          <div>
            <span className="text-gray-500 block">COORDENADAS HQ:</span>
            <span className="text-white font-semibold">25.6714° N, 100.3090° W</span>
          </div>
          <div className="text-right">
            <span className="text-gray-500 block">ZONA LOGÍSTICA:</span>
            <span className="text-amber-500 font-bold uppercase">Monterrey Centro</span>
          </div>
        </div>

      </div>

      {/* Columna Derecha: Formulario y Cotizador Integrado */}
      <div className="lg:col-span-7 bg-brand-primary/20 backdrop-blur-md border border-white/5 rounded-3xl p-8 md:p-10 flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {!submitSuccess ? (
            <motion.form
              key="contact-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              
              {/* Sección Carrito de Cotización */}
              <div className="bg-black/30 border border-white/10 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4 text-amber-500" />
                    <span className="font-display font-semibold text-white text-sm">
                      Lista de Cotización de Materiales ({quoteCart.length})
                    </span>
                  </div>
                  {quoteCart.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="text-xs font-mono text-red-400 hover:text-red-300 transition-colors"
                    >
                      Vaciar todo
                    </button>
                  )}
                </div>

                {quoteCart.length > 0 ? (
                  <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                    {quoteCart.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs bg-white/5 p-2 rounded-lg border border-white/5">
                        <span className="text-white font-sans font-medium">{item}</span>
                        <button
                          type="button"
                          onClick={() => onRemoveCartItem(idx)}
                          className="text-gray-400 hover:text-white p-1 hover:bg-white/10 rounded-full transition-all"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 text-xs text-gray-500 font-sans italic">
                    No has agregado materiales. Navega por el catálogo o usa el presupuestador inteligente para sumar partidas a tu solicitud.
                  </div>
                )}

                {quoteCart.length > 0 && (
                  <div className="bg-amber-500/10 border border-amber-500/20 px-3 py-2 rounded-lg text-[10px] text-amber-400 flex items-center gap-2">
                    <Truck className="w-3.5 h-3.5 animate-bounce shrink-0" />
                    <span>Se calcularán costos de flete directo según el tonelaje de estos productos.</span>
                  </div>
                )}
              </div>

              {/* Campos del Formulario */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono text-gray-400 block">Tu Nombre Completo *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Ing. Carlos Salinas"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-gray-400 block">Celular / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej. 81 8300 2900"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono text-gray-400 block">Correo Electrónico *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Ej. compras@constructora.com"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-gray-400 block">Tipo de Obra / Destino</label>
                  <select
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-all cursor-pointer"
                  >
                    <option value="Residencial" className="bg-[#0D111A]">Edificación Residencial / Vivienda</option>
                    <option value="Comercial" className="bg-[#0D111A]">Nave Industrial o Comercio</option>
                    <option value="Infraestructura" className="bg-[#0D111A]">Obra Pública / Infraestructura Estatal</option>
                    <option value="Distribucion" className="bg-[#0D111A]">Sub-distribución / Compra Mayorista</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-gray-400 block">Mensaje / Especificación adicional</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  placeholder="Ej. Requiero entrega programada de varilla para el próximo martes y cotización formal de cemento con flete a San Pedro Garza García..."
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-all resize-none"
                />
              </div>

              {/* Botones de acción del formulario */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-1/2 py-3.5 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl border border-white/10 flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
                  data-cursor-text="Envia Correo"
                >
                  <Send className="w-4 h-4 text-amber-500" />
                  <span>{isSubmitting ? 'Procesando...' : 'Cotizar Vía Correo'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppDirect}
                  className="w-full sm:w-1/2 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-amber-500/10 cursor-pointer"
                  data-cursor-text="Envia WhatsApp"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Cotizar en WhatsApp</span>
                </button>
              </div>

            </motion.form>
          ) : (
            <motion.div
              key="success-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-10 space-y-6 flex flex-col justify-center items-center h-full"
            >
              
              <div className="w-16 h-16 bg-emerald-500/15 rounded-full border border-emerald-500/30 flex items-center justify-center text-emerald-500 mb-2">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div>
                <h4 className="font-display text-2xl font-bold text-white">
                  ¡Solicitud de Cotización Recibida!
                </h4>
                <p className="text-gray-400 text-sm mt-2 max-w-md mx-auto">
                  Hemos generado tu ticket de cotización técnica. Tu perito y asesor de cuenta asignado te contactará en menos de 2 horas hábiles.
                </p>
              </div>

              {/* Recibo Técnico Simulada */}
              <div className="w-full max-w-sm bg-black/40 border border-white/10 rounded-2xl p-5 text-left text-xs font-mono space-y-3 relative overflow-hidden">
                <div className="absolute right-0 top-0 w-16 h-16 bg-amber-500/10 rotate-45 translate-x-8 translate-y-[-8px]" />
                
                <div className="border-b border-white/5 pb-2 flex justify-between">
                  <span className="text-gray-500">TICKET:</span>
                  <span className="text-amber-500 font-bold">{generatedTicket}</span>
                </div>

                <div className="space-y-1">
                  <div>
                    <span className="text-gray-500">SOLICITANTE:</span> <span className="text-white font-sans">{name}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">PROYECTO:</span> <span className="text-white font-sans">{projectType}</span>
                  </div>
                  {quoteCart.length > 0 && (
                    <div className="pt-2 border-t border-white/5">
                      <span className="text-gray-500 block mb-1">PRODUCTOS CARGADOS:</span>
                      <ul className="list-disc pl-4 space-y-1 text-gray-300 font-sans">
                        {quoteCart.map((item, idx) => (
                          <li key={idx} className="truncate">{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="border-t border-white/5 pt-2 flex justify-between text-[10px]">
                  <span className="text-gray-500">VIGENCIA:</span>
                  <span className="text-white font-bold">5 Días Naturales</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setSubmitSuccess(false);
                    onClearCart();
                    setName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="px-5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                >
                  Nueva Cotización
                </button>
                <button
                  onClick={handleWhatsAppDirect}
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Respaldar en WhatsApp</span>
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
