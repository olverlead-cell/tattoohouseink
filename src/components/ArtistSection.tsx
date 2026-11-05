import React from 'react';
import { FadeIn } from './FadeIn.tsx';
import { useCmsData } from '../context/CmsContext.tsx';

interface ArtistSectionProps {
  onOpenBooking?: () => void;
}

export const ArtistSection: React.FC<ArtistSectionProps> = ({
  onOpenBooking,
}) => {
  const { cmsData } = useCmsData();
  const artistName = cmsData?.studio?.artist || 'Darian';
  const artistPhotoUrl = '/assets/aistudio/SaveClip.App_796497694_18008565593966503_2249799808888273914_n_85317072.jpg';
  const whatsappUrl = `https://wa.me/${(cmsData?.studio?.whatsapp || '56956295010').replace(/\D/g, '')}?text=${encodeURIComponent(`¡Hola ${artistName}! Me gustaría consultar por disponibilidad y agendar una sesión en el estudio.`)}`;

  return (
    <section id="artista" className="relative py-10 sm:py-14 bg-[#0C0C0C] text-[#D7E2EA] overflow-hidden border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-900/10 blur-[130px] rounded-full pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-900/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <FadeIn delay={0.05}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white leading-tight [text-wrap:balance]">
              El Artista <span className="text-[#8B9DAF]">&amp; La Filosofía</span>
            </h2>
          </FadeIn>
        </div>

        {/* 2-Column Grid: Image on Left, Content on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Artist Photo */}
          <div className="lg:col-span-5 flex justify-center">
            <FadeIn delay={0.1} className="w-full max-w-md">
              <div className="relative group rounded-3xl overflow-hidden border border-white/15 bg-[#141519] shadow-2xl transition-all duration-500 hover:border-white/30">
                {/* Glow ring */}
                <div className="absolute -inset-0.5 bg-gradient-to-tr from-purple-600/20 via-transparent to-blue-500/20 rounded-3xl opacity-50 blur-sm pointer-events-none" />

                <div className="relative aspect-[9/14] sm:aspect-[4/5] lg:aspect-[9/13] w-full overflow-hidden bg-black">
                  <img
                    src={artistPhotoUrl}
                    alt={`${artistName} tatuando en estudio privado`}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 brightness-[0.98] contrast-[1.05]"
                    loading="lazy"
                  />
                  {/* Subtle edge vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Descriptions & Action CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <FadeIn delay={0.15}>
              <div className="space-y-6 text-left">
                {/* Title */}
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
                    Sobre los Tatuajes
                  </h3>
                  <div className="w-12 h-1 bg-[#8B9DAF] mt-2 rounded-full" />
                </div>

                {/* Main Descriptive Paragraph */}
                <p className="text-xs sm:text-sm md:text-base text-[#D7E2EA]/90 leading-relaxed font-normal">
                  El tatuaje, expresión cultural que tiene milenios de antigüedad, es una decoración corporal permanente de la piel. La realización de un tatuaje consiste básicamente en la inserción intradérmica (en el interior de la piel) de un producto o pigmento que contiene colorantes e ingredientes auxiliares insolubles, mediante inyección directa del pigmento con aguja, quedando finalmente como un dibujo indeleble.
                </p>

                {/* Studio Philosophy Paragraph */}
                <p className="text-xs sm:text-sm text-[#D7E2EA]/75 leading-relaxed font-light">
                  En nuestro estudio en Providencia, cada proyecto se concibe como una obra personalizada e irrepetible. Empleamos exclusivamente agujas quirúrgicas de grado médico 100% descartables, pigmentos veganos certificados y un protocolo riguroso de higiene para garantizar que tu experiencia sea cómoda, segura y con una cicatrización impecable.
                </p>

                {/* Call to Action Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  {onOpenBooking && (
                    <button
                      type="button"
                      onClick={onOpenBooking}
                      className="px-6 py-3 rounded-xl bg-white text-[#0C0C0C] hover:bg-[#D7E2EA] font-bold text-xs uppercase tracking-wider transition-all shadow-lg active:scale-95 cursor-pointer text-center"
                    >
                      Agendar Cita en Estudio
                    </button>
                  )}

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-xl bg-[#141519] hover:bg-[#1f2127] text-white border border-white/20 font-bold text-xs uppercase tracking-wider transition-all active:scale-95 text-center"
                  >
                    Consultar por WhatsApp
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArtistSection;
