import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, User, Mail } from 'lucide-react';
import { QuoteDetails } from '../types/index.ts';
import { useCmsData } from '../context/CmsContext.tsx';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuote?: QuoteDetails | null;
  mode?: 'booking' | 'quote';
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialQuote,
  mode = 'booking',
}) => {
  const { cmsData, submitAppointment } = useCmsData();

  // Form Fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [style, setStyle] = useState(initialQuote?.style || 'Realismo');
  const [placement, setPlacement] = useState(initialQuote?.placement || 'Brazo / Pierna');
  const [size, setSize] = useState(initialQuote?.size || 'Mediano (5 - 15 cm)');
  const [preferredDate, setPreferredDate] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(true);

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync initialQuote if passed
  useEffect(() => {
    if (initialQuote) {
      if (initialQuote.style) setStyle(initialQuote.style);
      if (initialQuote.placement) setPlacement(initialQuote.placement);
      if (initialQuote.size) setSize(initialQuote.size);
    }
  }, [initialQuote]);

  // Tomorrow formatted as min date for input
  const tomorrowStr = React.useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }, []);

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPreferredDate('');
    setIsSubmitting(false);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !agreedTerms || isSubmitting) return;

    setIsSubmitting(true);

    try {
      const parts = fullName.trim().split(' ');
      const firstName = parts[0] || '';
      const lastName = parts.slice(1).join(' ') || '';

      const res = await submitAppointment({
        firstName,
        lastName,
        phone: 'WhatsApp directo',
        email,
        date: preferredDate || 'A coordinar',
        slot: 'Por definir con el artista',
        style,
        size,
        placement,
        message: '',
        estimatedPrice: initialQuote?.priceRange || 'A consultar en estudio',
      });

      const artistName = cmsData?.studio?.artist || 'Darian';
      const cleanStudioNumber = (cmsData?.studio?.whatsapp || cmsData?.studio?.phone || '56956295010').replace(/\D/g, '') || '56956295010';
      const isQuote = mode === 'quote';

      // Clean natural date representation
      const formattedDate = preferredDate 
        ? new Date(preferredDate + 'T12:00:00').toLocaleDateString('es-CL', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          })
        : 'Flexible / A coordinar';

      const headerText = isQuote
        ? `¡Hola ${artistName}! Te escribo desde la página web de tattohouseink para cotizar un tatuaje:\n\n`
        : `¡Hola ${artistName}! Te escribo desde la página web de tattohouseink para agendar una cita en tu estudio:\n\n`;

      const closingText = isQuote
        ? `\n¿Podrías darme un valor estimado para este trabajo en tu estudio? ¡Muchas gracias!`
        : `\nQuedo atento a tu respuesta para confirmar disponibilidad en tu estudio. ¡Muchas gracias!`;

      let messageBody =
        headerText +
        `- Nombre: ${fullName.trim()}\n` +
        `- Estilo: ${style}\n` +
        `- Zona del cuerpo: ${placement}\n` +
        `- Tamaño aproximado: ${size}\n` +
        `- Fecha preferida: ${formattedDate}\n`;

      if (email.trim()) {
        messageBody += `- Email: ${email.trim()}\n`;
      }

      messageBody += closingText;

      const waText = encodeURIComponent(messageBody);

      const targetWhatsappUrl = res.whatsappUrl || `https://wa.me/${cleanStudioNumber}?text=${waText}`;

      // Open WhatsApp directly
      const link = document.createElement('a');
      link.href = targetWhatsappUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Close modal directly without intermediate window
      handleReset();
    } catch (err) {
      console.warn('[BookingModal] Error submitting:', err);
      // Fallback direct WhatsApp opening even in case of error
      const artistName = cmsData?.studio?.artist || 'Darian';
      const isQuote = mode === 'quote';
      const cleanStudioNumber = (cmsData?.studio?.whatsapp || cmsData?.studio?.phone || '56956295010').replace(/\D/g, '') || '56956295010';
      const fallbackUrl = `https://wa.me/${cleanStudioNumber}?text=${encodeURIComponent(
        isQuote
          ? `¡Hola ${artistName}! Te escribo desde la página web de tattohouseink para cotizar un tatuaje:\n\n` +
            `- Nombre: ${fullName.trim()}\n` +
            `- Estilo: ${style}\n` +
            `- Zona del cuerpo: ${placement}\n` +
            `- Tamaño: ${size}\n` +
            `- Fecha preferida: ${preferredDate || 'Flexible / A coordinar'}\n` +
            `\n¿Podrías darme un valor estimado para este trabajo en tu estudio? ¡Muchas gracias!`
          : `¡Hola ${artistName}! Te escribo desde la página web de tattohouseink para agendar una cita en tu estudio:\n\n` +
            `- Nombre: ${fullName.trim()}\n` +
            `- Estilo: ${style}\n` +
            `- Zona del cuerpo: ${placement}\n` +
            `- Tamaño: ${size}\n` +
            `- Fecha preferida: ${preferredDate || 'Flexible / A coordinar'}\n` +
            `\nQuedo atento a tu respuesta para confirmar disponibilidad en tu estudio. ¡Muchas gracias!`
      )}`;
      const link = document.createElement('a');
      link.href = fallbackUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      handleReset();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleReset}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl bg-[#111215] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.95)] z-10 my-auto text-[#D7E2EA] max-h-[92vh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleReset}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-full bg-white/5 hover:bg-white/15 text-white/70 hover:text-white transition-colors cursor-pointer border border-white/10"
              aria-label="Cerrar modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              {/* Header */}
              <div className="mb-6 pr-8 text-left">
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
                  {mode === 'quote' ? 'Cotizar' : 'Reservar Cita'}
                </h3>
              </div>

              {/* Booking Form */}
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                {/* Nombre */}
                <div>
                  <label className="block text-xs uppercase font-medium tracking-wider text-[#D7E2EA]/80 mb-1 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#8B9DAF]" />
                    <span>Nombre y Apellido *</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ej. Martín Rojas"
                    className="w-full bg-[#18191E] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-white/20 focus:outline-none focus:border-white transition-colors"
                  />
                </div>

                {/* Fila 2: Email y Fecha Preferida */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs uppercase font-medium tracking-wider text-[#D7E2EA]/80 mb-1 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#8B9DAF]" />
                      <span>Email (Opcional)</span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@email.com"
                      className="w-full bg-[#18191E] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-white/20 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs uppercase font-medium tracking-wider text-[#D7E2EA]/80 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#8B9DAF]" />
                        <span>Fecha Preferida (Opcional)</span>
                      </label>
                      {preferredDate && (
                        <button
                          type="button"
                          onClick={() => setPreferredDate('')}
                          className="text-[10px] text-[#8B9DAF] hover:text-white transition-colors uppercase tracking-wider cursor-pointer"
                        >
                          Borrar
                        </button>
                      )}
                    </div>
                    <input
                      type="date"
                      min={tomorrowStr}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-[#18191E] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-white/20 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                </div>

                {/* Fila 3: Estilo, Zona y Tamaño */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs uppercase font-medium tracking-wider text-[#D7E2EA]/80 mb-1">
                      Estilo
                    </label>
                    <select
                      value={style}
                      onChange={(e) => setStyle(e.target.value)}
                      className="w-full bg-[#18191E] border border-white/10 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-white transition-colors cursor-pointer"
                    >
                      {(cmsData?.styles || []).map((s) => (
                        <option key={s.id} value={s.name} className="bg-[#18191E] text-white">
                          {s.name}
                        </option>
                      ))}
                      <option value="Otro / Por definir" className="bg-[#18191E] text-white">Otro / Por definir</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-medium tracking-wider text-[#D7E2EA]/80 mb-1">
                      Zona del Cuerpo
                    </label>
                    <select
                      value={placement}
                      onChange={(e) => setPlacement(e.target.value)}
                      className="w-full bg-[#18191E] border border-white/10 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-white transition-colors cursor-pointer"
                    >
                      <option value="Brazo / Antebrazo" className="bg-[#18191E] text-white">Brazo / Antebrazo</option>
                      <option value="Pierna / Pantorrilla" className="bg-[#18191E] text-white">Pierna / Pantorrilla</option>
                      <option value="Pecho / Clavícula" className="bg-[#18191E] text-white">Pecho / Clavícula</option>
                      <option value="Espalda" className="bg-[#18191E] text-white">Espalda</option>
                      <option value="Mano / Muñeca" className="bg-[#18191E] text-white">Mano / Muñeca</option>
                      <option value="Costillas / Flanco" className="bg-[#18191E] text-white">Costillas / Flanco</option>
                      <option value="Cuello" className="bg-[#18191E] text-white">Cuello</option>
                      <option value="Otra zona" className="bg-[#18191E] text-white">Otra zona</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-medium tracking-wider text-[#D7E2EA]/80 mb-1">
                      Tamaño Aprox.
                    </label>
                    <select
                      value={size}
                      onChange={(e) => setSize(e.target.value)}
                      className="w-full bg-[#18191E] border border-white/10 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-white transition-colors cursor-pointer"
                    >
                      <option value="Pequeño (< 5 cm)" className="bg-[#18191E] text-white">Pequeño (&lt; 5 cm)</option>
                      <option value="Mediano (5 - 15 cm)" className="bg-[#18191E] text-white">Mediano (5 - 15 cm)</option>
                      <option value="Grande (15 - 30 cm)" className="bg-[#18191E] text-white">Grande (15 - 30 cm)</option>
                      <option value="Manga / Espalda Completa" className="bg-[#18191E] text-white">Manga / Espalda</option>
                    </select>
                  </div>
                </div>

                {/* Términos y bioseguridad */}
                <div className="flex items-start gap-2 pt-1 text-[11px] text-white/60">
                  <input
                    id="terms-check"
                    type="checkbox"
                    checked={agreedTerms}
                    onChange={(e) => setAgreedTerms(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded accent-white cursor-pointer"
                  />
                  <label htmlFor="terms-check" className="cursor-pointer select-none leading-tight">
                    Acepto el protocolo de higiene y bioseguridad del estudio en Providencia, Santiago.
                  </label>
                </div>

                {/* Botón Enviar Directo a WhatsApp */}
                <div className="pt-3">
                  <button
                    type="submit"
                    disabled={!fullName.trim() || !agreedTerms || isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-white text-[#0C0C0C] hover:bg-[#D7E2EA] font-bold text-xs uppercase tracking-wider transition-all shadow-lg active:scale-98 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Abriendo WhatsApp...</span>
                    ) : (
                      <>
                        <svg className="w-4 h-4 text-emerald-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/>
                          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>
                        </svg>
                        <span>{mode === 'quote' ? 'Confirmar Cotización por WhatsApp' : 'Confirmar Solicitud por WhatsApp'}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
