import { useEffect, useRef } from 'react';

/**
 * Global ambient 4D spatial depth backdrop rendered behind every page of PocketSaathi.
 * Combines a moving 3D perspective horizon grid, drifting aurora depth orbs,
 * tilting orbital rings, and spinning 3D rupee coins that respond gently to pointer parallax.
 * Uses direct DOM transform updates (zero React re-renders) and respects reduced motion.
 */
export function GlobalBackdrop4D() {
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMove = (e: PointerEvent) => {
      if (document.documentElement.classList.contains('ps-reduce-motion')) return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;
      if (layerRef.current) {
        layerRef.current.style.transform = `perspective(1200px) rotateX(${(-currentY * 3.2).toFixed(2)}deg) rotateY(${(currentX * 3.6).toFixed(2)}deg) translate3d(${(-currentX * 14).toFixed(1)}px, ${(-currentY * 10).toFixed(1)}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const floatingCoins = [
    { left: '6%', top: '22%', size: 'w-11 h-11 text-lg', delay: '0s' },
    { left: '89%', top: '18%', size: 'w-12 h-12 text-xl', delay: '-2.2s' },
    { left: '14%', top: '76%', size: 'w-9 h-9 text-base', delay: '-4.1s' },
    { left: '84%', top: '72%', size: 'w-10 h-10 text-base', delay: '-1.5s' },
    { left: '52%', top: '14%', size: 'w-8 h-8 text-sm', delay: '-3.3s' },
  ];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 ps-no-print"
    >
      {/* Moving aurora light depth */}
      <div className="absolute -top-32 -left-24 w-[32rem] h-[32rem] rounded-full bg-emerald-400/12 dark:bg-emerald-500/14 blur-3xl ps-4d-aurora" />
      <div
        className="absolute top-1/4 -right-28 w-[34rem] h-[34rem] rounded-full bg-sky-400/11 dark:bg-sky-500/13 blur-3xl ps-4d-aurora"
        style={{ animationDelay: '-5s' }}
      />
      <div
        className="absolute -bottom-32 left-1/3 w-[28rem] h-[28rem] rounded-full bg-amber-400/10 dark:bg-amber-500/10 blur-3xl ps-4d-aurora"
        style={{ animationDelay: '-9s' }}
      />

      {/* Travelling 3D horizon grid floor */}
      <div className="absolute inset-x-0 bottom-0 h-[46vh] overflow-hidden opacity-85 dark:opacity-100">
        <div className="w-full h-full ps-4d-grid-floor-light dark:ps-4d-grid-floor" />
      </div>

      {/* Pointer-reactive 4D orbital depth layer */}
      <div ref={layerRef} className="absolute inset-0 will-change-transform ps-4d-perspective">
        {/* Giant subtle orbital rings */}
        <div className="absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] sm:w-[760px] sm:h-[760px] rounded-full border border-emerald-500/12 dark:border-emerald-400/14 ps-4d-ring" />
        <div className="absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[520px] sm:h-[520px] rounded-full border border-sky-500/12 dark:border-sky-400/15 ps-4d-ring-rev" />

        {/* Spinning 3D rupee coins in depth */}
        {floatingCoins.map((coin, i) => (
          <div
            key={i}
            style={{ left: coin.left, top: coin.top, animationDelay: coin.delay }}
            className={`hidden sm:flex items-center justify-center absolute rounded-full font-display font-extrabold border border-amber-400/35 dark:border-amber-300/30 bg-gradient-to-br from-amber-200/35 via-amber-400/20 to-emerald-400/15 dark:from-amber-300/20 dark:via-emerald-500/15 dark:to-sky-400/15 text-amber-700/65 dark:text-amber-200/55 shadow-sm backdrop-blur-[1px] ps-coin-3d ${coin.size}`}
          >
            ₹
          </div>
        ))}
      </div>
    </div>
  );
}
