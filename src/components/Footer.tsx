import React from 'react';
import { FadeIn } from './FadeIn.tsx';
import { ArrowUp } from 'lucide-react';
import { useCmsData } from '../context/CmsContext.tsx';

interface FooterProps {
  onOpenContact?: () => void;
}

const SCHEDULE = [
  { day: 'Lunes', hours: '9:30 - 17:00' },
  { day: 'Martes', hours: '9:30 - 20:00' },
  { day: 'Miércoles', hours: '9:30 - 20:00' },
  { day: 'Jueves', hours: '9:30 - 20:00' },
  { day: 'Viernes', hours: '9:30 - 20:00' },
  { day: 'Sábado', hours: '10:00 - 21:00' },
  { day: 'Domingo', hours: 'CERRADO', isClosed: true },
];

export const Footer: React.FC<FooterProps> = ({ onOpenContact }) => {
  const { cmsData } = useCmsData();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="footer" className="bg-[#08080A] border-t border-white/10 pt-10 pb-24 md:pb-8 px-4 sm:px-8 text-[#E2E8F0] select-none relative z-30">
      {/* 1. Horario del Estudio - Ubicado antes de la barra de navegación del footer */}
      <div className="max-w-xs sm:max-w-sm mx-auto mb-10 pointer-events-none select-none">
        <h4 className="text-center text-[11px] font-mono uppercase tracking-[0.2em] text-[#8B9DAF] mb-3">
          Horario del Estudio
        </h4>
        <div className="space-y-1.5 text-[11px] sm:text-xs text-white/80">
          {SCHEDULE.map((item) => (
            <div
              key={item.day}
              className="flex justify-between items-center py-1 border-b border-white/5"
            >
              <span className="text-white/50 font-medium">{item.day}</span>
              <span
                className={`font-mono ${
                  item.isClosed ? 'text-red-400/80 font-bold' : 'text-white/90'
                }`}
              >
                {item.hours}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Elemento seleccionado: Logo, Enlaces de Navegación y Botón Subir (Después del horario) */}
      <div className="max-w-5xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <FadeIn delay={0}>
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <button
              onClick={scrollToTop}
              className="text-left font-black tracking-wider uppercase text-2xl sm:text-3xl text-white hover:opacity-90 transition-opacity cursor-pointer flex items-center gap-0.5"
              aria-label={`${cmsData.studio.name} Volver arriba`}
            >
              <span className="text-white">{cmsData.hero.titleMain}</span>
              {cmsData.hero.titleAccent && (
                <span className="text-[#8B9DAF] ml-1">{cmsData.hero.titleAccent}</span>
              )}
            </button>
            <span className="text-[11px] text-white/50 font-light mt-0.5">
              estudio profesional de tatuajes en Avenida Rancagua 0157, Providencia, Santiago, Chile
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 text-xs font-medium uppercase tracking-wider text-[#E2E8F0]/70">
            <button
              onClick={() => scrollToSection('estilos')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Estilos
            </button>
            <button
              onClick={() => scrollToSection('trabajos')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Portafolio
            </button>
            <button
              onClick={() => scrollToSection('artista')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Artista
            </button>
            <button
              onClick={() => scrollToSection('ubicacion')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Contacto
            </button>
            <button
              onClick={onOpenContact}
              className="hover:text-[#8B9DAF] transition-colors cursor-pointer text-white font-semibold"
            >
              Agendar Cita
            </button>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-wider text-[#E2E8F0]/80 hover:border-[#8B9DAF] hover:text-white hover:bg-white/10 transition-all cursor-pointer"
          >
            <span>Subir</span>
            <ArrowUp className="w-3 h-3 text-[#8B9DAF]" />
          </button>
        </FadeIn>
      </div>

      {/* 3. Copyright */}
      <div className="max-w-5xl mx-auto mt-6 pt-4 border-t border-white/5 flex items-center justify-center text-[11px] text-[#E2E8F0]/40 font-light text-center">
        <p>© {new Date().getFullYear()} {cmsData.studio.name} — Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
