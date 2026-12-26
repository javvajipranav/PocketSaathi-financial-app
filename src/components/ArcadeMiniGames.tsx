import { useEffect, useRef, useState } from 'react';
import {
  Coins,
  Heart,
  Play,
  Rocket,
  RotateCcw,
  Shield,
  Scale,
  Sparkles,
  Timer,
  Trophy,
} from 'lucide-react';
import { playSound } from '../utils/sound';

export type ArcadeGameId =
  | 'arcade-coin-catcher'
  | 'arcade-rupee-rocket'
  | 'arcade-scam-shield'
  | 'arcade-budget-balance';

export interface ArcadeGameMeta {
  id: ArcadeGameId;
  title: string;
  tagline: string;
  controls: string;
  accent: string;
  rewardXp: number;
  icon: 'coins' | 'rocket' | 'shield' | 'scale';
}

export const ARCADE_GAMES: ArcadeGameMeta[] = [
  {
    id: 'arcade-coin-catcher',
    title: 'Coin Catcher Rush',
    tagline: 'Slide your wallet to catch golden ₹ coins & SIP gems while dodging impulse-spend bombs.',
    controls: 'Mouse / Touch drag or ← → keys',
    accent: 'from-amber-500 via-orange-500 to-rose-500',
    rewardXp: 80,
    icon: 'coins',
  },
  {
    id: 'arcade-rupee-rocket',
    title: 'Rupee Rocket Compounding',
    tagline: 'Pilot your compounding rocket through 30 simulated years, grabbing % orbs and dodging inflation.',
    controls: 'Hold Space / ↑ / Touch / Click to thrust',
    accent: 'from-emerald-500 via-teal-500 to-sky-600',
    rewardXp: 90,
    icon: 'rocket',
  },
  {
    id: 'arcade-scam-shield',
    title: 'Scam Shield Defender',
    tagline: 'Block incoming UPI scams & fake KYC packets before they reach your phone. Let safe alerts pass!',
    controls: 'Tap packets, lane buttons, or press 1 / 2 / 3',
    accent: 'from-sky-500 via-indigo-500 to-purple-600',
    rewardXp: 100,
    icon: 'shield',
  },
  {
    id: 'arcade-budget-balance',
    title: 'Budget Balance Tower',
    tagline: 'Sort falling rupee expenses into Needs (50%), Wants (30%), and Savings (20%) glowing jars.',
    controls: 'Tap jars or press 1 / 2 / 3 keys',
    accent: 'from-emerald-600 via-cyan-600 to-blue-600',
    rewardXp: 85,
    icon: 'scale',
  },
];

export function ArcadeIcon({ icon, className = 'w-6 h-6' }: { icon: ArcadeGameMeta['icon']; className?: string }) {
  switch (icon) {
    case 'coins':
      return <Coins className={className} />;
    case 'rocket':
      return <Rocket className={className} />;
    case 'shield':
      return <Shield className={className} />;
    case 'scale':
      return <Scale className={className} />;
  }
}

interface GameProps {
  onComplete: (score: number, levelReached: number) => void;
  bestScore?: number;
}

type Phase = 'TITLE' | 'PLAYING' | 'GAME_OVER';

function GameHudBar({
  score,
  lives,
  combo,
  extraLabel,
  extraValue,
}: {
  score: number;
  lives: number;
  combo?: number;
  extraLabel?: string;
  extraValue?: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-950/85 border-b border-white/10 text-white text-xs font-mono">
      <div className="flex items-center gap-3">
        <span className="font-bold text-amber-300 tabular-nums">SCORE: {score}</span>
        {combo !== undefined && combo > 1 && (
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 font-bold">
            {combo}x COMBO
          </span>
        )}
      </div>
      <div className="flex items-center gap-3">
        {extraLabel && extraValue && (
          <span className="inline-flex items-center gap-1 text-sky-300 tabular-nums">
            <Timer className="w-3.5 h-3.5" /> {extraLabel}: {extraValue}
          </span>
        )}
        <span className="inline-flex items-center gap-0.5" aria-label={`${lives} lives left`}>
          {[0, 1, 2].map((i) => (
            <Heart
              key={i}
              className={`w-4 h-4 ${i < lives ? 'text-rose-500 fill-rose-500' : 'text-slate-600'}`}
            />
          ))}
        </span>
      </div>
    </div>
  );
}

/* ================================================================
   1. COIN CATCHER RUSH (60fps Canvas Action Game)
   ================================================================ */
