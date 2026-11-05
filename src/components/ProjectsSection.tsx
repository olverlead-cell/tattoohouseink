import React, { useRef, useEffect } from 'react';
import { FadeIn } from './FadeIn.tsx';
import { Maximize2 } from 'lucide-react';
import { useCmsData } from '../context/CmsContext.tsx';
import { ProjectData } from '../data/defaultContent.ts';

export type { ProjectData };

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectData) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onOpenProject,
}) => {
  const { cmsData } = useCmsData();
  const projects = cmsData.projects;

  const multipliedProjects = [
    ...projects,
    ...projects,
    ...projects,
    ...projects,
    ...projects,
    ...projects,
  ];

  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animationFrameId: number;
    let autoOffset = 0;
    let lastTime = performance.now();
    let setWidth = 1600;
    let isVisible = false;
    const SPEED = 50; // Constant, stable speed in px/s regardless of scroll or device

    const updateWidth = () => {
      if (containerRef.current && containerRef.current.scrollWidth > 0) {
        setWidth = containerRef.current.scrollWidth / 6;
      }
    };

    updateWidth();

    const resizeObserver = new ResizeObserver(() => {
      updateWidth();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    const animate = (currentTime: number) => {
      if (!isVisible) return;
      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;
      autoOffset = (autoOffset + SPEED * dt) % setWidth;

      if (containerRef.current) {
        containerRef.current.style.transform = `translate3d(${autoOffset - setWidth}px, 0, 0)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          lastTime = performance.now();
          updateWidth();
          cancelAnimationFrame(animationFrameId);
          animationFrameId = requestAnimationFrame(animate);
        } else {
          cancelAnimationFrame(animationFrameId);
        }
      },
      { rootMargin: '120px 0px' }
    );

    if (sectionRef.current) {
      intersectionObserver.observe(sectionRef.current);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <section
      id="trabajos"
      ref={sectionRef}
      className="bg-[#0A0A0C] text-[#D7E2EA] py-10 sm:py-14 w-full flex flex-col justify-between overflow-hidden select-none border-t border-white/5"
    >
      {/* Subtle mandala background watermark texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, #ffffff 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="max-w-6xl mx-auto w-full px-4 text-center z-10 mb-6 sm:mb-8">
        <FadeIn delay={0}>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white leading-tight">
            ÚLTIMOS TRABAJOS
          </h2>
        </FadeIn>
      </div>

      {/* Infinite Continuous Loop Moving to the RIGHT */}
      <div className="w-full relative my-auto py-1 z-10">
        <div
          ref={containerRef}
          className="flex gap-3 sm:gap-4 will-change-transform"
        >
          {multipliedProjects.map((project, idx) => (
            <div
              key={`proj-${project.number}-${idx}`}
              onClick={() => onOpenProject(project)}
              className="w-[190px] sm:w-[230px] md:w-[270px] lg:w-[300px] h-[270px] sm:h-[320px] md:h-[370px] lg:h-[400px] shrink-0 rounded-2xl overflow-hidden bg-[#141519] border border-white/15 shadow-[0_15px_40px_rgba(0,0,0,0.85)] group relative cursor-pointer transition-all duration-300 hover:border-white/50 hover:shadow-[0_20px_50px_rgba(0,0,0,0.95)] active:scale-98"
            >
              {/* Photo Background */}
              <img
                src={project.col2Img}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = project.col1Img1;
                }}
                alt={project.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                referrerPolicy="no-referrer"
              />

              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10 group-hover:via-black/15 transition-all duration-300" />

              {/* Top-right expand icon */}
              <div className="absolute top-3 right-3 z-10">
                <div className="w-7 h-7 rounded-full bg-black/70 backdrop-blur-sm border border-white/25 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all shadow-md">
                  <Maximize2 className="w-3.5 h-3.5 text-white group-hover:text-black transition-colors duration-200" />
                </div>
              </div>

              {/* Bottom Info Bar with Title */}
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-3.5 z-10 flex flex-col justify-end">
                <h3 className="text-xs sm:text-sm font-bold uppercase text-white tracking-wide line-clamp-1 group-hover:text-white transition-colors">
                  {project.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
