import { useRef } from 'react';
import { playSound } from '../utils/sound';

export type Icon4DVariant =
  | 'crest'
  | 'games'
  | 'city'
  | 'calculators'
  | 'simulator'
  | 'shield'
  | 'trophy'
  | 'report'
  | 'certificate'
  | 'wallet'
  | 'rocket'
  | 'bank'
  | 'spark';

interface Palette {
  bodyTop: string;
  bodyMid: string;
  bodyBot: string;
  rim: string;
  glow: string;
  ring: string;
  accent: string;
}

const PALETTES: Record<Icon4DVariant, Palette> = {
  crest: {
    bodyTop: '#10b981',
    bodyMid: '#0d9488',
    bodyBot: '#0284c7',
    rim: '#a7f3d0',
    glow: 'rgba(16, 185, 129, 0.55)',
    ring: 'rgba(110, 231, 183, 0.7)',
    accent: '#fde047',
  },
  games: {
    bodyTop: '#e879f9',
    bodyMid: '#9333ea',
    bodyBot: '#f59e0b',
    rim: '#f5d0fe',
    glow: 'rgba(168, 85, 247, 0.52)',
    ring: 'rgba(253, 224, 71, 0.65)',
    accent: '#fef08a',
  },
  city: {
    bodyTop: '#34d399',
    bodyMid: '#0d9488',
    bodyBot: '#0f766e',
    rim: '#ccfbf1',
    glow: 'rgba(13, 148, 136, 0.5)',
    ring: 'rgba(153, 246, 228, 0.65)',
    accent: '#fef08a',
  },
  calculators: {
    bodyTop: '#38bdf8',
    bodyMid: '#0284c7',
    bodyBot: '#4338ca',
    rim: '#bae6fd',
    glow: 'rgba(56, 189, 248, 0.52)',
    ring: 'rgba(125, 211, 252, 0.7)',
    accent: '#fde047',
  },
  simulator: {
    bodyTop: '#2dd4bf',
    bodyMid: '#059669',
    bodyBot: '#065f46',
    rim: '#a7f3d0',
    glow: 'rgba(20, 184, 166, 0.5)',
    ring: 'rgba(94, 234, 212, 0.65)',
    accent: '#fef08a',
  },
  shield: {
    bodyTop: '#fb7185',
    bodyMid: '#e11d48',
    bodyBot: '#9f1239',
    rim: '#fecdd3',
    glow: 'rgba(244, 63, 94, 0.52)',
    ring: 'rgba(253, 164, 175, 0.65)',
    accent: '#fef08a',
  },
  trophy: {
    bodyTop: '#fde047',
    bodyMid: '#f59e0b',
    bodyBot: '#b45309',
    rim: '#fef9c3',
    glow: 'rgba(245, 158, 11, 0.56)',
    ring: 'rgba(254, 240, 138, 0.78)',
    accent: '#ffffff',
  },
  report: {
    bodyTop: '#60a5fa',
    bodyMid: '#334155',
    bodyBot: '#0f172a',
    rim: '#cbd5e1',
    glow: 'rgba(96, 165, 250, 0.45)',
    ring: 'rgba(147, 197, 253, 0.6)',
    accent: '#6ee7b7',
  },
  certificate: {
    bodyTop: '#fcd34d',
    bodyMid: '#d97706',
    bodyBot: '#92400e',
    rim: '#fef3c7',
    glow: 'rgba(217, 119, 6, 0.52)',
    ring: 'rgba(253, 224, 71, 0.7)',
    accent: '#ecfdf5',
  },
  wallet: {
    bodyTop: '#34d399',
    bodyMid: '#059669',
    bodyBot: '#047857',
    rim: '#d1fae5',
    glow: 'rgba(16, 185, 129, 0.52)',
    ring: 'rgba(253, 224, 71, 0.68)',
    accent: '#fde047',
  },
  rocket: {
    bodyTop: '#38bdf8',
    bodyMid: '#0ea5e9',
    bodyBot: '#0369a1',
    rim: '#e0f2fe',
    glow: 'rgba(14, 165, 233, 0.55)',
    ring: 'rgba(110, 231, 183, 0.72)',
    accent: '#fde047',
  },
  bank: {
    bodyTop: '#818cf8',
    bodyMid: '#4f46e5',
    bodyBot: '#312e81',
    rim: '#c7d2fe',
    glow: 'rgba(99, 102, 241, 0.5)',
    ring: 'rgba(199, 210, 254, 0.65)',
    accent: '#fde047',
  },
  spark: {
    bodyTop: '#34d399',
    bodyMid: '#06b6d4',
    bodyBot: '#6366f1',
    rim: '#cffafe',
    glow: 'rgba(6, 182, 212, 0.56)',
    ring: 'rgba(253, 224, 71, 0.72)',
    accent: '#ffffff',
  },
};

