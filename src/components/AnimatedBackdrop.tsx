import { useEffect, useRef } from 'react';

export type BackdropTheme =
  | 'welcome'
  | 'banking-basics'
  | 'digital-payments'
  | 'saving-budgeting'
  | 'loans-credit'
  | 'investing-foundations'
  | 'mutual-funds-markets'
  | 'insurance-protection'
  | 'taxes-compliance'
  | 'fraud-safety'
  | 'business-retirement'
  | 'games';

interface ThemePalette {
  gradient: string;
  orbA: string;
  orbB: string;
  glyphColor: string;
  glyphs: string[];
}

const BACKDROP_THEMES: Record<BackdropTheme, ThemePalette> = {
  welcome: {
    gradient: 'radial-gradient(circle at 12% 16%, rgba(16,185,129,0.28), transparent 45%), radial-gradient(circle at 86% 18%, rgba(14,165,233,0.24), transparent 42%), radial-gradient(circle at 50% 90%, rgba(245,158,11,0.16), transparent 40%), linear-gradient(135deg, #041513 0%, #0a2523 50%, #0f172a 100%)',
    orbA: 'rgba(16, 185, 129, 0.25)',
    orbB: 'rgba(56, 189, 248, 0.22)',
    glyphColor: 'rgba(167, 243, 208, 0.22)',
    glyphs: ['₹', '●', '↗', '◆', '₹', '✦'],
  },
  'banking-basics': {
    gradient: 'linear-gradient(135deg, #052e2b 0%, #065f46 52%, #0f766e 100%)',
    orbA: 'rgba(52, 211, 153, 0.26)',
    orbB: 'rgba(251, 191, 36, 0.16)',
    glyphColor: 'rgba(236, 253, 245, 0.2)',
    glyphs: ['₹', '🏦', '●', '₹'],
  },
  'digital-payments': {
    gradient: 'linear-gradient(135deg, #082f49 0%, #0369a1 52%, #0891b2 100%)',
    orbA: 'rgba(56, 189, 248, 0.28)',
    orbB: 'rgba(45, 212, 191, 0.2)',
    glyphColor: 'rgba(224, 242, 254, 0.22)',
    glyphs: ['⚡', '₹', '◈', '●'],
  },
  'saving-budgeting': {
    gradient: 'linear-gradient(135deg, #78350f 0%, #b45309 50%, #d97706 100%)',
    orbA: 'rgba(253, 224, 71, 0.24)',
    orbB: 'rgba(251, 146, 60, 0.24)',
    glyphColor: 'rgba(254, 243, 199, 0.24)',
    glyphs: ['₹', '◎', '▲', '₹'],
  },
  'loans-credit': {
    gradient: 'linear-gradient(135deg, #1e1b4b 0%, #3730a3 52%, #2563eb 100%)',
    orbA: 'rgba(129, 140, 248, 0.28)',
    orbB: 'rgba(96, 165, 250, 0.2)',
    glyphColor: 'rgba(224, 231, 255, 0.22)',
    glyphs: ['%', '₹', '◆', '↗'],
  },
  'investing-foundations': {
    gradient: 'linear-gradient(135deg, #042f2e 0%, #0f766e 50%, #059669 100%)',
    orbA: 'rgba(45, 212, 191, 0.25)',
    orbB: 'rgba(110, 231, 183, 0.2)',
    glyphColor: 'rgba(204, 251, 241, 0.24)',
    glyphs: ['↗', '₹', '▲', '●'],
  },
  'mutual-funds-markets': {
    gradient: 'linear-gradient(135deg, #2e1065 0%, #5b21b6 52%, #4338ca 100%)',
    orbA: 'rgba(167, 139, 250, 0.28)',
    orbB: 'rgba(56, 189, 248, 0.18)',
    glyphColor: 'rgba(237, 233, 254, 0.22)',
    glyphs: ['↗', '◈', '₹', '▲'],
  },
  'insurance-protection': {
    gradient: 'linear-gradient(135deg, #083344 0%, #0e7490 52%, #0284c7 100%)',
    orbA: 'rgba(34, 211, 238, 0.24)',
    orbB: 'rgba(125, 211, 252, 0.22)',
    glyphColor: 'rgba(207, 250, 254, 0.24)',
    glyphs: ['⛨', '₹', '●', '✦'],
  },
  'taxes-compliance': {
    gradient: 'linear-gradient(135deg, #0f172a 0%, #1e293b 52%, #334155 100%)',
    orbA: 'rgba(148, 163, 184, 0.2)',
    orbB: 'rgba(52, 211, 153, 0.14)',
    glyphColor: 'rgba(226, 232, 240, 0.18)',
    glyphs: ['%', '§', '₹', '■'],
  },
  'fraud-safety': {
    gradient: 'linear-gradient(135deg, #4c0519 0%, #9f1239 52%, #c2410c 100%)',
    orbA: 'rgba(251, 113, 133, 0.24)',
    orbB: 'rgba(251, 191, 36, 0.2)',
    glyphColor: 'rgba(255, 228, 230, 0.22)',
    glyphs: ['⛨', '!', '₹', '◆'],
  },
  'business-retirement': {
    gradient: 'linear-gradient(135deg, #052e16 0%, #166534 52%, #0d9488 100%)',
    orbA: 'rgba(74, 222, 128, 0.22)',
    orbB: 'rgba(250, 204, 21, 0.18)',
    glyphColor: 'rgba(220, 252, 231, 0.22)',
    glyphs: ['₹', '↗', '✦', '●'],
  },
  games: {
    gradient: 'radial-gradient(circle at 20% 20%, rgba(245,158,11,0.22), transparent 45%), radial-gradient(circle at 80% 30%, rgba(168,85,247,0.22), transparent 45%), linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #064e3b 100%)',
    orbA: 'rgba(251, 191, 36, 0.22)',
    orbB: 'rgba(52, 211, 153, 0.2)',
    glyphColor: 'rgba(254, 243, 199, 0.24)',
    glyphs: ['₹', '★', '◆', '↗', '●'],
  },
};

