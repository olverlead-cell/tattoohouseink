import React from 'react';
import { FadeIn } from './FadeIn.tsx';
import { MapPin, ExternalLink } from 'lucide-react';
import { useCmsData } from '../context/CmsContext.tsx';

interface LocationSectionProps {
  onOpenContact?: () => void;
}

export const LocationSection: React.FC<LocationSectionProps> = () => {
  const { cmsData } = useCmsData();
  const studio = cmsData.studio;
  const socialLinks = (cmsData.socialLinks || []).filter(
    (social: any) => social.enabled !== false && social.enabled !== 'false'
  );

  const getSocialIcon = (id: string) => {
    switch (id) {
      case 'instagram':
        return (
          <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
          </svg>
        );
      case 'whatsapp':
        return (
          <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/>
            <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>
          </svg>
        );
      case 'telegram':
        return (
          <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"/>
            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        );
      case 'twitter':
        return (
          <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4l11.733 16h4.267l-11.733 -16z"/>
            <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/>
          </svg>
        );
      case 'facebook':
        return (
          <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
          </svg>
        );
      case 'youtube':
      default:
        return (
          <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/>
            <polygon points="10 15 15 12 10 9 10 15" fill="currentColor"/>
          </svg>
        );
    }
  };

  return (
    <section
      id="ubicacion"
      className="py-10 sm:py-14 bg-[#0C0C0C] text-[#D7E2EA] rounded-t-[28px] sm:rounded-t-[36px] relative z-30 px-4 sm:px-8 w-full flex flex-col justify-center overflow-hidden select-none border-t border-white/5"
    >
      <div className="max-w-5xl mx-auto w-full">
        {/* Section Header */}
        <FadeIn delay={0.05} className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white leading-tight">
            CONTACTO &amp; UBICACIÓN
          </h2>
        </FadeIn>

        {/* Two-Column Side-by-Side Grid: Single compact view */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-center">
          {/* Left Column: Social Media list */}
          <div className="w-full flex flex-col gap-1.5 sm:gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center justify-between p-2 sm:p-2.5 rounded-xl bg-[#121316] border border-white/10 ${social.color} transition-all duration-200 hover:bg-[#181a20]`}
              >
                {/* Left: Icon inside rounded square + Name & description */}
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-white shrink-0 group-hover:scale-105 group-hover:border-white/25 transition-transform duration-200">
                    {getSocialIcon(social.id)}
                  </div>
                  <div className="flex items-center min-w-0">
                    <span className="text-xs sm:text-sm font-bold text-white tracking-wide truncate group-hover:text-white">
                      {social.name}
                    </span>
                  </div>
                </div>

                {/* Right: Capsule badge with handle / CTA */}
                <div className="ml-2 shrink-0 flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 group-hover:bg-white group-hover:text-black group-hover:border-white transition-all duration-200">
                  <span className="text-[9px] sm:text-[11px] font-medium text-[#D7E2EA]/80 group-hover:text-black transition-colors duration-200">
                    {social.handle}
                  </span>
                  <svg
                    className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#D7E2EA]/50 group-hover:text-black group-hover:translate-x-0.5 transition-all duration-200"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7"/>
                    <polyline points="7 7 17 7 17 17"/>
                  </svg>
                </div>
              </a>
            ))}
          </div>

          {/* Right Column: Google Map Container */}
          <div className="w-full">
            <div className="bg-[#121316] border border-white/10 rounded-2xl overflow-hidden shadow-xl relative">
              {/* Top Bar of Map Box */}
              <div className="p-2 sm:p-2.5 border-b border-white/10 flex items-center justify-between gap-2 bg-[#15171C]">
                <div className="flex items-center gap-1.5 min-w-0">
                  <MapPin className="w-3.5 h-3.5 text-white/80 shrink-0" />
                  <span className="text-[11px] sm:text-xs font-bold text-white truncate">
                    {studio.address}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(studio.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Abrir en Google Maps"
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.08] hover:bg-white hover:text-black border border-white/10 text-white text-[9px] font-medium transition-all"
                  >
                    <span>Abrir en Maps</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>

              {/* Styled Enlarged Interactive Map Container */}
              <div className="relative w-full h-[190px] sm:h-[250px] md:h-[300px] lg:h-[340px] bg-[#1a1c23] overflow-hidden">
                <iframe
                  title="Studio Location Map"
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                    filter: 'invert(90%) hue-rotate(180deg) contrast(1.1)',
                  }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  src={
                    studio.mapEmbedUrl ||
                    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.3081994228687!2d-70.63373762500862!3d-33.44127609704128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662c582f2e21ad5%3A0x5485b02f3660377a!2sRancagua%200105%2C%20Providencia%2C%20Regi%C3%B3n%20Metropolitana%2C%20Chile!5e0!3m2!1ses-419!2sve!4v1793753466243!5m2!1ses-419!2sve'
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
