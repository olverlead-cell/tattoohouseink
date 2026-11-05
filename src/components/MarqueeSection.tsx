import React, { useRef, useEffect } from 'react';
import { FadeIn } from './FadeIn.tsx';
import { useCmsData } from '../context/CmsContext.tsx';

export const MarqueeSection: React.FC = () => {
  const { cmsData } = useCmsData();
  const styles = cmsData.styles;

  const row1Styles = styles.slice(0, Math.ceil(styles.length / 2));
  const row2Styles = styles.slice(Math.ceil(styles.length / 2));

  const multipliedRow1 = [
    ...row1Styles,
    ...row1Styles,
    ...row1Styles,
    ...row1Styles,
    ...row1Styles,
    ...row1Styles,
  ];

  const multipliedRow2 = [
    ...row2Styles,
    ...row2Styles,
    ...row2Styles,
    ...row2Styles,
    ...row2Styles,
    ...row2Styles,
  ];

  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animationFrameId: number;
    let autoOffset = 0;
    let lastTime = performance.now();
    let setWidth = 1200;
    let isVisible = false;
    const SPEED = 48; // Constant, stable speed in px/s regardless of scroll or device

    const updateWidth = () => {
      if (row1Ref.current && row1Ref.current.scrollWidth > 0) {
        setWidth = row1Ref.current.scrollWidth / 6;
      }
    };

    updateWidth();

    const resizeObserver = new ResizeObserver(() => {
      updateWidth();
    });

    if (row1Ref.current) {
      resizeObserver.observe(row1Ref.current);
    }

    const animate = (currentTime: number) => {
      if (!isVisible) return;
      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;
      autoOffset = (autoOffset + SPEED * dt) % setWidth;

      if (row1Ref.current) {
        row1Ref.current.style.transform = `translate3d(${autoOffset - setWidth}px, 0, 0)`;
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translate3d(${-autoOffset}px, 0, 0)`;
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
      id="estilos"
      ref={sectionRef}
      className="py-10 sm:py-14 bg-[#0C0C0C] flex flex-col justify-center overflow-hidden w-full select-none px-0"
    >
      <div className="w-full flex flex-col items-center justify-center">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 mb-6 sm:mb-8 text-center">
          <FadeIn delay={0}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white leading-tight">
              ESTILOS &amp; TÉCNICAS
            </h2>
          </FadeIn>
        </div>

        <div className="flex flex-col gap-2.5 sm:gap-3 w-full">
          {/* Row 1: Moves continuously RIGHT */}
          <div
            ref={row1Ref}
            className="flex gap-2.5 sm:gap-3 will-change-transform"
          >
            {multipliedRow1.map((item, index) => (
              <div
                key={`row1-${item.id}-${index}`}
                className="w-[155px] sm:w-[200px] md:w-[240px] h-[215px] sm:h-[135px] md:h-[155px] shrink-0 rounded-2xl overflow-hidden bg-[#16171B] border border-white/10 shadow-lg relative select-none pointer-events-none"
              >
                <img
                  src={item.image}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = item.fallback;
                  }}
                  alt={`Estilo de tatuaje: ${item.name}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-3 sm:p-3.5 flex flex-col justify-end">
                  <h3 className="text-xs sm:text-sm font-bold uppercase text-white tracking-wide">
                    {item.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2: Moves continuously LEFT */}
          <div
            ref={row2Ref}
            className="flex gap-2.5 sm:gap-3 will-change-transform"
          >
            {multipliedRow2.map((item, index) => (
              <div
                key={`row2-${item.id}-${index}`}
                className="w-[155px] sm:w-[200px] md:w-[240px] h-[215px] sm:h-[135px] md:h-[155px] shrink-0 rounded-2xl overflow-hidden bg-[#16171B] border border-white/10 shadow-lg relative select-none pointer-events-none"
              >
                <img
                  src={item.image}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = item.fallback;
                  }}
                  alt={`Estilo de tatuaje: ${item.name}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-3 sm:p-3.5 flex flex-col justify-end">
                  <h3 className="text-xs sm:text-sm font-bold uppercase text-white tracking-wide">
                    {item.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarqueeSection;
