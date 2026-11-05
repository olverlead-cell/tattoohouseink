import React from 'react';

interface TattooLetteringLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showDotArt?: boolean;
}

/**
 * Vector Glyphs accurately sculpted to match the Gothic Thorn / Cyber Sigilism Tattoo Font
 * from the user's reference image for: F - R - A - N - C - I - S - C - O . A - R - T
 */
export const TattooLetteringLogo: React.FC<TattooLetteringLogoProps> = ({
  className = '',
  size = 'hero',
  showDotArt = true,
}) => {
  const sizeClasses = {
    sm: 'h-6 sm:h-7',
    md: 'h-8 sm:h-10',
    lg: 'h-12 sm:h-16',
    hero: 'w-full max-w-4xl h-16 sm:h-24 md:h-28 lg:h-32 xl:h-36',
  }[size];

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ filter: 'drop-shadow(0 0 2px rgba(0,0,0,0.95)) drop-shadow(0 0 12px rgba(182,0,168,0.35))' }}
    >
      <svg
        viewBox="0 0 1020 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${sizeClasses} max-w-full transition-all duration-300`}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="tattooInkGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="20%" stopColor="#D5E0E8" />
            <stop offset="50%" stopColor="#8A9CA9" />
            <stop offset="78%" stopColor="#3F4D59" />
            <stop offset="100%" stopColor="#12161C" />
          </linearGradient>
          <linearGradient id="tattooMagentaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF7BE9" />
            <stop offset="35%" stopColor="#D100C1" />
            <stop offset="70%" stopColor="#8E24D9" />
            <stop offset="100%" stopColor="#E65100" />
          </linearGradient>
          <filter id="dermalInkBleed" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="1.5" result="blur" />
            <feOffset in="blur" dx="0" dy="2" result="offsetBlur" />
            <feFlood floodColor="#000000" floodOpacity="0.9" result="offsetColor" />
            <feComposite in="offsetColor" in2="offsetBlur" operator="in" result="shadow" />
            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g filter="url(#dermalInkBleed)">
          {/* LETTER F */}
          <g transform="translate(10, 0)" fill="url(#tattooInkGradient)">
            <path d="M 28 8 L 34 22 L 31 45 L 42 38 L 46 42 L 31 52 L 32 75 L 45 88 L 38 92 L 30 83 L 28 114 L 23 118 L 22 84 L 12 90 L 9 85 L 21 75 L 21 52 L 8 46 L 7 40 L 21 44 L 21 24 L 14 14 L 28 8 Z" />
            <path d="M 26 12 L 48 4 L 56 16 L 68 8 L 62 26 L 46 22 L 42 16 L 26 12 Z" />
            <path d="M 52 14 L 66 12 L 58 24 Z" />
            <path d="M 33 46 L 56 40 L 48 54 L 32 50 Z" />
            <path d="M 22 28 L 5 22 L 18 36 Z" />
          </g>
          {/* LETTER R */}
          <g transform="translate(82, 0)" fill="url(#tattooInkGradient)">
            <path d="M 26 10 L 32 24 L 30 60 L 32 82 L 28 114 L 23 118 L 22 82 L 12 88 L 8 83 L 22 72 L 22 24 L 14 16 L 26 10 Z" />
            <path d="M 28 12 L 52 6 L 64 18 L 62 38 L 48 48 L 31 48 L 31 38 L 46 38 L 52 30 L 48 18 L 32 20 Z" />
            <path d="M 40 48 L 48 60 L 62 82 L 68 112 L 62 116 L 54 88 L 42 66 L 33 58 Z" />
            <path d="M 58 14 L 72 16 L 62 26 Z" />
            <path d="M 54 74 L 68 70 L 58 84 Z" />
          </g>
          {/* LETTER A */}
          <g transform="translate(160, 0)" fill="url(#tattooInkGradient)">
            <path d="M 38 6 L 46 16 L 42 32 L 36 32 L 32 16 Z" />
            <path d="M 39 4 L 41 -2 L 44 8 Z" />
            <path d="M 38 18 L 28 42 L 16 74 L 8 114 L 14 116 L 24 84 L 32 56 L 40 28 Z" />
            <path d="M 42 18 L 52 44 L 62 74 L 70 114 L 64 116 L 54 84 L 46 54 L 40 28 Z" />
            <path d="M 18 64 L 38 58 L 60 64 L 66 60 L 56 70 L 40 66 L 22 70 L 14 62 Z" />
            <path d="M 22 52 L 8 46 L 20 60 Z" />
            <path d="M 56 52 L 70 46 L 58 60 Z" />
          </g>
          {/* LETTER N */}
          <g transform="translate(242, 0)" fill="url(#tattooInkGradient)">
            <path d="M 22 10 L 28 26 L 26 84 L 22 114 L 16 116 L 18 84 L 8 92 L 6 86 L 18 76 L 18 26 L 10 18 Z" />
            <path d="M 26 22 L 52 76 L 56 86 L 50 88 L 24 34 Z" />
            <path d="M 56 12 L 62 28 L 60 84 L 64 114 L 58 116 L 54 86 L 54 26 L 46 18 Z" />
            <path d="M 24 6 L 36 2 L 28 16 Z" />
            <path d="M 58 6 L 70 2 L 62 16 Z" />
            <path d="M 38 52 L 48 42 L 42 62 Z" />
          </g>
          {/* LETTER C */}
          <g transform="translate(322, 0)" fill="url(#tattooInkGradient)">
            <path d="M 58 16 L 44 10 L 26 24 L 18 52 L 20 80 L 32 102 L 52 110 L 60 102 L 46 98 L 32 86 L 28 54 L 34 32 L 48 22 L 60 26 Z" />
            <path d="M 48 12 L 66 8 L 56 22 Z" />
            <path d="M 48 106 L 68 108 L 54 94 Z" />
            <path d="M 20 52 L 6 48 L 18 58 Z" />
            <path d="M 26 44 L 38 50 L 28 56 Z" />
          </g>
          {/* LETTER I */}
          <g transform="translate(396, 0)" fill="url(#tattooInkGradient)">
            <path d="M 24 4 L 30 18 L 27 50 L 36 44 L 38 50 L 27 58 L 28 92 L 24 116 L 19 116 L 21 86 L 10 92 L 8 86 L 21 76 L 20 22 Z" />
            <path d="M 25 10 L 42 6 L 30 18 Z" />
            <path d="M 23 10 L 6 6 L 18 18 Z" />
            <path d="M 26 52 L 44 48 L 32 60 Z" />
            <path d="M 22 52 L 4 48 L 16 60 Z" />
          </g>
          {/* LETTER S */}
          <g transform="translate(446, 0)" fill="url(#tattooInkGradient)">
            <path d="M 54 14 L 36 10 L 22 22 L 24 40 L 44 50 L 52 64 L 50 86 L 34 104 L 16 98 L 22 88 L 36 94 L 42 82 L 36 68 L 22 56 L 16 40 L 22 18 L 42 6 L 58 10 Z" />
            <path d="M 44 8 L 62 4 L 50 18 Z" />
            <path d="M 18 36 L 4 32 L 16 46 Z" />
            <path d="M 48 58 L 64 54 L 52 68 Z" />
            <path d="M 24 100 L 10 112 L 22 92 Z" />
          </g>
          {/* LETTER C */}
          <g transform="translate(516, 0)" fill="url(#tattooInkGradient)">
            <path d="M 58 16 L 44 10 L 26 24 L 18 52 L 20 80 L 32 102 L 52 110 L 60 102 L 46 98 L 32 86 L 28 54 L 34 32 L 48 22 L 60 26 Z" />
            <path d="M 48 12 L 66 8 L 56 22 Z" />
            <path d="M 48 106 L 68 108 L 54 94 Z" />
            <path d="M 20 52 L 6 48 L 18 58 Z" />
            <path d="M 26 44 L 38 50 L 28 56 Z" />
          </g>
          {/* LETTER O */}
          <g transform="translate(588, 0)" fill="url(#tattooInkGradient)">
            <path d="M 38 6 L 56 22 L 64 54 L 56 86 L 38 106 L 20 86 L 14 54 L 20 22 Z M 38 22 L 26 38 L 24 54 L 26 72 L 38 88 L 50 72 L 52 54 L 50 38 Z" />
            <path d="M 38 4 L 40 -4 L 42 8 Z" />
            <path d="M 38 108 L 40 120 L 42 104 Z" />
            <path d="M 12 54 L -2 52 L 14 60 Z" />
            <path d="M 64 54 L 78 52 L 62 60 Z" />
          </g>
          {/* DOT / BULLET */}
          {showDotArt && (
            <g transform="translate(672, 34)" fill="url(#tattooMagentaGradient)">
              <path d="M 16 0 L 21 16 L 36 21 L 21 26 L 16 42 L 11 26 L -4 21 L 11 16 Z" />
              <circle cx="16" cy="21" r="4" fill="#FFFFFF" opacity="0.9" />
            </g>
          )}
          {/* LETTER A */}
          {showDotArt && (
            <g transform="translate(722, 0)" fill="url(#tattooMagentaGradient)">
              <path d="M 38 6 L 46 16 L 42 32 L 36 32 L 32 16 Z" />
              <path d="M 39 4 L 41 -2 L 44 8 Z" />
              <path d="M 38 18 L 28 42 L 16 74 L 8 114 L 14 116 L 24 84 L 32 56 L 40 28 Z" />
              <path d="M 42 18 L 52 44 L 62 74 L 70 114 L 64 116 L 54 84 L 46 54 L 40 28 Z" />
              <path d="M 18 64 L 38 58 L 60 64 L 66 60 L 56 70 L 40 66 L 22 70 L 14 62 Z" />
              <path d="M 22 52 L 8 46 L 20 60 Z" />
              <path d="M 56 52 L 70 46 L 58 60 Z" />
            </g>
          )}
          {/* LETTER R */}
          {showDotArt && (
            <g transform="translate(802, 0)" fill="url(#tattooMagentaGradient)">
              <path d="M 26 10 L 32 24 L 30 60 L 32 82 L 28 114 L 23 118 L 22 82 L 12 88 L 8 83 L 22 72 L 22 24 L 14 16 L 26 10 Z" />
              <path d="M 28 12 L 52 6 L 64 18 L 62 38 L 48 48 L 31 48 L 31 38 L 46 38 L 52 30 L 48 18 L 32 20 Z" />
              <path d="M 40 48 L 48 60 L 62 82 L 68 112 L 62 116 L 54 88 L 42 66 L 33 58 Z" />
              <path d="M 58 14 L 72 16 L 62 26 Z" />
              <path d="M 54 74 L 68 70 L 58 84 Z" />
            </g>
          )}
          {/* LETTER T */}
          {showDotArt && (
            <g transform="translate(880, 0)" fill="url(#tattooMagentaGradient)">
              <path d="M 36 10 L 42 24 L 40 84 L 36 116 L 30 118 L 32 84 L 22 92 L 18 86 L 32 76 L 32 24 Z" />
              <path d="M 8 18 L 36 10 L 68 18 L 76 12 L 62 26 L 44 22 L 44 32 L 32 32 L 32 22 L 14 26 L 2 14 Z" />
              <path d="M 6 16 L -8 14 L 4 24 Z" />
              <path d="M 70 16 L 84 14 L 72 24 Z" />
              <path d="M 38 4 L 40 -4 L 42 8 Z" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
};

export default TattooLetteringLogo;
