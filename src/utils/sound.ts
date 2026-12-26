// Acoustic-inspired Web Audio API sound engine for PocketSaathi 2.0.
// Tuned to warm major-pentatonic / Lydian harmonics (C5–E6) with soft envelopes,
// delicate overtones, and gentle shimmer so every tap, icon, and link feels pleasing.

export type SoundEffect =
  | 'click'
  | 'linkChime'
  | 'hoverSpark'
  | 'portalOpen'
  | 'success'
  | 'error'
  | 'achievement'
  | 'notify'
  | 'simEvent'
  | 'robot'
  | 'coin'
  | 'levelUp';

let audioCtx: AudioContext | null = null;
let masterGainNode: GainNode | null = null;
let masterSoundEnabled = true;
let sfxSoundEnabled = true;
let lastHoverTime = 0;

export function setGlobalSoundEnabled(enabled: boolean): void {
  masterSoundEnabled = enabled;
}

export function setGlobalSfxEnabled(enabled: boolean): void {
  sfxSoundEnabled = enabled;
}

export function isGlobalSoundEnabled(): boolean {
  return masterSoundEnabled;
}

export function isGlobalSfxEnabled(): boolean {
  return sfxSoundEnabled;
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  try {
    if (!audioCtx) {
      audioCtx = new Ctx();
      masterGainNode = audioCtx.createGain();
      masterGainNode.gain.value = 1.6;
      // Soft lowpass filter removes harsh digital edge for warm acoustic feel
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 4200;
      filter.Q.value = 0.5;
      masterGainNode.connect(filter);
      filter.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch {
    return null;
  }
}

/**
 * Call once from a global pointerdown listener so browser autoplay unlocks
 * immediately on the very first touch or click anywhere on the website.
 */
export function unlockAudioOnGesture(): void {
  const ctx = getAudioContext();
  if (ctx && ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }
}

interface HarmonicNote {
  freq: number;
  endFreq?: number;
  duration: number;
  delay?: number;
  attack?: number;
  type?: OscillatorType;
  gain?: number;
  overtone?: number; // Multiplier for warm glass/harp harmonic shimmer
  overtoneGain?: number;
  pan?: number; // Stereo spread (-1 left .. +1 right)
}

const SOUND_PATTERNS: Record<SoundEffect, HarmonicNote[]> = {
  // Soft tactile kalimba/marimba wood tap
  click: [
    { freq: 523.25, endFreq: 545, duration: 0.085, attack: 0.008, type: 'sine', gain: 0.07, overtone: 2, overtoneGain: 0.018 },
  ],

  // Delicate crystalline link chime (pentatonic G5 -> D6 whisper)
  linkChime: [
    { freq: 587.33, duration: 0.22, delay: 0, attack: 0.012, type: 'sine', gain: 0.055, overtone: 2, overtoneGain: 0.02, pan: -0.2 },
    { freq: 880.0, duration: 0.34, delay: 0.055, attack: 0.015, type: 'sine', gain: 0.048, overtone: 3, overtoneGain: 0.01, pan: 0.22 },
  ],

  // Whisper-quiet glassy shimmer when brushing over 4D icons
  hoverSpark: [
    { freq: 1046.5, duration: 0.14, attack: 0.01, type: 'sine', gain: 0.024, overtone: 2, overtoneGain: 0.008 },
  ],

  // Lush uplifting harp-bloom + warm bass cushion when the PocketSaathi Icon Portal opens
  portalOpen: [
    { freq: 261.63, duration: 0.65, delay: 0, attack: 0.03, type: 'sine', gain: 0.065, pan: 0 },
    { freq: 392.0, duration: 0.55, delay: 0.04, attack: 0.02, type: 'sine', gain: 0.05, overtone: 2, overtoneGain: 0.015, pan: -0.35 },
    { freq: 523.25, duration: 0.52, delay: 0.09, attack: 0.018, type: 'sine', gain: 0.055, overtone: 2, overtoneGain: 0.018, pan: 0.35 },
    { freq: 659.25, duration: 0.55, delay: 0.14, attack: 0.018, type: 'sine', gain: 0.055, overtone: 2, overtoneGain: 0.016, pan: -0.25 },
    { freq: 783.99, duration: 0.6, delay: 0.19, attack: 0.018, type: 'sine', gain: 0.052, overtone: 2, overtoneGain: 0.014, pan: 0.25 },
    { freq: 1046.5, duration: 0.72, delay: 0.25, attack: 0.022, type: 'sine', gain: 0.06, overtone: 1.5, overtoneGain: 0.014, pan: 0 },
  ],

  // Warm ascending major triad (C5 -> E5 -> G5)
  success: [
    { freq: 523.25, duration: 0.22, delay: 0, attack: 0.012, type: 'sine', gain: 0.068, overtone: 2, overtoneGain: 0.02, pan: -0.2 },
    { freq: 659.25, duration: 0.26, delay: 0.075, attack: 0.012, type: 'sine', gain: 0.072, overtone: 2, overtoneGain: 0.02, pan: 0 },
    { freq: 783.99, duration: 0.38, delay: 0.15, attack: 0.015, type: 'sine', gain: 0.075, overtone: 2, overtoneGain: 0.018, pan: 0.2 },
  ],

  // Gentle mellow low wood-knock (friendly & calm, never harsh)
  error: [
    { freq: 293.66, endFreq: 246.94, duration: 0.16, delay: 0, attack: 0.015, type: 'sine', gain: 0.058 },
    { freq: 220.0, endFreq: 196.0, duration: 0.22, delay: 0.1, attack: 0.018, type: 'sine', gain: 0.05 },
  ],

  // Celestial major-9th arpeggio celebration
  achievement: [
    { freq: 523.25, duration: 0.28, delay: 0, attack: 0.014, type: 'sine', gain: 0.065, overtone: 2, overtoneGain: 0.02, pan: -0.4 },
    { freq: 659.25, duration: 0.3, delay: 0.075, attack: 0.014, type: 'sine', gain: 0.068, overtone: 2, overtoneGain: 0.02, pan: -0.15 },
    { freq: 783.99, duration: 0.34, delay: 0.15, attack: 0.014, type: 'sine', gain: 0.07, overtone: 2, overtoneGain: 0.02, pan: 0.15 },
    { freq: 987.77, duration: 0.38, delay: 0.225, attack: 0.014, type: 'sine', gain: 0.065, overtone: 2, overtoneGain: 0.016, pan: 0.35 },
    { freq: 1174.66, duration: 0.56, delay: 0.31, attack: 0.018, type: 'sine', gain: 0.072, overtone: 1.5, overtoneGain: 0.015, pan: 0 },
  ],

  // Soft two-note bell notification
  notify: [
    { freq: 659.25, duration: 0.22, delay: 0, attack: 0.012, type: 'sine', gain: 0.055, overtone: 2, overtoneGain: 0.016, pan: -0.15 },
    { freq: 880.0, duration: 0.32, delay: 0.075, attack: 0.014, type: 'sine', gain: 0.052, overtone: 2, overtoneGain: 0.014, pan: 0.15 },
  ],

  // Warm story transition chord
  simEvent: [
    { freq: 392.0, duration: 0.28, delay: 0, attack: 0.018, type: 'sine', gain: 0.058, overtone: 2, overtoneGain: 0.016 },
    { freq: 493.88, duration: 0.36, delay: 0.085, attack: 0.018, type: 'sine', gain: 0.055, overtone: 2, overtoneGain: 0.015 },
  ],

  // Friendly musical mascot greeting chime
  robot: [
    { freq: 587.33, endFreq: 783.99, duration: 0.12, delay: 0, attack: 0.012, type: 'sine', gain: 0.055, overtone: 2, overtoneGain: 0.015, pan: -0.15 },
    { freq: 880.0, endFreq: 1046.5, duration: 0.2, delay: 0.09, attack: 0.012, type: 'sine', gain: 0.052, overtone: 2, overtoneGain: 0.018, pan: 0.15 },
    { freq: 1174.66, duration: 0.28, delay: 0.19, attack: 0.015, type: 'sine', gain: 0.042, pan: 0 },
  ],

  // Realistic bright golden coin sparkle
  coin: [
    { freq: 987.77, duration: 0.14, delay: 0, attack: 0.005, type: 'sine', gain: 0.06, overtone: 3.01, overtoneGain: 0.018, pan: -0.1 },
    { freq: 1318.51, duration: 0.34, delay: 0.06, attack: 0.006, type: 'sine', gain: 0.062, overtone: 2.0, overtoneGain: 0.022, pan: 0.15 },
  ],

  // Uplifting radiant level-up fanfare
  levelUp: [
    { freq: 440.0, duration: 0.24, delay: 0, attack: 0.014, type: 'sine', gain: 0.062, overtone: 2, overtoneGain: 0.018, pan: -0.35 },
    { freq: 554.37, duration: 0.26, delay: 0.075, attack: 0.014, type: 'sine', gain: 0.065, overtone: 2, overtoneGain: 0.02, pan: -0.12 },
    { freq: 659.25, duration: 0.3, delay: 0.15, attack: 0.014, type: 'sine', gain: 0.068, overtone: 2, overtoneGain: 0.02, pan: 0.12 },
    { freq: 880.0, duration: 0.56, delay: 0.23, attack: 0.018, type: 'sine', gain: 0.078, overtone: 1.5, overtoneGain: 0.018, pan: 0.35 },
  ],
};

export function playSound(effect: SoundEffect, force = false): void {
  if (!force && (!masterSoundEnabled || !sfxSoundEnabled)) return;

  // Throttle hover spark so rapid cursor sweeps stay silky & serene
  if (effect === 'hoverSpark') {
    const nowMs = Date.now();
    if (nowMs - lastHoverTime < 140) return;
    lastHoverTime = nowMs;
  }

  const ctx = getAudioContext();
  if (!ctx || !masterGainNode) return;

  const pattern = SOUND_PATTERNS[effect];
  const now = ctx.currentTime;

  for (const tone of pattern) {
    try {
      const start = now + (tone.delay ?? 0);
      const attack = tone.attack ?? 0.012;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = tone.type ?? 'sine';
      osc.frequency.setValueAtTime(tone.freq, start);
      if (tone.endFreq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, tone.endFreq), start + tone.duration);
      }

      const peak = tone.gain ?? 0.055;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(peak, start + attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + tone.duration);

      // Optional stereo panner for spacious, pleasing depth
      let destination: AudioNode = masterGainNode;
      if (typeof ctx.createStereoPanner === 'function' && tone.pan !== undefined) {
        const panner = ctx.createStereoPanner();
        panner.pan.setValueAtTime(Math.max(-1, Math.min(1, tone.pan)), start);
        panner.connect(masterGainNode);
        destination = panner;
      }

      osc.connect(gain);
      gain.connect(destination);
      osc.start(start);
      osc.stop(start + tone.duration + 0.03);

      // Warm harmonic overtone layer (gives acoustic bell/harp richness)
      if (tone.overtone && tone.overtoneGain) {
        const over = ctx.createOscillator();
        const overGain = ctx.createGain();
        over.type = 'sine';
        over.frequency.setValueAtTime(tone.freq * tone.overtone, start);
        if (tone.endFreq) {
          over.frequency.exponentialRampToValueAtTime(
            Math.max(60, tone.endFreq * tone.overtone),
            start + tone.duration
          );
        }
        overGain.gain.setValueAtTime(0.0001, start);
        overGain.gain.linearRampToValueAtTime(tone.overtoneGain, start + attack * 0.8);
        overGain.gain.exponentialRampToValueAtTime(0.0001, start + tone.duration * 0.78);
        over.connect(overGain);
        overGain.connect(destination);
        over.start(start);
        over.stop(start + tone.duration + 0.03);
      }
    } catch {
      // Ignore Web Audio errors when autoplay is blocked
    }
  }
}
