import React from 'react';
import { Calendar, MessageSquare } from 'lucide-react';
import { useCmsData } from '../context/CmsContext.tsx';

interface MobileBottomBarProps {
  onOpenBooking: () => void;
  isHidden?: boolean;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({
  onOpenBooking,
  isHidden = false,
}) => {
  const { cmsData } = useCmsData();

  if (isHidden) return null;

  const studioPhone = cmsData.studio.whatsapp || cmsData.studio.phone || '34600123456';
  const cleanPhone = studioPhone.replace(/\D/g, '') || '34600123456';
  const defaultWaMessage = encodeURIComponent(
    `¡Hola ${cmsData.studio.name}! Me gustaría consultar por disponibilidad para una sesión de tatuaje.`
  );
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${defaultWaMessage}`;

  return (
    <aside
      aria-label="Acciones rápidas de contacto"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#0A0A0C]/95 backdrop-blur-md border-t border-white/10 px-3.5 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(0,0,0,0.8)]"
    >
      <div className="max-w-md mx-auto flex items-center gap-2.5">
        {/* WhatsApp Direct Action Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-h-[46px] px-3 py-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-600 active:scale-[0.98] text-white flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-wider transition-all shadow-md border border-emerald-500/30 text-center"
          aria-label="Contactar por WhatsApp directamente"
        >
          <svg
            className="w-4 h-4 shrink-0 fill-current"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.54 1.771.82 2.791.82 3.182 0 5.768-2.587 5.768-5.766.001-3.187-2.575-5.806-5.768-5.806zm7.747 5.765c-.001 4.275-3.479 7.753-7.747 7.753-1.328 0-2.571-.346-3.659-.953l-4.072 1.068 1.087-3.974c-.71-1.16-1.103-2.523-1.103-3.894 0-4.276 3.478-7.754 7.747-7.754 4.27 0 7.747 3.477 7.747 7.754z" />
          </svg>
          <span className="truncate">WhatsApp</span>
        </a>

        {/* Primary Booking & Quote Action Button */}
        <button
          type="button"
          onClick={onOpenBooking}
          className="flex-[1.4] min-h-[46px] px-3.5 py-2 rounded-xl bg-white hover:bg-neutral-100 active:scale-[0.98] text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg text-center cursor-pointer border border-white"
          aria-label="Ver calendario y agendar cita"
        >
          <Calendar className="w-4 h-4 text-black shrink-0" />
          <span className="truncate">Reservar Cita</span>
        </button>
      </div>
    </aside>
  );
};

export default MobileBottomBar;
