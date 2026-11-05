import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const AnimatedChar: React.FC<AnimatedCharProps> = ({ char, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-0 select-none">{char === ' ' ? '\u00A0' : char}</span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0 pointer-events-none"
      >
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    </span>
  );
};

interface AnimatedTextProps {
  text?: string;
  className?: string;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text = "Especialista en Realismo, Anime, Japonés Irezumi, Blackwork y Fine Line con más de ocho años de trayectoria creando piezas únicas en Madrid.",
  className = '',
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  let globalCharIndex = 0;
  const totalChars = text.length;

  return (
    <p
      ref={containerRef}
      className={`font-medium text-center leading-relaxed max-w-[560px] text-[#D7E2EA] ${className}`}
      style={{
        fontSize: 'clamp(1rem, 2vw, 1.35rem)',
      }}
    >
      {words.map((word, wordIndex) => {
        const wordChars = word.split('').map((char) => {
          const start = globalCharIndex / totalChars;
          const end = (globalCharIndex + 1) / totalChars;
          const charComponent = (
            <AnimatedChar
              key={`char-${globalCharIndex}`}
              char={char}
              progress={scrollYProgress}
              range={[start, end]}
            />
          );
          globalCharIndex++;
          return charComponent;
        });

        const isLastWord = wordIndex === words.length - 1;
        let spaceChar = null;
        if (!isLastWord) {
          const spaceStart = globalCharIndex / totalChars;
          const spaceEnd = (globalCharIndex + 1) / totalChars;
          spaceChar = (
            <AnimatedChar
              key={`space-${globalCharIndex}`}
              char=" "
              progress={scrollYProgress}
              range={[spaceStart, spaceEnd]}
            />
          );
          globalCharIndex++;
        }

        return (
          <span key={`word-${wordIndex}`} className="inline-block whitespace-nowrap">
            {wordChars}
            {spaceChar}
          </span>
        );
      })}
    </p>
  );
};

export default AnimatedText;
