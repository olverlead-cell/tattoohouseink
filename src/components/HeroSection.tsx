import React from 'react';
import { FadeIn } from './FadeIn.tsx';
import { useCmsData } from '../context/CmsContext.tsx';

interface HeroSectionProps {
  onOpenContact?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContact }) => {
  const { cmsData } = useCmsData();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] w-full flex flex-col justify-start sm:justify-center items-center text-center overflow-hidden select-none px-4 pt-7 sm:pt-12 pb-8"
    >
      {/* Full-bleed background studio photo */}
      <div className="absolute inset-0 z-0">
        <img
          src={
            cmsData.hero.heroImage && !cmsData.hero.heroImage.includes('unsplash.com')
              ? cmsData.hero.heroImage
              : '/assets/aistudio/SaveClip.App_635143990_18379337440093404_3445523675989425594_n_70506e36.jpg'
          }
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/assets/aistudio/SaveClip.App_635143990_18379337440093404_3445523675989425594_n_70506e36.jpg';
          }}
          alt={`${cmsData.studio.name} estudio de tatuajes y artista en sesión`}
          className="w-full h-full object-cover object-[center_35%] brightness-95 contrast-105"
          loading="eager"
        />
        {/* Subtle cinematic gradient for high text readability while enhancing the aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-black/40 to-black/55" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Center Hero Content Block - Intermediate vertical midpoint on mobile */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center justify-center mt-8 sm:my-auto px-2">
        <FadeIn delay={0.05} className="flex flex-col items-center">
          {/* Logo badge between upper boundary and title, 1/3 of the horizontal page size */}
          <div className="mb-3.5 sm:mb-6 flex justify-center">
            <img
              src="/assets/aistudio/WhatsApp_Image_202343434_5fe7080f.jpeg"
              alt="Tattoo House Ink Chile"
              className="w-[33.333vw] max-w-[260px] min-w-[110px] aspect-square rounded-full object-cover border-2 border-white/25 shadow-[0_0_35px_rgba(0,0,0,0.85)]"
            />
          </div>

          {/* Main Headline in White & Steel Blue */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[6.5rem] font-black uppercase tracking-tight text-white leading-tight sm:leading-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] [text-wrap:balance]">
            {cmsData.hero.titleMain} <span className="text-[#8B9DAF]">{cmsData.hero.titleAccent}</span>
          </h1>

          {/* Subtitle Description */}
          <p className="text-xs sm:text-sm md:text-base text-white/90 font-normal max-w-2xl mx-auto mt-3 sm:mt-5 leading-relaxed px-2 [text-wrap:balance] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            {cmsData.hero.subtitle}
          </p>

          {/* Quick Action CTAs */}
          <div className="mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
            <button
              type="button"
              onClick={() => scrollToSection('trabajos')}
              className="min-h-[44px] px-6 py-2.5 rounded-xl bg-white text-[#0C0C0C] font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#D7E2EA] transition-all cursor-pointer shadow-lg active:scale-95"
            >
              Tatuajes
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('estilos')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm uppercase tracking-wider border border-white/20 transition-all cursor-pointer active:scale-95 backdrop-blur-xs"
            >
              Ver Estilos
            </button>
          </div>

          {/* Small Phone Scroll Indicator (Transparent Gray, Non-interactive, Static Phone with Gliding Touch Scroll) */}
          <div
            aria-hidden="true"
            className="mt-6 sm:mt-7 flex flex-col items-center justify-center pointer-events-none select-none text-white/30"
          >
            <div className="relative flex flex-col items-center">
              <svg
                className="w-5 h-8 sm:w-6 sm:h-9"
                viewBox="0 0 24 38"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* Static Smartphone outline */}
                <rect x="2.5" y="2.5" width="19" height="33" rx="4.5" />
                {/* Top speaker notch */}
                <line x1="9.5" y1="5.5" x2="14.5" y2="5.5" strokeWidth="1.2" />

                {/* Subtle vertical scroll track on screen */}
                <line
                  x1="12"
                  y1="11"
                  x2="12"
                  y2="27"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="1.5 2.5"
                  opacity="0.25"
                />

                {/* Animated gliding scroll thumb / touch silhouette moving upward (natural touchscreen scroll) */}
                <rect
                  x="10.5"
                  y="22"
                  width="3"
                  height="6"
                  rx="1.5"
                  fill="currentColor"
                  stroke="none"
                >
                  <animate
                    attributeName="y"
                    values="22; 10"
                    dur="1.7s"
                    repeatCount="indefinite"
                    keyTimes="0; 1"
                    keySplines="0.4 0 0.2 1"
                    calcMode="spline"
                  />
                  <animate
                    attributeName="opacity"
                    values="0; 0.95; 0.9; 0"
                    dur="1.7s"
                    repeatCount="indefinite"
                    keyTimes="0; 0.2; 0.8; 1"
                  />
                </rect>
              </svg>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default HeroSection;
