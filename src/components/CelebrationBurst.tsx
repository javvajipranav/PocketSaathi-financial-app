import { useEffect, useState } from 'react';

const PARTICLES = [
  { x: '-64px', y: '-58px', r: '-25deg', c: '#10b981', d: '0ms' },
  { x: '68px', y: '-52px', r: '30deg', c: '#0ea5e9', d: '40ms' },
  { x: '-42px', y: '-82px', r: '45deg', c: '#f59e0b', d: '20ms' },
  { x: '44px', y: '-86px', r: '-40deg', c: '#ec4899', d: '60ms' },
  { x: '0px', y: '-94px', r: '18deg', c: '#14b8a6', d: '10ms' },
  { x: '-84px', y: '-18px', r: '-65deg', c: '#f59e0b', d: '80ms' },
  { x: '86px', y: '-14px', r: '62deg', c: '#10b981', d: '50ms' },
  { x: '-58px', y: '28px', r: '22deg', c: '#0ea5e9', d: '90ms' },
  { x: '60px', y: '32px', r: '-28deg', c: '#a855f7', d: '70ms' },
  { x: '-22px', y: '-56px', r: '12deg', c: '#22c55e', d: '35ms' },
  { x: '24px', y: '-58px', r: '-18deg', c: '#eab308', d: '45ms' },
  { x: '0px', y: '44px', r: '35deg', c: '#06b6d4', d: '85ms' },
];

export function CelebrationBurst({ active, onDone }: { active: boolean; onDone?: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!active) return;
    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [active, onDone]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
    >
      <div className="relative w-2 h-2">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="ps-confetti-piece"
            style={
              {
                backgroundColor: p.c,
                '--ps-tx': p.x,
                '--ps-ty': p.y,
                '--ps-rot': p.r,
                animationDelay: p.d,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