export function CoinCatcherGame({ onComplete, bestScore }: GameProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<Phase>('TITLE');
  const [hud, setHud] = useState({ score: 0, lives: 3, timeLeft: 45, combo: 0 });
  const reportedRef = useRef(false);

  const stateRef = useRef({
    basketX: 0.5,
    keys: { left: false, right: false },
    items: [] as Array<{
      x: number;
      y: number;
      vy: number;
      kind: 'coin' | 'gem' | 'bomb' | 'shield';
      rot: number;
      r: number;
    }>,
    particles: [] as Array<{ x: number; y: number; vx: number; vy: number; life: number; color: string }>,
    popups: [] as Array<{ x: number; y: number; text: string; color: string; life: number }>,
    spawnTimer: 0,
    score: 0,
    lives: 3,
    combo: 0,
    shielded: false,
    timeLeft: 45,
    active: false,
  });

  const start = () => {
    playSound('levelUp');
    reportedRef.current = false;
    stateRef.current = {
      basketX: 0.5,
      keys: { left: false, right: false },
      items: [],
      particles: [],
      popups: [],
      spawnTimer: 0.2,
      score: 0,
      lives: 3,
      combo: 0,
      shielded: false,
      timeLeft: 45,
      active: true,
    };
    setHud({ score: 0, lives: 3, timeLeft: 45, combo: 0 });
    setPhase('PLAYING');
  };

  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') stateRef.current.keys.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') stateRef.current.keys.right = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') stateRef.current.keys.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') stateRef.current.keys.right = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let last = performance.now();
    let hudTick = 0;

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const st = stateRef.current;
      const W = canvas.width;
      const H = canvas.height;

      // Update basket from keyboard
      if (st.keys.left) st.basketX = Math.max(0.09, st.basketX - dt * 0.92);
      if (st.keys.right) st.basketX = Math.min(0.91, st.basketX + dt * 0.92);

      // Update timer
      st.timeLeft = Math.max(0, st.timeLeft - dt);
      const speedMult = 1 + (45 - st.timeLeft) / 42;

      // Spawn falling objects
      st.spawnTimer -= dt;
      if (st.spawnTimer <= 0) {
        st.spawnTimer = Math.max(0.32, 0.78 / speedMult);
        const roll = Math.random();
        const kind: 'coin' | 'gem' | 'bomb' | 'shield' =
          roll < 0.52 ? 'coin' : roll < 0.68 ? 'gem' : roll < 0.75 ? 'shield' : 'bomb';
        st.items.push({
          x: 0.08 + Math.random() * 0.84,
          y: -26,
          vy: (165 + Math.random() * 90) * speedMult,
          kind,
          rot: Math.random() * Math.PI * 2,
          r: kind === 'gem' ? 16 : kind === 'bomb' ? 18 : 17,
        });
      }

      const bx = st.basketX * W;
      const by = H - 46;
      const bHalfW = 54;

      const burst = (x: number, y: number, color: string, count = 12) => {
        for (let i = 0; i < count; i++) {
          const ang = (Math.PI * 2 * i) / count + Math.random() * 0.3;
          const sp = 70 + Math.random() * 140;
          st.particles.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, life: 0.55, color });
        }
      };

      // Update items & collisions
      for (let i = st.items.length - 1; i >= 0; i--) {
        const it = st.items[i];
        it.y += it.vy * dt;
        it.rot += dt * 3.2;
        const ix = it.x * W;

        const caught = Math.abs(ix - bx) < bHalfW + it.r * 0.6 && it.y >= by - 14 && it.y <= by + 26;
        if (caught) {
          st.items.splice(i, 1);
          if (it.kind === 'coin') {
            st.combo += 1;
            const pts = 100 * Math.min(4, Math.max(1, Math.floor(st.combo / 3) + 1));
            st.score += pts;
            playSound('coin');
            burst(ix, by - 10, '#fde047', 10);
            st.popups.push({ x: ix, y: by - 24, text: `+${pts}`, color: '#fde047', life: 0.75 });
          } else if (it.kind === 'gem') {
            st.combo += 1;
            const pts = 250;
            st.score += pts;
            playSound('success');
            burst(ix, by - 10, '#34d399', 16);
            st.popups.push({ x: ix, y: by - 26, text: `SIP +${pts}`, color: '#6ee7b7', life: 0.85 });
          } else if (it.kind === 'shield') {
            st.shielded = true;
            playSound('achievement');
            burst(ix, by - 10, '#38bdf8', 14);
            st.popups.push({ x: ix, y: by - 26, text: 'SHIELD!', color: '#7dd3fc', life: 0.9 });
          } else {
            if (st.shielded) {
              st.shielded = false;
              playSound('click');
              burst(ix, by - 10, '#38bdf8', 14);
              st.popups.push({ x: ix, y: by - 26, text: 'BLOCKED!', color: '#7dd3fc', life: 0.8 });
            } else {
              st.lives -= 1;
              st.combo = 0;
              playSound('error');
              burst(ix, by - 10, '#f43f5e', 18);
              st.popups.push({ x: ix, y: by - 26, text: 'IMPULSE -1❤', color: '#fda4af', life: 0.9 });
            }
          }
          continue;
        }
        if (it.y > H + 30) st.items.splice(i, 1);
      }

      // Particles & popups
      for (let i = st.particles.length - 1; i >= 0; i--) {
        const p = st.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 240 * dt;
        p.life -= dt;
        if (p.life <= 0) st.particles.splice(i, 1);
      }
      for (let i = st.popups.length - 1; i >= 0; i--) {
        const pop = st.popups[i];
        pop.y -= 48 * dt;
        pop.life -= dt;
        if (pop.life <= 0) st.popups.splice(i, 1);
      }

      // Render background
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#041219');
      bg.addColorStop(1, '#0b2530');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Perspective floor grid lines
      ctx.strokeStyle = 'rgba(16,185,129,0.14)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= W; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, H - 105);
        ctx.lineTo(W / 2 + (x - W / 2) * 1.9, H);
        ctx.stroke();
      }
      for (let y = H - 105; y <= H; y += 26) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Draw falling items
      for (const it of st.items) {
        const ix = it.x * W;
        ctx.save();
        ctx.translate(ix, it.y);
        if (it.kind === 'coin') {
          ctx.scale(Math.cos(it.rot) * 0.4 + 0.6, 1);
          const g = ctx.createRadialGradient(-4, -4, 2, 0, 0, it.r);
          g.addColorStop(0, '#fef08a');
          g.addColorStop(1, '#d97706');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(0, 0, it.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#fffbeb';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = '#78350f';
          ctx.font = 'bold 16px monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('₹', 0, 1);
        } else if (it.kind === 'gem') {
          ctx.rotate(it.rot * 0.4);
          ctx.fillStyle = '#10b981';
          ctx.strokeStyle = '#a7f3d0';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, -it.r);
          ctx.lineTo(it.r * 0.85, 0);
          ctx.lineTo(0, it.r);
          ctx.lineTo(-it.r * 0.85, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#ecfdf5';
          ctx.font = 'bold 11px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('SIP', 0, 1);
        } else if (it.kind === 'shield') {
          ctx.fillStyle = '#0ea5e9';
          ctx.strokeStyle = '#bae6fd';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 0, it.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#f0f9ff';
          ctx.font = 'bold 13px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('🛡', 0, 1);
        } else {
          ctx.fillStyle = '#e11d48';
          ctx.strokeStyle = '#fecdd3';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 0, it.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#fff1f2';
          ctx.font = 'bold 14px monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('−₹', 0, 1);
        }
        ctx.restore();
      }

      // Draw basket / wallet
      ctx.save();
      ctx.translate(bx, by);
      if (st.shielded) {
        ctx.strokeStyle = 'rgba(56,189,248,0.85)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, 62, Math.PI, 0);
        ctx.stroke();
      }
      const wg = ctx.createLinearGradient(-bHalfW, -16, bHalfW, 20);
      wg.addColorStop(0, '#059669');
      wg.addColorStop(1, '#0f766e');
      ctx.fillStyle = wg;
      ctx.strokeStyle = '#6ee7b7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(-bHalfW, -14, bHalfW * 2, 34, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('MY WALLET ₹', 0, 4);
      ctx.restore();

      // Particles
      for (const p of st.particles) {
        ctx.globalAlpha = Math.max(0, p.life / 0.55);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Popups
      for (const pop of st.popups) {
        ctx.globalAlpha = Math.max(0, pop.life / 0.85);
        ctx.fillStyle = pop.color;
        ctx.font = 'bold 15px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(pop.text, pop.x, pop.y);
      }
      ctx.globalAlpha = 1;

      hudTick += dt;
      if (hudTick > 0.08) {
        hudTick = 0;
        setHud({
          score: st.score,
          lives: st.lives,
          timeLeft: Math.ceil(st.timeLeft),
          combo: st.combo,
        });
      }

      if (st.lives <= 0 || st.timeLeft <= 0) {
        st.active = false;
        setHud({ score: st.score, lives: st.lives, timeLeft: Math.ceil(st.timeLeft), combo: st.combo });
        setPhase('GAME_OVER');
        if (!reportedRef.current) {
          reportedRef.current = true;
          playSound('levelUp');
          onComplete(st.score, Math.max(1, Math.min(5, Math.ceil(st.score / 700))));
        }
        return;
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [phase, onComplete]);

  const handlePointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    stateRef.current.basketX = Math.max(0.09, Math.min(0.91, (e.clientX - rect.left) / rect.width));
  };

  return (
    <div className="rounded-3xl overflow-hidden border border-white/15 bg-slate-950 shadow-2xl">
      <GameHudBar
        score={hud.score}
        lives={hud.lives}
        combo={hud.combo}
        extraLabel="TIME"
        extraValue={`${hud.timeLeft}s`}
      />
      <div className="relative aspect-[16/9] min-h-[300px] sm:min-h-[380px] bg-slate-950">
        <canvas
          ref={canvasRef}
          width={800}
          height={450}
          onPointerMove={handlePointer}
          onPointerDown={handlePointer}
          className="w-full h-full block touch-none cursor-crosshair"
        />
        {phase === 'TITLE' && (
          <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 text-white space-y-4">
            <div className="ps-coin-3d w-16 h-16 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-amber-950 flex items-center justify-center font-mono text-3xl font-black shadow-xl">
              ₹
            </div>
            <h3 className="font-brand text-2xl sm:text-3xl font-extrabold">Coin Catcher Rush</h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md">
              Catch golden <strong>₹ coins</strong> &amp; green <strong>SIP gems</strong> for combo multipliers. Grab <strong>🛡 shields</strong> and dodge red <strong>−₹ impulse bombs</strong>!
            </p>
            {bestScore !== undefined && bestScore > 0 && (
              <p className="text-xs font-mono text-amber-300">Your Best: {bestScore} pts</p>
            )}
            <button
              type="button"
              onClick={start}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-emerald-400 text-slate-950 font-extrabold text-sm cursor-pointer shadow-lg ps-btn-press"
            >
              <Play className="w-4 h-4" /> Start Game
            </button>
          </div>
        )}
        {phase === 'GAME_OVER' && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 text-white space-y-4 ps-pop-in">
            <Trophy className="w-12 h-12 text-amber-400" />
            <h3 className="font-brand text-3xl font-extrabold">Run Complete!</h3>
            <p className="text-sm text-slate-200">
              Final Score: <strong className="font-mono text-amber-300 text-lg">{hud.score}</strong> pts saved!
            </p>
            <p className="text-xs text-emerald-300 max-w-sm">
              Habit tip: Regular small savings (SIPs) plus blocking impulse spends compounds faster than waiting for windfalls.
            </p>
            <button
              type="button"
              onClick={start}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ================================================================
   2. RUPEE ROCKET COMPOUNDING (Physics Thrust Canvas Game)
   ================================================================ */
export function RupeeRocketGame({ onComplete, bestScore }: GameProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<Phase>('TITLE');
  const [hud, setHud] = useState({ score: 0, lives: 3, year: 1, corpus: 10000 });
  const reportedRef = useRef(false);

  const stRef = useRef({
    ry: 210,
    vy: 0,
    thrusting: false,
    scroll: 0,
    elapsed: 0,
    score: 0,
    lives: 3,
    corpus: 10000,
    orbs: [] as Array<{ x: number; y: number; kind: 'boost' | 'inflation'; r: number; label: string }>,
    spawnTimer: 0.4,
    stars: Array.from({ length: 36 }, (_, i) => ({
      x: (i * 97) % 800,
      y: (i * 53) % 450,
      s: 1 + (i % 3),
    })),
    popups: [] as Array<{ x: number; y: number; text: string; color: string; life: number }>,
  });

  const start = () => {
    playSound('levelUp');
    reportedRef.current = false;
    stRef.current = {
      ry: 210,
      vy: 0,
      thrusting: false,
      scroll: 0,
      elapsed: 0,
      score: 0,
      lives: 3,
      corpus: 10000,
      orbs: [],
      spawnTimer: 0.5,
      stars: stRef.current.stars,
      popups: [],
    };
    setHud({ score: 0, lives: 3, year: 1, corpus: 10000 });
    setPhase('PLAYING');
  };

  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const down = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w') {
        e.preventDefault();
        stRef.current.thrusting = true;
      }
    };
    const up = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w') {
        stRef.current.thrusting = false;
      }
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let last = performance.now();
    let hudTick = 0;

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const st = stRef.current;
      const W = canvas.width;
      const H = canvas.height;
      const rx = 140;

      st.elapsed += dt;
      const year = Math.min(30, 1 + Math.floor(st.elapsed * 0.85));
      st.corpus = Math.round(10000 * Math.pow(1.13, st.elapsed * 0.85) + st.score * 65);
      st.scroll += dt * (230 + year * 4);

      // Rocket physics
      const gravity = 460;
      const thrust = st.thrusting ? -980 : 0;
      st.vy += (gravity + thrust) * dt;
      st.vy = Math.max(-340, Math.min(320, st.vy));
      st.ry += st.vy * dt;
      if (st.ry < 36) {
        st.ry = 36;
        st.vy = 0;
      }
      if (st.ry > H - 46) {
        st.ry = H - 46;
        st.vy = -80;
      }

      // Spawn orbs & inflation clouds
      st.spawnTimer -= dt;
      if (st.spawnTimer <= 0) {
        st.spawnTimer = Math.max(0.55, 1.05 - year * 0.012);
        const isBoost = Math.random() < 0.56;
        st.orbs.push({
          x: W + 40,
          y: 55 + Math.random() * (H - 125),
          kind: isBoost ? 'boost' : 'inflation',
          r: isBoost ? 19 : 24,
          label: isBoost ? '+12%' : 'INFL.',
        });
      }

      for (let i = st.orbs.length - 1; i >= 0; i--) {
        const o = st.orbs[i];
        o.x -= dt * (240 + year * 5.2);
        const dist = Math.hypot(o.x - rx, o.y - st.ry);
        if (dist < o.r + 22) {
          st.orbs.splice(i, 1);
          if (o.kind === 'boost') {
            st.score += 150;
            playSound('coin');
            st.popups.push({ x: rx + 26, y: st.ry - 16, text: '+150 BOOST', color: '#6ee7b7', life: 0.8 });
          } else {
            st.lives -= 1;
            playSound('error');
            st.popups.push({ x: rx + 26, y: st.ry - 16, text: 'INFLATION HIT!', color: '#fda4af', life: 0.9 });
          }
          continue;
        }
        if (o.x < -50) st.orbs.splice(i, 1);
      }

      for (let i = st.popups.length - 1; i >= 0; i--) {
        st.popups[i].y -= 36 * dt;
        st.popups[i].life -= dt;
        if (st.popups[i].life <= 0) st.popups.splice(i, 1);
      }

      // Background
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, '#04141d');
      grad.addColorStop(1, '#0c1f35');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Stars parallax
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      for (const s of st.stars) {
        const sx = (s.x - st.scroll * (0.15 + s.s * 0.08)) % W;
        ctx.fillRect(sx < 0 ? sx + W : sx, s.y, s.s, s.s);
      }

      // Compounding curve trail behind rocket
      ctx.strokeStyle = 'rgba(16,185,129,0.5)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, H - 55);
      ctx.quadraticCurveTo(rx * 0.55, H - 70, rx - 22, st.ry);
      ctx.stroke();

      // Orbs
      for (const o of st.orbs) {
        ctx.save();
        ctx.translate(o.x, o.y);
        ctx.fillStyle = o.kind === 'boost' ? '#10b981' : '#e11d48';
        ctx.strokeStyle = o.kind === 'boost' ? '#a7f3d0' : '#fecdd3';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, o.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(o.label, 0, 1);
        ctx.restore();
      }

      // Rocket
      ctx.save();
      ctx.translate(rx, st.ry);
      ctx.rotate(Math.max(-0.32, Math.min(0.32, st.vy / 850)));
      if (st.thrusting) {
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.moveTo(-22, -6);
        ctx.lineTo(-42 - Math.random() * 14, 0);
        ctx.lineTo(-22, 6);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(28, 0);
      ctx.lineTo(-18, -14);
      ctx.lineTo(-12, 0);
      ctx.lineTo(-18, 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(6, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Popups
      for (const p of st.popups) {
        ctx.globalAlpha = Math.max(0, p.life / 0.85);
        ctx.fillStyle = p.color;
        ctx.font = 'bold 14px monospace';
        ctx.fillText(p.text, p.x, p.y);
      }
      ctx.globalAlpha = 1;

      hudTick += dt;
      if (hudTick > 0.08) {
        hudTick = 0;
        setHud({ score: st.score, lives: st.lives, year, corpus: st.corpus });
      }

      if (st.lives <= 0 || year >= 30) {
        setPhase('GAME_OVER');
        if (!reportedRef.current) {
          reportedRef.current = true;
          playSound('levelUp');
          onComplete(st.score + year * 15, Math.max(1, Math.min(5, Math.ceil(year / 6))));
        }
        return;
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [phase, onComplete]);

  return (
    <div className="rounded-3xl overflow-hidden border border-white/15 bg-slate-950 shadow-2xl">
      <GameHudBar
        score={hud.score}
        lives={hud.lives}
        extraLabel={`YR ${hud.year}/30`}
        extraValue={`₹${hud.corpus.toLocaleString('en-IN')}`}
      />
      <div className="relative aspect-[16/9] min-h-[300px] sm:min-h-[380px]">
        <canvas
          ref={canvasRef}
          width={800}
          height={450}
          onPointerDown={() => {
            stRef.current.thrusting = true;
          }}
          onPointerUp={() => {
            stRef.current.thrusting = false;
          }}
          onPointerLeave={() => {
            stRef.current.thrusting = false;
          }}
          className="w-full h-full block touch-none cursor-pointer"
        />
        {phase === 'TITLE' && (
          <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 text-white space-y-4">
            <div className="ps-4d-float-z w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-sky-500 text-slate-950 flex items-center justify-center shadow-xl">
              <Rocket className="w-8 h-8" />
            </div>
            <h3 className="font-brand text-2xl sm:text-3xl font-extrabold">Rupee Rocket Compounding</h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md">
              Hold <strong>Space / ↑ / Click / Touch</strong> to ignite thrust. Grab green <strong>+12% compounding orbs</strong> and avoid red <strong>Inflation clouds</strong> across 30 simulated years!
            </p>
            {bestScore !== undefined && bestScore > 0 && (
              <p className="text-xs font-mono text-amber-300">Your Best: {bestScore} pts</p>
            )}
            <button
              type="button"
              onClick={start}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-sky-400 text-slate-950 font-extrabold text-sm cursor-pointer shadow-lg ps-btn-press"
            >
              <Play className="w-4 h-4" /> Launch Rocket
            </button>
          </div>
        )}
        {phase === 'GAME_OVER' && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 text-white space-y-4 ps-pop-in">
            <Trophy className="w-12 h-12 text-amber-400" />
            <h3 className="font-brand text-3xl font-extrabold">Flight Complete · Year {hud.year}</h3>
            <p className="text-sm text-slate-200">
              Fictional Corpus: <strong className="font-mono text-emerald-300">₹{hud.corpus.toLocaleString('en-IN')}</strong> · Score:{' '}
              <strong className="font-mono text-amber-300">{hud.score}</strong>
            </p>
            <button
              type="button"
              onClick={start}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Fly Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ================================================================
   3. SCAM SHIELD DEFENDER (3-Lane Animated Cyber Defense)
   ================================================================ */
interface ScamPacket {
  id: number;
  lane: 0 | 1 | 2;
  y: number; // 0..100
  label: string;
  isScam: boolean;
}

const SCAM_LABELS = ['OTP Request!', 'Fake KYC Link', '₹1 Lottery Win', 'Collect PIN', 'Screen Share'];
const SAFE_LABELS = ['RBI Safety Tip', 'Bank Statement', 'Verified Pay', 'SIP Receipt', 'Salary Credit'];

export function ScamShieldGame({ onComplete, bestScore }: GameProps) {
  const [phase, setPhase] = useState<Phase>('TITLE');
  const [packets, setPackets] = useState<ScamPacket[]>([]);
  const [hud, setHud] = useState({ score: 0, lives: 3, combo: 0, timeLeft: 45 });
  const [flashLane, setFlashLane] = useState<{ lane: number; kind: 'block' | 'hit' | 'ok' } | null>(null);
  const idRef = useRef(1);
  const stRef = useRef({ score: 0, lives: 3, combo: 0, timeLeft: 45, spawnTimer: 0.4 });
  const reportedRef = useRef(false);

  const start = () => {
    playSound('levelUp');
    reportedRef.current = false;
    stRef.current = { score: 0, lives: 3, combo: 0, timeLeft: 45, spawnTimer: 0.25 };
    setPackets([]);
    setHud({ score: 0, lives: 3, combo: 0, timeLeft: 45 });
    setPhase('PLAYING');
  };

  const triggerShield = (lane: 0 | 1 | 2) => {
    if (phase !== 'PLAYING') return;
    setPackets((prev) => {
      const candidates = prev.filter((p) => p.lane === lane).sort((a, b) => b.y - a.y);
      const target = candidates[0];
      if (!target) {
        playSound('click');
        return prev;
      }
      if (target.isScam) {
        stRef.current.score += 120 + Math.min(80, stRef.current.combo * 15);
        stRef.current.combo += 1;
        playSound('coin');
        setFlashLane({ lane, kind: 'block' });
      } else {
        stRef.current.lives -= 1;
        stRef.current.combo = 0;
        playSound('error');
        setFlashLane({ lane, kind: 'hit' });
      }
      window.setTimeout(() => setFlashLane(null), 260);
      return prev.filter((p) => p.id !== target.id);
    });
  };

  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '1' || e.key === 'a' || e.key === 'A') triggerShield(0);
      if (e.key === '2' || e.key === 's' || e.key === 'S') triggerShield(1);
      if (e.key === '3' || e.key === 'd' || e.key === 'D') triggerShield(2);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const iv = window.setInterval(() => {
      const st = stRef.current;
      st.timeLeft = Math.max(0, st.timeLeft - 0.05);
      st.spawnTimer -= 0.05;
      const speed = 1.05 + (45 - st.timeLeft) / 48;

      if (st.spawnTimer <= 0) {
        st.spawnTimer = Math.max(0.75, 1.35 / speed);
        const lane = Math.floor(Math.random() * 3) as 0 | 1 | 2;
        const isScam = Math.random() < 0.62;
        const list = isScam ? SCAM_LABELS : SAFE_LABELS;
        setPackets((prev) => [
          ...prev,
          {
            id: idRef.current++,
            lane,
            y: 0,
            label: list[Math.floor(Math.random() * list.length)],
            isScam,
          },
        ]);
      }

      setPackets((prev) => {
        const next: ScamPacket[] = [];
        for (const p of prev) {
          const ny = p.y + speed * 1.45;
          if (ny >= 92) {
            if (p.isScam) {
              st.lives -= 1;
              st.combo = 0;
              playSound('error');
              setFlashLane({ lane: p.lane, kind: 'hit' });
            } else {
              st.score += 60;
              playSound('success');
              setFlashLane({ lane: p.lane, kind: 'ok' });
            }
            window.setTimeout(() => setFlashLane(null), 260);
          } else {
            next.push({ ...p, y: ny });
          }
        }
        return next;
      });

      setHud({ score: st.score, lives: st.lives, combo: st.combo, timeLeft: Math.ceil(st.timeLeft) });

      if (st.lives <= 0 || st.timeLeft <= 0) {
        setPhase('GAME_OVER');
        if (!reportedRef.current) {
          reportedRef.current = true;
          playSound('levelUp');
          onComplete(st.score, Math.max(1, Math.min(5, Math.ceil(st.score / 550))));
        }
      }
    }, 50);

    return () => window.clearInterval(iv);
  }, [phase, onComplete]);

  return (
    <div className="rounded-3xl overflow-hidden border border-white/15 bg-slate-950 shadow-2xl">
      <GameHudBar
        score={hud.score}
        lives={hud.lives}
        combo={hud.combo}
        extraLabel="WAVE"
        extraValue={`${hud.timeLeft}s`}
      />
      <div className="relative h-[390px] sm:h-[420px] bg-gradient-to-b from-slate-950 via-indigo-950/60 to-slate-950 overflow-hidden ps-4d-perspective">
        <div className="ps-4d-grid-floor absolute inset-x-[-20%] bottom-[-25%] h-[65%] opacity-40 pointer-events-none" />

        {/* 3 Lanes */}
        <div className="relative z-10 h-full grid grid-cols-3 divide-x divide-white/10">
          {([0, 1, 2] as const).map((lane) => (
            <div
              key={lane}
              className={`relative h-full transition-colors ${
                flashLane?.lane === lane
                  ? flashLane.kind === 'hit'
                    ? 'bg-rose-500/20'
                    : flashLane.kind === 'ok'
                      ? 'bg-emerald-500/15'
                      : 'bg-sky-500/20'
                  : ''
              }`}
            >
              {packets
                .filter((p) => p.lane === lane)
                .map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => triggerShield(lane)}
                    style={{ top: `${p.y}%` }}
                    className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-[88%] max-w-[170px] px-2.5 py-2 rounded-xl text-[11px] sm:text-xs font-bold border shadow-lg cursor-pointer transition-transform active:scale-95 ${
                      p.isScam
                        ? 'bg-rose-600/95 border-rose-300 text-white shadow-rose-600/35'
                        : 'bg-emerald-600/95 border-emerald-300 text-white shadow-emerald-600/35'
                    }`}
                  >
                    {p.isScam ? '⚠ ' : '✓ '}
                    {p.label}
                  </button>
                ))}

              <button
                type="button"
                onClick={() => triggerShield(lane)}
                className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[86%] py-2 rounded-xl bg-sky-500/25 hover:bg-sky-500/45 border border-sky-300/50 text-sky-100 text-[11px] font-mono font-bold cursor-pointer ps-btn-press"
              >
                🛡 BLOCK [{lane + 1}]
              </button>
            </div>
          ))}
        </div>

        {phase === 'TITLE' && (
          <div className="absolute inset-0 z-20 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 text-white space-y-4">
            <div className="ps-4d-float-z w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-500 text-white flex items-center justify-center shadow-xl">
              <Shield className="w-8 h-8" />
            </div>
            <h3 className="font-brand text-2xl sm:text-3xl font-extrabold">Scam Shield Defender</h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md">
              Tap <strong>BLOCK [1/2/3]</strong> on red <strong className="text-rose-300">⚠ SCAM packets</strong> before they reach the bottom! Let green <strong className="text-emerald-300">✓ SAFE alerts</strong> pass right through.
            </p>
            {bestScore !== undefined && bestScore > 0 && (
              <p className="text-xs font-mono text-amber-300">Your Best: {bestScore} pts</p>
            )}
            <button
              type="button"
              onClick={start}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-400 to-indigo-400 text-slate-950 font-extrabold text-sm cursor-pointer shadow-lg ps-btn-press"
            >
              <Play className="w-4 h-4" /> Activate Shield
            </button>
          </div>
        )}
        {phase === 'GAME_OVER' && (
          <div className="absolute inset-0 z-20 bg-slate-950/85 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 text-white space-y-4 ps-pop-in">
            <Trophy className="w-12 h-12 text-amber-400" />
            <h3 className="font-brand text-3xl font-extrabold">Defense Over!</h3>
            <p className="text-sm text-slate-200">
              Score: <strong className="font-mono text-amber-300 text-lg">{hud.score}</strong> pts saved!
            </p>
            <button
              type="button"
              onClick={start}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-extrabold text-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Defend Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ================================================================
   4. BUDGET BALANCE TOWER (Animated 50/30/20 Jar Sorter)
   ================================================================ */
type BucketKey = 'needs' | 'wants' | 'savings';

const BUDGET_ITEMS: Array<{ label: string; bucket: BucketKey; amount: number }> = [
  { label: 'House Rent', bucket: 'needs', amount: 8000 },
  { label: 'Groceries', bucket: 'needs', amount: 4000 },
  { label: 'Metro Pass', bucket: 'needs', amount: 1500 },
  { label: 'Electricity Bill', bucket: 'needs', amount: 2200 },
  { label: 'Cinema Tickets', bucket: 'wants', amount: 900 },
  { label: 'Cafe Coffee', bucket: 'wants', amount: 600 },
  { label: 'Gaming Skin', bucket: 'wants', amount: 1200 },
  { label: 'Sale Sneakers', bucket: 'wants', amount: 3500 },
  { label: 'Monthly SIP', bucket: 'savings', amount: 5000 },
  { label: 'PPF Deposit', bucket: 'savings', amount: 3000 },
  { label: 'Emergency FD', bucket: 'savings', amount: 4500 },
  { label: 'RD Installment', bucket: 'savings', amount: 2500 },
];

export function BudgetBalanceGame({ onComplete, bestScore }: GameProps) {
  const [phase, setPhase] = useState<Phase>('TITLE');
  const [current, setCurrent] = useState(BUDGET_ITEMS[0]);
  const [dropPct, setDropPct] = useState(0);
  const [fills, setFills] = useState<Record<BucketKey, number>>({ needs: 0, wants: 0, savings: 0 });
  const [hud, setHud] = useState({ score: 0, lives: 3, combo: 0, sorted: 0 });
  const [feedback, setFeedback] = useState<string | null>(null);
  const stRef = useRef({ score: 0, lives: 3, combo: 0, sorted: 0, drop: 0, item: BUDGET_ITEMS[0] });
  const reportedRef = useRef(false);

  const pickNext = () => {
    const nxt = BUDGET_ITEMS[Math.floor(Math.random() * BUDGET_ITEMS.length)];
    stRef.current.item = nxt;
    stRef.current.drop = 0;
    setCurrent(nxt);
    setDropPct(0);
  };

  const start = () => {
    playSound('levelUp');
    reportedRef.current = false;
    const first = BUDGET_ITEMS[Math.floor(Math.random() * BUDGET_ITEMS.length)];
    stRef.current = { score: 0, lives: 3, combo: 0, sorted: 0, drop: 0, item: first };
    setCurrent(first);
    setDropPct(0);
    setFills({ needs: 0, wants: 0, savings: 0 });
    setHud({ score: 0, lives: 3, combo: 0, sorted: 0 });
    setFeedback(null);
    setPhase('PLAYING');
  };

  const finish = () => {
    setPhase('GAME_OVER');
    if (!reportedRef.current) {
      reportedRef.current = true;
      playSound('levelUp');
      onComplete(stRef.current.score, Math.max(1, Math.min(5, Math.ceil(stRef.current.sorted / 3))));
    }
  };

  const sortInto = (bucket: BucketKey) => {
    if (phase !== 'PLAYING') return;
    const st = stRef.current;
    if (st.item.bucket === bucket) {
      st.combo += 1;
      st.sorted += 1;
      st.score += 100 + Math.min(100, st.combo * 15);
      playSound('coin');
      setFills((prev) => ({ ...prev, [bucket]: Math.min(100, prev[bucket] + 18) }));
      setFeedback(`+₹${st.item.amount.toLocaleString('en-IN')} sorted cleanly!`);
      window.setTimeout(() => setFeedback(null), 550);
    } else {
      st.lives -= 1;
      st.combo = 0;
      playSound('error');
      setFeedback(`Oops! ${st.item.label} belongs in ${st.item.bucket.toUpperCase()}`);
      window.setTimeout(() => setFeedback(null), 800);
    }
    setHud({ score: st.score, lives: st.lives, combo: st.combo, sorted: st.sorted });
    if (st.lives <= 0 || st.sorted >= 15) {
      finish();
    } else {
      pickNext();
    }
  };

  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '1') sortInto('needs');
      if (e.key === '2') sortInto('wants');
      if (e.key === '3') sortInto('savings');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const iv = window.setInterval(() => {
      const st = stRef.current;
      const speed = 1.65 + st.sorted * 0.14;
      st.drop += speed;
      if (st.drop >= 100) {
        st.lives -= 1;
        st.combo = 0;
        playSound('error');
        setHud({ score: st.score, lives: st.lives, combo: st.combo, sorted: st.sorted });
        if (st.lives <= 0) {
          finish();
          return;
        }
        pickNext();
      } else {
        setDropPct(st.drop);
      }
    }, 55);
    return () => window.clearInterval(iv);
  }, [phase]);

  const jars: Array<{ key: BucketKey; title: string; ratio: string; color: string; bar: string; shortcut: string }> = [
    { key: 'needs', title: 'Needs', ratio: '50%', color: 'border-sky-400/60', bar: 'from-sky-500 to-cyan-300', shortcut: '1' },
    { key: 'wants', title: 'Wants', ratio: '30%', color: 'border-amber-400/60', bar: 'from-amber-500 to-yellow-300', shortcut: '2' },
    { key: 'savings', title: 'Savings', ratio: '20%', color: 'border-emerald-400/60', bar: 'from-emerald-500 to-teal-300', shortcut: '3' },
  ];

  return (
    <div className="rounded-3xl overflow-hidden border border-white/15 bg-slate-950 shadow-2xl">
      <GameHudBar
        score={hud.score}
        lives={hud.lives}
        combo={hud.combo}
        extraLabel="SORTED"
        extraValue={`${hud.sorted}/15`}
      />
      <div className="relative h-[400px] sm:h-[420px] bg-gradient-to-b from-slate-950 via-teal-950/45 to-slate-950 flex flex-col justify-between p-5">
        {/* Drop Track */}
        <div className="relative flex-1 overflow-hidden">
          {phase === 'PLAYING' && (
            <div
              style={{ top: `${Math.min(82, dropPct * 0.82)}%` }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 px-5 py-3 rounded-2xl bg-white text-slate-950 shadow-2xl border-2 border-emerald-300 text-center min-w-[180px] transition-[top] duration-75"
            >
              <p className="font-brand text-base font-extrabold">{current.label}</p>
              <p className="font-mono text-xs text-emerald-700 font-bold">
                ₹{current.amount.toLocaleString('en-IN')}
              </p>
            </div>
          )}
          {feedback && (
            <div className="absolute top-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-slate-900/90 border border-white/20 text-xs font-bold text-amber-200 whitespace-nowrap ps-pop-in">
              {feedback}
            </div>
          )}
        </div>

        {/* 3 Animated Liquid Jars */}
        <div className="grid grid-cols-3 gap-3">
          {jars.map((j) => (
            <button
              key={j.key}
              type="button"
              onClick={() => sortInto(j.key)}
              className={`relative h-28 rounded-2xl border-2 ${j.color} bg-slate-900/80 overflow-hidden flex flex-col items-center justify-end p-2.5 cursor-pointer transition-transform hover:-translate-y-1 active:scale-95`}
            >
              <div
                className={`absolute inset-x-0 bottom-0 bg-gradient-to-t ${j.bar} opacity-75 transition-[height] duration-300`}
                style={{ height: `${fills[j.key]}%` }}
              />
              <div className="relative z-10 text-center text-white drop-shadow">
                <p className="text-[10px] font-mono opacity-85">[{j.shortcut}] {j.ratio}</p>
                <p className="font-brand text-sm sm:text-base font-extrabold">{j.title}</p>
              </div>
            </button>
          ))}
        </div>

        {phase === 'TITLE' && (
          <div className="absolute inset-0 z-20 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 text-white space-y-4">
            <div className="ps-4d-float-z w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400 text-slate-950 flex items-center justify-center shadow-xl">
              <Scale className="w-8 h-8" />
            </div>
            <h3 className="font-brand text-2xl sm:text-3xl font-extrabold">Budget Balance Tower</h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md">
              Tap the matching jar (or press <strong>1 / 2 / 3</strong>) to sort 15 falling rupee items into <strong>Needs (50%)</strong>, <strong>Wants (30%)</strong>, or <strong>Savings (20%)</strong> before they drop!
            </p>
            {bestScore !== undefined && bestScore > 0 && (
              <p className="text-xs font-mono text-amber-300">Your Best: {bestScore} pts</p>
            )}
            <button
              type="button"
              onClick={start}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-extrabold text-sm cursor-pointer shadow-lg ps-btn-press"
            >
              <Play className="w-4 h-4" /> Start Sorting
            </button>
          </div>
        )}
        {phase === 'GAME_OVER' && (
          <div className="absolute inset-0 z-20 bg-slate-950/85 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 text-white space-y-4 ps-pop-in">
            <Sparkles className="w-12 h-12 text-amber-400" />
            <h3 className="font-brand text-3xl font-extrabold">Budget Sorted!</h3>
            <p className="text-sm text-slate-200">
              Sorted <strong>{hud.sorted}</strong> items · Final Score:{' '}
              <strong className="font-mono text-amber-300">{hud.score}</strong> pts!
            </p>
            <button
              type="button"
              onClick={start}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