function renderGlyph(variant: Icon4DVariant, accent: string) {
  switch (variant) {
    case 'crest':
      return (
        <g>
          <path
            d="M32 10L50 18.2V32.4C50 43.2 42.4 51.8 32 55.2C21.6 51.8 14 43.2 14 32.4V18.2L32 10Z"
            fill="rgba(255,255,255,0.2)"
            stroke="#ffffff"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M24 23.5H40M24 30H40M30 23.5C34.2 23.5 36.2 25.5 36.2 28.4C36.2 31.6 33.7 33.6 29.4 33.6H25.2L36 44"
            stroke={accent}
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );
    case 'games':
      return (
        <g>
          <rect x="14" y="21" width="36" height="22" rx="10" fill="rgba(255,255,255,0.2)" stroke="#fff" strokeWidth="2.5" />
          <path d="M24 27V37M19 32H29" stroke={accent} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="40" cy="29.5" r="2.6" fill="#fef08a" />
          <circle cx="45" cy="34.5" r="2.6" fill="#6ee7b7" />
        </g>
      );
    case 'city':
      return (
        <g stroke="#fff" strokeWidth="2.2" strokeLinejoin="round">
          <rect x="14" y="28" width="12" height="22" rx="2" fill="rgba(255,255,255,0.22)" />
          <rect x="26" y="14" width="14" height="36" rx="2" fill="rgba(255,255,255,0.34)" />
          <rect x="40" y="24" width="11" height="26" rx="2" fill="rgba(255,255,255,0.22)" />
          <rect x="30" y="20" width="6" height="4" rx="1" fill={accent} stroke="none" />
          <rect x="30" y="28" width="6" height="4" rx="1" fill={accent} stroke="none" />
          <rect x="18" y="34" width="4" height="4" rx="1" fill="#ecfdf5" stroke="none" />
        </g>
      );
    case 'calculators':
      return (
        <g>
          <rect x="18" y="12" width="28" height="40" rx="6" fill="rgba(255,255,255,0.2)" stroke="#fff" strokeWidth="2.5" />
          <rect x="23" y="18" width="18" height="9" rx="2.5" fill={accent} />
          <circle cx="25.5" cy="34" r="2.5" fill="#fff" />
          <circle cx="32" cy="34" r="2.5" fill="#fff" />
          <circle cx="38.5" cy="34" r="2.5" fill="#fff" />
          <circle cx="25.5" cy="42" r="2.5" fill="#fff" />
          <rect x="30" y="39.5" width="11" height="5" rx="2.5" fill="#6ee7b7" />
        </g>
      );
    case 'simulator':
      return (
        <g>
          <circle cx="32" cy="32" r="19" fill="rgba(255,255,255,0.16)" stroke="#fff" strokeWidth="2.6" />
          <polygon points="32,17 38,32 32,47 26,32" fill="rgba(255,255,255,0.25)" />
          <polygon points="32,18 37,32 32,32 27,32" fill={accent} />
          <circle cx="32" cy="32" r="3.5" fill="#fff" />
        </g>
      );
    case 'shield':
      return (
        <g>
          <path
            d="M32 11L49 18V31.5C49 41.8 41.8 49.8 32 53.5C22.2 49.8 15 41.8 15 31.5V18L32 11Z"
            fill="rgba(255,255,255,0.22)"
            stroke="#fff"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M25 32.5L30 37.5L40 26.5" stroke={accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'trophy':
      return (
        <g stroke="#fff" strokeWidth="2.3" strokeLinejoin="round">
          <path d="M21 15H43V27C43 34 38 39 32 39C26 39 21 34 21 27V15Z" fill="rgba(255,255,255,0.28)" />
          <path d="M21 19H15C15 26 17.5 29 21 30" fill="none" />
          <path d="M43 19H49C49 26 46.5 29 43 30" fill="none" />
          <path d="M32 39V46M23 48H41" strokeLinecap="round" strokeWidth="3.2" />
          <polygon points="32,20 34,25 39,25 35,28.5 36.5,33.5 32,30.5 27.5,33.5 29,28.5 25,25 30,25" fill={accent} stroke="none" />
        </g>
      );
    case 'report':
      return (
        <g>
          <rect x="16" y="34" width="7" height="16" rx="2.5" fill="rgba(255,255,255,0.65)" />
          <rect x="28.5" y="25" width="7" height="25" rx="2.5" fill="#7dd3fc" />
          <rect x="41" y="15" width="7" height="35" rx="2.5" fill={accent} />
          <path d="M16 26L29 19L44 12" stroke="#fde047" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </g>
      );
    case 'certificate':
      return (
        <g>
          <rect x="13" y="15" width="38" height="28" rx="5" fill="rgba(255,255,255,0.24)" stroke="#fff" strokeWidth="2.4" />
          <path d="M21 25H35M21 32H30" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="42" cy="36" r="7.5" fill="#10b981" stroke="#fff" strokeWidth="2" />
          <path d="M39 42.5L38 51L42 48.5L46 51L45 42.5" fill={accent} />
        </g>
      );
    case 'wallet':
      return (
        <g>
          <rect x="13" y="18" width="38" height="28" rx="6" fill="rgba(255,255,255,0.22)" stroke="#fff" strokeWidth="2.4" />
          <rect x="36" y="27" width="16" height="10" rx="4" fill={accent} stroke="#fff" strokeWidth="1.8" />
          <circle cx="42" cy="32" r="2.2" fill="#78350f" />
          <circle cx="24" cy="32" r="6" fill="rgba(253,224,71,0.35)" stroke={accent} strokeWidth="1.8" />
        </g>
      );
    case 'rocket':
      return (
        <g>
          <path d="M32 10C40 16 44 26 42 38L32 42L22 38C20 26 24 16 32 10Z" fill="rgba(255,255,255,0.28)" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="32" cy="26" r="4.5" fill={accent} />
          <path d="M22 34L14 40L21 41M42 34L50 40L43 41" fill="rgba(255,255,255,0.35)" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
          <path d="M28 42L32 54L36 42" fill="#fb923c" />
        </g>
      );
    case 'bank':
      return (
        <g stroke="#fff" strokeWidth="2.2" strokeLinejoin="round">
          <polygon points="32,12 13,22 51,22" fill="rgba(255,255,255,0.28)" />
          <rect x="19" y="22" width="5" height="19" fill="rgba(255,255,255,0.75)" stroke="none" />
          <rect x="29.5" y="22" width="5" height="19" fill={accent} stroke="none" />
          <rect x="40" y="22" width="5" height="19" fill="rgba(255,255,255,0.75)" stroke="none" />
          <rect x="13" y="42" width="38" height="6" rx="2" fill="rgba(255,255,255,0.38)" />
        </g>
      );
    case 'spark':
      return (
        <g>
          <path
            d="M32 10L37 26L53 31L37 36L32 52L27 36L11 31L27 26L32 10Z"
            fill="rgba(255,255,255,0.32)"
            stroke="#fff"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="31" r="5" fill={accent} />
        </g>
      );
  }
}

export function Icon4D({
  variant,
  size = 56,
  orbit = true,
  interactive = true,
  soundOnHover = false,
  className = '',
}: {
  variant: Icon4DVariant;
  size?: number;
  orbit?: boolean;
  interactive?: boolean;
  soundOnHover?: boolean;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const pal = PALETTES[variant];
  const uid = `ps4d-${variant}-${size}`;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    wrapRef.current.style.transform = `perspective(520px) rotateY(${(px * 26).toFixed(1)}deg) rotateX(${(-py * 24).toFixed(1)}deg) scale3d(1.08,1.08,1.08)`;
  };

  const handleLeave = () => {
    if (!wrapRef.current) return;
    wrapRef.current.style.transform = 'perspective(520px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)';
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: size, height: size, perspective: '560px' }}
      onPointerMove={handleMove}
      onPointerEnter={() => {
        if (soundOnHover) playSound('hoverSpark');
      }}
      onPointerLeave={handleLeave}
    >
      {/* Orbiting holographic gyro ring */}
      {orbit && (
        <span
          aria-hidden="true"
          className="ps-4d-ring pointer-events-none absolute -inset-[12%] rounded-full border"
          style={{
            borderColor: pal.ring,
            boxShadow: `0 0 ${Math.max(8, size * 0.22)}px ${pal.glow}`,
          }}
        />
      )}

      {/* Sculpted 3D glossy badge body */}
      <div
        ref={wrapRef}
        className="relative w-full h-full rounded-[28%] overflow-hidden transition-transform duration-150 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          boxShadow: `0 ${Math.round(size * 0.16)}px ${Math.round(size * 0.36)}px -4px ${pal.glow}, inset 0 2px 3px rgba(255,255,255,0.55), inset 0 -4px 8px rgba(0,0,0,0.28)`,
          border: `1.5px solid ${pal.rim}`,
          background: `linear-gradient(145deg, ${pal.bodyTop} 0%, ${pal.bodyMid} 52%, ${pal.bodyBot} 100%)`,
        }}
      >
        {/* Top specular glass dome highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[10%] top-[6%] h-[42%] rounded-full"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0.06) 100%)',
          }}
        />

        {/* Animated diagonal metallic light sheen */}
        <span
          aria-hidden="true"
          className="ps-sheen-sweep pointer-events-none absolute inset-0"
        />

        {/* Crisp shaded 3D glyph pushed forward */}
        <svg
          viewBox="0 0 64 64"
          className="relative z-10 w-full h-full drop-shadow-[0_3px_4px_rgba(0,0,0,0.32)]"
          aria-hidden="true"
          id={uid}
        >
          {renderGlyph(variant, pal.accent)}
        </svg>
      </div>
    </div>
  );
}
