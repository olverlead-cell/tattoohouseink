/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback } from 'react';
import { CmsProvider, useCmsData } from './context/CmsContext.tsx';
import HeroSection from './components/HeroSection.tsx';
import MarqueeSection from './components/MarqueeSection.tsx';
import ProjectsSection, { ProjectData } from './components/ProjectsSection.tsx';
import ArtistSection from './components/ArtistSection.tsx';
import LocationSection from './components/LocationSection.tsx';
import BookingModal from './components/BookingModal.tsx';
import ProjectModal from './components/ProjectModal.tsx';
import ClientInfoModal, { InfoTopic } from './components/ClientInfoModal.tsx';
import Footer from './components/Footer.tsx';
import { QuoteDetails } from './types/index.ts';

function MainApp() {
  const { cmsData } = useCmsData();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'booking' | 'quote'>('booking');
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [activeQuote] = useState<QuoteDetails | null>(null);
  const [activeInfoTopic, setActiveInfoTopic] = useState<InfoTopic>(null);

  // Smooth natural scroll to any section by ID
  const scrollToSection = useCallback((id: string) => {
    if (id === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop,
        behavior: 'smooth',
      });
    }
  }, []);

  const handleOpenBookingModal = useCallback(() => {
    setModalMode('booking');
    setIsBookingOpen(true);
  }, []);

  const handleOpenQuoteModal = useCallback(() => {
    setModalMode('quote');
    setSelectedProject(null);
    setIsBookingOpen(true);
  }, []);

  const handleCloseBookingModal = () => {
    setIsBookingOpen(false);
  };

  const handleOpenProject = (project: ProjectData) => {
    setSelectedProject(project);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA] font-sans selection:bg-white selection:text-black overflow-x-hidden">

      {/* 1. Hero Banner Section */}
      <HeroSection onOpenContact={handleOpenBookingModal} />

      {/* 2. Tattoo Styles Section (Dense, continuous marquee) */}
      <MarqueeSection />

      {/* 3. Latest Works Section (Continuous Project Showcase) */}
      <ProjectsSection onOpenProject={handleOpenProject} />

      {/* 4. Artist & Tattoo Philosophy Section (Photo on Left, Description on Right) */}
      <ArtistSection onOpenBooking={handleOpenBookingModal} />

      {/* 5. Location & Social Media Section */}
      <LocationSection onOpenContact={handleOpenBookingModal} />

      {/* Footer */}
      <Footer onOpenContact={handleOpenBookingModal} />

      {/* Client Data Booking Modal (Reservar Cita o Cotizar) */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBookingModal}
        initialQuote={activeQuote}
        mode={modalMode}
      />

      {/* Interactive Project Lightbox Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={handleCloseProject}
        onOpenContact={handleOpenQuoteModal}
      />

      {/* Informational Topic Modal (Preparación, Consentimiento, Cuidados) */}
      <ClientInfoModal
        topic={activeInfoTopic}
        onClose={() => setActiveInfoTopic(null)}
      />

      {/* Mobile Compact Floating Action Bar (WhatsApp + Reservar) */}
      {!isBookingOpen && !selectedProject && !activeInfoTopic && (
        <div className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-[#0C0C0C]/92 backdrop-blur-md border-t border-white/10 px-3 py-2 flex items-center justify-between gap-2.5 pb-[max(0.6rem,env(safe-area-inset-bottom))] shadow-2xl">
          <a
            href={`https://wa.me/${(cmsData?.studio?.whatsapp || cmsData?.studio?.phone || '56956295010').replace(/\D/g, '') || '56956295010'}?text=${encodeURIComponent(`¡Hola ${cmsData?.studio?.artist || 'Darian'}! Me gustaría consultar por un tatuaje y disponibilidad de fechas.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[42px] px-3 py-2 rounded-xl bg-[#141519] hover:bg-[#1c1e24] border border-white/15 text-white flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider transition-all active:scale-95 text-center shadow-xs"
          >
            <svg className="w-4 h-4 text-emerald-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/>
              <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>
            </svg>
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleOpenBookingModal}
            className="flex-1 min-h-[42px] px-3 py-2 rounded-xl bg-white text-[#0C0C0C] hover:bg-[#D7E2EA] flex items-center justify-center text-xs font-bold uppercase tracking-wider transition-all active:scale-95 text-center shadow-md cursor-pointer"
          >
            <span>Reservar Cita</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <CmsProvider>
      <MainApp />
    </CmsProvider>
  );
}
