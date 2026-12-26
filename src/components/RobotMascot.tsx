export type MascotMood = 'idle' | 'happy' | 'thinking' | 'celebrate' | 'alert' | 'wave';

interface RobotMascotProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
  label?: string;
}

/**
 * Distinctive friendly PocketSaathi robot mascot rendered as crisp lightweight SVG.
 * Uses compositor-only CSS animations and automatically respects prefers-reduced-motion.
 */
export function RobotMascot({
  mood = 'idle',
  size = 112,
  className = '',
  label = 'PocketSaathi friendly robot mascot',
}: RobotMascotProps) {
  const accentColor =
    mood === 'alert'
      ? '#f59e0b'
      : mood === 'celebrate'
        ? '#0ea5e9'
        : mood === 'thinking'
          ? '#6366f1'
          : '#10b981';

  const floatClass =
    mood === 'celebrate'
      ? 'ps-mascot-bounce'
      : mood === 'thinking'
        ? 'ps-mascot-tilt'
        : 'ps-float';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
      className={`shrink-0 ${floatClass} ${className}`}
    >
      <defs>
        <radialGradient id={`psBody_${mood}`} cx="38%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="68%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </radialGradient>
        <linearGradient id={`psVisor_${mood}`} x1="26" y1="38" x2="94" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="55%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#091322" />
        </linearGradient>
        <linearGradient id={`psAccent_${mood}`} x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="100%" stopColor={accentColor} />
        </linearGradient>
      </defs>

      {/* Soft ground halo */}
      <ellipse cx="60" cy="109" rx="28" ry="5" fill="#0f172a" opacity="0.12" />

      {/* Celebration sparks */}
      {mood === 'celebrate' && (
        <g>
          <path d="M18 24L22 14L26 24L36 28L26 32L22 42L18 32L8 28Z" fill="#f59e0b" opacity="0.9" />
          <path d="M98 18L101 10L104 18L112 21L104 24L101 32L98 24L90 21Z" fill="#10b981" opacity="0.9" />
          <circle cx="106" cy="48" r="3.5" fill="#0ea5e9" />
          <circle cx="16" cy="54" r="3" fill="#ec4899" />
        </g>
      )}

      {/* Antenna */}
      <line x1="60" y1="12" x2="60" y2="26" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
      <circle cx="60" cy="11" r="6" fill={accentColor} />
      <circle cx="58.2" cy="9.2" r="2" fill="#ffffff" opacity="0.7" />

      {/* Ears */}
      <rect x="13" y="47" width="10" height="22" rx="5" fill={`url(#psAccent_${mood})`} />
      <rect x="97" y="47" width="10" height="22" rx="5" fill={`url(#psAccent_${mood})`} />

      {/* Main head */}
      <rect
        x="21"
        y="25"
        width="78"
        height="60"
        rx="24"
        fill={`url(#psBody_${mood})`}
        stroke="#cbd5e1"
        strokeWidth="2.5"
      />

      {/* Face visor */}
      <rect x="29" y="34" width="62" height="39" rx="16" fill={`url(#psVisor_${mood})`} />
      <path d="M35 42C41 37 54 36 68 38" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.16" />

      {/* Eyes based on mood */}
      {mood === 'happy' || mood === 'celebrate' || mood === 'wave' ? (
        <g stroke="#34d399" strokeWidth="4.2" strokeLinecap="round" fill="none">
          <path d="M40 53C42.5 47 49.5 47 52 53" />
          <path d="M68 53C70.5 47 77.5 47 80 53" />
        </g>
      ) : mood === 'thinking' ? (
        <g>
          <circle cx="46" cy="51" r="5" fill="#818cf8" />
          <circle cx="74" cy="49" r="5.5" fill="#a5b4fc" />
          <circle cx="47.5" cy="49.5" r="1.8" fill="#ffffff" />
          <circle cx="75.5" cy="47.5" r="1.8" fill="#ffffff" />
          <circle cx="94" cy="24" r="3" fill="#818cf8" opacity="0.85" />
          <circle cx="103" cy="15" r="4.5" fill="#6366f1" opacity="0.7" />
        </g>
      ) : mood === 'alert' ? (
        <g>
          <circle cx="46" cy="51" r="5.5" fill="#fbbf24" />
          <circle cx="74" cy="51" r="5.5" fill="#fbbf24" />
          <rect x="44" y="49" width="4" height="4" rx="1" fill="#0f172a" />
          <rect x="72" y="49" width="4" height="4" rx="1" fill="#0f172a" />
        </g>
      ) : (
        <g>
          <circle cx="46" cy="51" r="6" fill="#34d399" />
          <circle cx="74" cy="51" r="6" fill="#34d399" />
          <circle cx="48" cy="48.5" r="2.1" fill="#ecfdf5" />
          <circle cx="76" cy="48.5" r="2.1" fill="#ecfdf5" />
        </g>
      )}

      {/* Rosy cheeks */}
      {(mood === 'happy' || mood === 'celebrate' || mood === 'wave' || mood === 'idle') && (
        <g fill="#f472b6" opacity="0.32">
          <ellipse cx="37" cy="61" rx="4.2" ry="2.4" />
          <ellipse cx="83" cy="61" rx="4.2" ry="2.4" />
        </g>
      )}

      {/* Mouth */}
      {mood === 'alert' ? (
        <path d="M53 63H67" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
      ) : mood === 'thinking' ? (
        <circle cx="62" cy="63" r="3" fill="#a5b4fc" />
      ) : (
        <path
          d="M51 60.5C54 66 66 66 69 60.5"
          stroke={mood === 'celebrate' ? '#38bdf8' : '#34d399'}
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
      )}

      {/* Compact body / Rupee badge chest */}
      <rect x="34" y="86" width="52" height="19" rx="9.5" fill={`url(#psAccent_${mood})`} />
      <path
        d="M56 91.5H64M56 94.5H64M59 91.5C61 91.5 62 92.4 62 93.8C62 95.3 60.8 96.2 58.8 96.2H56.8L61.8 100.8"
        stroke="#ffffff"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Waving hand */}
      {(mood === 'wave' || mood === 'celebrate') && (
        <g className="ps-mascot-wave" style={{ transformOrigin: '96px 94px' }}>
          <rect x="92" y="75" width="12" height="22" rx="6" fill="#0d9488" transform="rotate(28 96 90)" />
          <circle cx="105" cy="76" r="5.5" fill="#fbbf24" />
        </g>
      )}
    </svg>
  );
}

/**
 * Animated brand logo mark with subtle entrance shimmer for opening experience.
 */
export function AnimatedBrandLogo({ size = 56 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0 ps-logo-pop"
    >
      <defs>
        <linearGradient id="psAnimGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#047857" />
          <stop offset="50%" stopColor="#0d9488" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#psAnimGrad)" />
      <path
        d="M24 9L35 14V23.2C35 30.2 30.2 36.1 24 38.5C17.8 36.1 13 30.2 13 23.2V14L24 9Z"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinejoin="round"
        fill="rgba(255,255,255,0.12)"
      />
      <path
        d="M19 18.5H29M19 22.8H29M22.8 18.5C25.5 18.5 26.8 19.9 26.8 21.8C26.8 23.9 25.2 25.2 22.5 25.2H19.8L26.7 31.6"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
