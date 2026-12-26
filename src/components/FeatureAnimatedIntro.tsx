import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  FastForward,
  HelpCircle,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { FeatureLesson, QuizQuestion } from '../types';
import { AnimatedBackdrop, type BackdropTheme } from './AnimatedBackdrop';
import { RobotMascot } from './RobotMascot';
import { DynamicIcon } from '../utils/icons';
import { playSound } from '../utils/sound';

interface FeatureAnimatedIntroProps {
  feature: FeatureLesson;
  moduleTitle: string;
  warmUpQuestion?: QuizQuestion;
}

const TIME_MILESTONES = [
  { at: 0, label: 'Day 1', caption: 'Understand the rule & spot the trap' },
  { at: 33, label: 'Month 1', caption: 'Build a repeatable habit in ₹' },
  { at: 66, label: 'Year 1', caption: 'Confidence & buffer compound steadily' },
  { at: 100, label: 'Year 5', caption: 'Long-term wealth & safety payoff' },
];

/**
 * Unique interactive 4D depth animation stage for every lesson (#1–#95).
 * Combines 3D perspective + pointer tilt + layered orbital rings with a
 * live 4th-dimension time-progression scrubber showing concept impact over time.
 */
export function FeatureAnimatedIntro({
  feature,
  moduleTitle,
  warmUpQuestion,
}: FeatureAnimatedIntroProps) {
  const [timeProgress, setTimeProgress] = useState(0); // 0..100 (4th dimension: time)
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<1 | 2>(1);
  const [replaySeed, setReplaySeed] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const deckRef = useRef<HTMLDivElement | null>(null);

  // Reset on lesson switch or replay
  useEffect(() => {
    setTimeProgress(0);
    setPlaying(true);
    setPicked(null);
  }, [feature.id, replaySeed]);

  // Smooth auto-advancing time loop (4th dimension)
  useEffect(() => {
    if (!playing) return;
    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(80, now - last);
      last = now;
      setTimeProgress((prev) => {
        const next = prev + (dt / 1000) * (11 * speed);
        if (next >= 100) return 0;
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, speed]);

  // Pointer-reactive 3D tilt (zero React re-renders)
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = deckRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${(px * 18).toFixed(2)}deg) rotateX(${(-py * 14).toFixed(2)}deg)`;
  };

  const handlePointerLeave = () => {
    const el = deckRef.current;
    if (!el) return;
    el.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
  };

  // Unique deterministic geometry per lesson #1–#95
  const orbitCount = 3 + (feature.number % 4);
  const ringRadius = 38 + (feature.number % 3) * 7;
  const accentRotation = (feature.number * 37) % 360;
  const backdropTheme = (feature.moduleId as BackdropTheme) || 'welcome';
  const curvePower = 1.25 + (feature.number % 5) * 0.22;

  const progressFactor = Math.max(0.08, timeProgress / 100);
  const activeMilestone = useMemo(() => {
    if (timeProgress >= 84) return TIME_MILESTONES[3];
    if (timeProgress >= 50) return TIME_MILESTONES[2];
    if (timeProgress >= 18) return TIME_MILESTONES[1];
    return TIME_MILESTONES[0];
  }, [timeProgress]);

  const metrics = [
    {
      label: 'Practical Depth',
      base: Math.min(98, 62 + feature.steps.length * 7),
    },
    {
      label: 'Real-Life Impact',
      base: Math.min(98, 70 + ((feature.number * 11) % 26)),
    },
    {
      label: 'Habit Compounding',
      base: Math.min(97, Math.max(60, 100 - feature.readMinutes * 3)),
    },
  ];

  // Live evolving SVG growth trajectory path
  const trajectory = useMemo(() => {
    const pts: string[] = [];
    const steps = 20;
    const maxStep = Math.max(1, Math.round((timeProgress / 100) * steps));
    for (let i = 0; i <= maxStep; i++) {
      const t = i / steps;
      const x = 10 + t * 200;
      const y = 58 - Math.pow(t, curvePower) * 48;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    const lastT = maxStep / steps;
    return {
      line: pts.join(' '),
      endX: 10 + lastT * 200,
      endY: 58 - Math.pow(lastT, curvePower) * 48,
      area: `10,58 ${pts.join(' ')} ${(10 + lastT * 200).toFixed(1)},58`,
    };
  }, [timeProgress, curvePower]);

  const isCorrect = warmUpQuestion && picked !== null && picked === warmUpQuestion.correctIndex;

  return (
    <div className="space-y-4">
      <section className="relative rounded-3xl overflow-hidden text-white shadow-2xl border border-white/20 ps-4d-perspective">
        <AnimatedBackdrop theme={backdropTheme} particles />

        <div className="relative z-10 p-5 sm:p-8 grid md:grid-cols-12 gap-6 items-center">
          {/* Left: Interactive 4D Orbital Visual Emblem */}
          <div
            className="md:col-span-5 flex flex-col items-center justify-center ps-4d-perspective"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <div
              ref={deckRef}
              className="relative w-52 h-52 sm:w-56 sm:h-56 flex items-center justify-center transition-transform duration-150 ease-out"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Layered 3D orbital rings */}
              <div
                aria-hidden="true"
                className="ps-4d-ring absolute inset-2 rounded-full border-2 border-emerald-300/45 shadow-[0_0_24px_rgba(16,185,129,0.28)]"
              />
              <div
                aria-hidden="true"
                className="ps-4d-ring-rev absolute inset-5 rounded-full border border-dashed border-sky-300/50"
              />
              <div
                aria-hidden="true"
                className="ps-pulse-ring absolute inset-8 rounded-full border border-amber-300/40"
              />

              {/* Orbiting 3D rupee coins */}
              <div
                aria-hidden="true"
                className="ps-coin-3d absolute top-2 right-4 w-8 h-8 rounded-full bg-gradient-to-br from-amber-200 to-amber-500 text-amber-950 font-mono font-extrabold text-sm flex items-center justify-center shadow-lg border border-amber-100/80"
                style={{ transform: 'translateZ(38px)' }}
              >
                ₹
              </div>
              <div
                aria-hidden="true"
                className="ps-coin-3d absolute bottom-4 left-3 w-7 h-7 rounded-full bg-gradient-to-br from-emerald-200 to-teal-500 text-emerald-950 font-mono font-extrabold text-xs flex items-center justify-center shadow-lg border border-emerald-100/80"
                style={{ animationDelay: '-2.5s', transform: 'translateZ(30px)' }}
              >
                %
              </div>

              {/* Lesson-unique SVG orbital ring */}
              <svg
                viewBox="0 0 140 140"
                className="w-40 h-40 relative z-10"
                aria-hidden="true"
                style={{
                  transform: `rotate(${accentRotation + timeProgress * 1.4}deg) translateZ(18px)`,
                }}
              >
                <circle
                  cx="70"
                  cy="70"
                  r={ringRadius + 14}
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <circle
                  cx="70"
                  cy="70"
                  r={ringRadius}
                  fill="rgba(255,255,255,0.08)"
                  stroke="rgba(255,255,255,0.68)"
                  strokeWidth="2.8"
                  strokeDasharray={`${Math.round((timeProgress / 100) * 2 * Math.PI * ringRadius)} 400`}
                />
                {Array.from({ length: orbitCount }).map((_, idx) => {
                  const angle = (idx / orbitCount) * Math.PI * 2;
                  const r = ringRadius + 14;
                  const cx = 70 + Math.cos(angle) * r;
                  const cy = 70 + Math.sin(angle) * r;
                  return (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r={4.5}
                      fill={idx % 2 === 0 ? '#fde047' : '#6ee7b7'}
                    />
                  );
                })}
              </svg>

              {/* Floating center icon plate pushed forward on Z axis */}
              <div
                className="ps-4d-float-z absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none"
                style={{ transform: 'translateZ(46px)' }}
              >
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-2xl">
                  <DynamicIcon name={feature.icon} className="w-8 h-8 text-white" />
                </div>
                <span className="mt-1.5 text-[10px] font-mono tracking-wider uppercase text-white/90 bg-black/30 px-2 py-0.5 rounded-full">
                  Lesson #{String(feature.number).padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* Playback Controls */}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setPlaying((p) => !p);
                }}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[11px] font-semibold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {playing ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setSpeed((s) => (s === 1 ? 2 : 1));
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[11px] font-mono font-bold text-amber-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <FastForward className="w-3 h-3" /> {speed}x
              </button>
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setReplaySeed((s) => s + 1);
                }}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[11px] font-semibold text-white/90 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3 h-3" /> Replay
              </button>
            </div>
          </div>

          {/* Right: 4D Time Evolution Scrubber, Live Curve & Concept Meters */}
          <div className="md:col-span-7 space-y-4">
            <div className="flex items-start gap-3">
              <div className="hidden sm:block shrink-0">
                <RobotMascot mood={timeProgress > 65 ? 'celebrate' : 'happy'} size={56} />
              </div>
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold text-amber-200 inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  4D Concept Stage · {moduleTitle} · {feature.level}
                </p>
                <h2 className="font-brand text-xl sm:text-2xl font-extrabold leading-tight">
                  {feature.title}
                </h2>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  {feature.summary}
                </p>
              </div>
            </div>

            {/* 4th Dimension Time-Progression Scrubber */}
            <div className="bg-black/25 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-emerald-300">
                  Time Horizon: {activeMilestone.label}
                </span>
                <span className="text-[11px] text-white/80 truncate">
                  {activeMilestone.caption}
                </span>
              </div>

              <svg viewBox="0 0 220 68" className="w-full h-16 overflow-visible" aria-hidden="true">
                <defs>
                  <linearGradient id={`grad-${feature.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#6ee7b7" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line x1="10" y1="58" x2="210" y2="58" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
                <line x1="10" y1="34" x2="210" y2="34" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" strokeWidth="1" />
                <polygon points={trajectory.area} fill={`url(#grad-${feature.id})`} />
                <polyline
                  points={trajectory.line}
                  fill="none"
                  stroke="#fde047"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx={trajectory.endX}
                  cy={trajectory.endY}
                  r="4.5"
                  fill="#6ee7b7"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              </svg>

              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={Math.round(timeProgress)}
                onChange={(e) => {
                  setPlaying(false);
                  setTimeProgress(Number(e.target.value));
                }}
                aria-label="Scrub lesson concept across time"
                className="ps-slider"
              />
              <div className="flex items-center justify-between text-[10px] font-mono text-white/70">
                {TIME_MILESTONES.map((m) => (
                  <button
                    key={m.label}
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setPlaying(false);
                      setTimeProgress(m.at);
                    }}
                    className={`cursor-pointer hover:text-amber-200 transition-colors ${
                      activeMilestone.label === m.label ? 'text-amber-300 font-bold' : ''
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Concept Meters evolving with time */}
            <div className="grid sm:grid-cols-3 gap-2.5">
              {metrics.map((m) => {
                const live = Math.round(m.base * (0.35 + 0.65 * progressFactor));
                return (
                  <div
                    key={m.label}
                    className="bg-black/20 backdrop-blur-sm border border-white/15 rounded-xl p-2.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[11px] text-white/85">
                      <span>{m.label}</span>
                      <span className="font-mono font-bold tabular-nums">{live}%</span>
                    </div>
                    <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-300 to-amber-300 rounded-full transition-[width] duration-100"
                        style={{ width: `${live}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Pre-lesson warm-up knowledge check */}
      {warmUpQuestion && (
        <section className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-3.5 ps-4d-card">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-sm sm:text-base font-bold inline-flex items-center gap-2 text-slate-900 dark:text-slate-100">
              <HelpCircle className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              Quick Warm-Up Check (Before You Read)
            </h3>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300">
              {warmUpQuestion.level}
            </span>
          </div>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
            {warmUpQuestion.question}
          </p>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {warmUpQuestion.options.map((opt, idx) => {
              const chosen = picked === idx;
              const right = idx === warmUpQuestion.correctIndex;
              let style =
                'border-slate-200 dark:border-slate-700 hover:border-emerald-500 text-slate-700 dark:text-slate-200';
              if (picked !== null) {
                if (right) {
                  style =
                    'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-semibold';
                } else if (chosen) {
                  style =
                    'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 ps-shake';
                } else {
                  style = 'border-slate-200 dark:border-slate-800 opacity-60';
                }
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => {
                    setPicked(idx);
                    playSound(idx === warmUpQuestion.correctIndex ? 'success' : 'error');
                  }}
                  className={`text-left text-xs sm:text-sm p-3 rounded-xl border transition-all flex items-start gap-2 cursor-pointer disabled:cursor-default ${style}`}
                >
                  {picked !== null && right && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                  {picked !== null && chosen && !right && (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
              <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>
                <strong>{isCorrect ? 'Great instinct! ' : 'Good warm-up! '}</strong>
                {warmUpQuestion.explanation}
              </span>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