interface AnimatedBackdropProps {
  theme?: BackdropTheme;
  particles?: boolean;
  className?: string;
}

/**
 * Reusable lightweight animated backdrop system combining moving gradients,
 * floating financial symbols/coins, and an optional low-overhead canvas particle layer.
 * Never intercepts pointer events or reduces foreground text contrast.
 */
export function AnimatedBackdrop({
  theme = 'welcome',
  particles = false,
  className = '',
}: AnimatedBackdropProps) {
  const palette = BACKDROP_THEMES[theme] ?? BACKDROP_THEMES.welcome;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!particles || typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (document.documentElement.classList.contains('ps-reduce-motion')) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    };
    resize();

    const dots = Array.from({ length: 24 }, (_, i) => ({
      x: (i * 47 + 13) % 100,
      y: (i * 73 + 29) % 100,
      r: 1.5 + (i % 3) * 0.9,
      vy: 0.018 + (i % 5) * 0.006,
      vx: ((i % 2 === 0 ? 1 : -1) * 0.008),
      alpha: 0.16 + (i % 4) * 0.07,
    }));

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      for (const dot of dots) {
        dot.y -= dot.vy;
        dot.x += dot.vx;
        if (dot.y < -3) dot.y = 103;
        if (dot.x < -3) dot.x = 103;
        if (dot.x > 103) dot.x = -3;
        ctx.beginPath();
        ctx.arc((dot.x / 100) * w, (dot.y / 100) * h, dot.r * dpr, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${dot.alpha})`;
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [particles]);

  const floatingPositions = [
    { left: '6%', top: '18%', size: 'text-3xl', delay: '0s', dur: '9s' },
    { left: '18%', top: '72%', size: 'text-xl', delay: '1.2s', dur: '11s' },
    { left: '84%', top: '16%', size: 'text-4xl', delay: '0.6s', dur: '10s' },
    { left: '91%', top: '66%', size: 'text-2xl', delay: '2.1s', dur: '12s' },
    { left: '48%', top: '8%', size: 'text-2xl', delay: '1.8s', dur: '13s' },
    { left: '72%', top: '82%', size: 'text-xl', delay: '0.4s', dur: '9.5s' },
  ];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ background: palette.gradient, backgroundSize: '180% 180%' }}
    >
      {/* Moving ambient gradient orbs */}
      <div
        className="absolute -top-20 -left-20 w-72 h-72 rounded-full blur-3xl ps-orb-drift"
        style={{ background: palette.orbA }}
      />
      <div
        className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full blur-3xl ps-orb-drift-slow"
        style={{ background: palette.orbB }}
      />

      {/* 4D travelling perspective horizon grid */}
      <div className="absolute inset-x-0 bottom-0 h-3/5 overflow-hidden opacity-60">
        <div className="w-full h-full ps-4d-grid-floor" />
      </div>

      {/* 4D rotating orbital depth rings */}
      <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full border border-white/15 ps-4d-ring" />
      <div className="absolute -left-28 top-1/3 w-[280px] h-[280px] rounded-full border border-emerald-200/15 ps-4d-ring-rev" />

      {/* Lightweight particle layer (only rendered where requested, e.g., welcome/games) */}
      {particles && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full opacity-75"
        />
      )}

      {/* Subtle floating rupee coins & financial shapes */}
      {floatingPositions.map((pos, idx) => (
        <span
          key={idx}
          className={`absolute font-display font-extrabold select-none ps-coin-3d ${pos.size}`}
          style={{
            left: pos.left,
            top: pos.top,
            color: palette.glyphColor,
            animationDelay: pos.delay,
            animationDuration: pos.dur,
          }}
        >
          {palette.glyphs[idx % palette.glyphs.length]}
        </span>
      ))}
    </div>
  );
}
