import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { ProjectData } from '../data/defaultContent.ts';

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
  onOpenContact: (project: ProjectData) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onOpenContact,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const projectImage = project.col2Img || project.col1Img1 || project.col1Img2;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 select-none">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Card: Pure Single Photo + Cotizar Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-md sm:max-w-lg md:max-w-xl bg-[#0F1013] border border-white/15 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.95)] z-10 text-[#D7E2EA] overflow-hidden p-3 sm:p-4 flex flex-col items-center max-h-[92vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-full bg-black/75 hover:bg-white text-white hover:text-black border border-white/20 hover:border-white transition-all cursor-pointer z-30 shadow-md"
            aria-label="Cerrar modal"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Single Photo Showcase */}
          <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] max-h-[72vh] rounded-2xl overflow-hidden bg-black flex items-center justify-center">
            <img
              src={projectImage}
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=1000&auto=format&fit=crop';
              }}
              alt={project.name}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Bottom Action: Cotizar Button */}
          <div className="w-full pt-3 px-1">
            <button
              onClick={() => {
                onOpenContact(project);
                onClose();
              }}
              className="w-full min-h-[46px] bg-white hover:bg-[#E5E9EE] text-[#0A0B0E] font-bold text-xs uppercase tracking-wider py-3 px-6 rounded-xl transition-all cursor-pointer text-center flex items-center justify-center shadow-md hover:shadow-lg active:scale-98"
            >
              Cotizar
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectModal;
